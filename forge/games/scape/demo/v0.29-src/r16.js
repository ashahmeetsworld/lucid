<script>
{
const CYCLE_MINUTES = 30;          // one full day and night, in real minutes (his call 6 Dec: 30)
const START_HOUR = 16.5;
const FIGHTSC = new Set(['dungeon', 'hear', 'hear2', 'ambush']);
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
function go(d) { if (pending) return; if (seamGo(d)) return; pending = d; }
// v0.11: an edge exit goes the way he walks it (side n/s/e/w); a gated one says why not and nudges him back a step
function doorWants(d, ix, iy) { return d.side ? {n: iy < 0, s: iy > 0, e: ix > 0, w: ix < 0}[d.side] : (d.up ? iy < 0 : iy > 0); }
let denyT = 0;
function tryDoor(d) { const why = d.gate && d.gate(); if (!why) { go(d); return; }
  if (denyT <= 0) { say(why, 3.2); denyT = 1.2; }
  const [bx, by] = {n: [0, 4], s: [0, -4], e: [-4, 0], w: [4, 0]}[d.side || 's']; if (free(hero.x + bx, hero.y + by)) { hero.x += bx; hero.y += by; } }
let lastDoor = null, lastNear = false, SIM = false;      // v0.9: update() split from draw so the playtest bot can run the fight headless
function step(now) {
  const rdt = Math.min(.05, (now - last) / 1000); last = now;
  if (TITLE) { drawTitle(); anim += rdt; requestAnimationFrame(step); return; }
  if (!SIM && WL_READY) update(rdt);
  draw(lastDoor, lastNear); requestAnimationFrame(step);
}
function update(rdt) {
  const [ws, hs] = slipStep(rdt), wdt = rdt * ws, dt = rdt * hs;        // B: dream slip slows the world (wdt) more than the hero (dt)
  anim += wdt; fxStep(rdt);
  hour = (hour + wdt * (keys.t ? 3 : 1) * 24 / (CYCLE_MINUTES * 60)) % 24;
  // fade between scenes
  if (pending) { fade = Math.min(1, fade + rdt * 3.5); if (fade >= 1) { const d = pending; if (d.to === 'house' || d.to === 'barn') entries++; const was = scene; scene = d.to; hero.x = d.at[0]; hero.y = d.at[1]; hero.dir = d.dir; pending = null;
    hero.dodge = null; hero.z = 0; hero.kx = hero.ky = 0; hero.punch = 0; hero.charge = null; hero.combo = 0; hero.grace = null; hero.trail = []; if (scene !== was) parts.length = 0; if (d.respawn) respawn(); uiSync(); fit(); snapCam();
    unstick(); if (scene !== was || d.respawn) { placeCompanions(true); sceneEntered(was); } } }
  else if (fade > 0) fade = Math.max(0, fade - rdt * 3.5);
  const frozen = storyUpdate(rdt, dt);
  let ix = (keys.right ? 1 : 0) - (keys.left ? 1 : 0), iy = (keys.down ? 1 : 0) - (keys.up ? 1 : 0);
  if (frozen) ix = iy = 0; else attackStep(rdt, dt, ix, iy); graceStep(dt);                                                               // v0.9 moves: combo, dash-strike, charged heavy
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
  if (FIGHTSC.has(scene)) spiritStep(wdt);
  if (scene === 'haven') havenStep(wdt, rdt);
  storyAfter(wdt);
  dreamStep(rdt); f14Heading(dt); seamAnim(wdt); choresStep(wdt, rdt);
  partsStep(wdt, rdt);
  const d = doorAt();
  if (d && d.kind === 'auto' && !frozen && doorWants(d, ix, iy)) tryDoor(d);   // open doorways, cave mouths, stairs, zone edges: walk straight through
  if (d && d.kind === 'press' && !frozen && ((keys.a && !aWas) || aTap)) tryDoor(d);        // doors: press Enter (a quick tap counts too)
  aWas = !!keys.a; aTap = false;
  const [tx, ty] = camT();
  cam.x += (tx - cam.x) * Math.min(1, rdt * 4); cam.y += (ty - cam.y) * Math.min(1, rdt * 4);
  lastDoor = d; lastNear = nearRune; tipStep(rdt); denyT -= rdt;
}
function camT() { if (SEAM[scene]) return seamCamT(); const s = S(); if (s.view && s.view[2] - s.view[0] <= W && s.view[3] - s.view[1] <= H) return [Math.round((s.view[0] + s.view[2] + 1 - W) / 2), Math.round((s.view[1] + s.view[3] + 1 - H) / 2)];   // r2: a room that fits sits still, centred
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
  const solid = SCENES[scene] && SCENES[scene].fight;
  if (blink && !solid) g.globalAlpha = .45;
  if (!(hero.punch || hero.charge != null) || !PSHEET[a]) { pcLive = false; g.drawImage(hc, hx - 8, hy - 27); if (blink && solid) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = .28; g.drawImage(hc, hx - 8, hy - 27); g.globalCompositeOperation = 'source-over'; } g.globalAlpha = 1; return; }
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
  if (blink && solid) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = .28; g.drawImage(cc, hx - CF.ox, hy - CF.oy); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; }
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
  if (FIGHTSC.has(scene)) for (const s of spirits) { if (s.state === 'calm') continue; const d = Math.hypot(s.x - hero.x, (s.y - hero.y) * 1.2); if (d < bd) { bd = d; best = s; } }
  if (best) { const vx = best.x - hero.x, vy = best.y - hero.y, a = Math.atan2(vy, vx), o = Math.round(a / (Math.PI / 4));
    const v = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]][(o + 8) % 8]; hero.dir = DIRS[v[0] + ',' + v[1]]; return best; }
  if (ix || iy) hero.dir = DIRS[ix + ',' + iy];
  return null;
}
const moveLog = [];                                                                           // last moves thrown (QA hook)
function startMove(m, ix = 0, iy = 0) {
  moveLog.push(m); if (moveLog.length > 40) moveLog.shift(); cuUse(m === 'heavy' ? 'heavy' : 'punch');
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
function liveBlock(px, py) { if (zoneBlock(px, py) || folkBlock(px, py)) return true; if (scene === 'haven') return havenBlock(px, py); return scene === 'out' && (granBlock(px, py) || roundBlock(px, py) || !crate.broken && px > crate.x - 8 && px < crate.x + 7 && py > crate.y - 6 && py < crate.y + 2); }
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
      choreHit(P);
      if (!hero.hitDone && !story.hasDog && !story.dogGone && !story.dogFire && Math.hypot(dogS.x - P.fx, (dogS.y - 5) - P.fy) < 14) { hero.hitDone = true; dogS.sit = 1; dogS.wt = 1.2; }   // the dog just thinks it's a game: no hit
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
  out.push({y: dogS.y, d: (a, b, t) => { if (story.hasDog || story.dogGone || story.dogFire) return; const fr = (dogS.sit ? 2 : 0) + (Math.sin(dogS.wag) > 0 ? 1 : 0); spr('dog', fr, dogS.x + (dogS.face < 0 ? -2 : 2), dogS.y, dogS.face < 0, a, b, t); }});
  for (const o of choreItems()) out.push(o);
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
function granNear() { if (story.granGone || scene !== 'out' || pending) return false; return Math.hypot(hero.x - gran.x, (hero.y - gran.y) * 1.25) < 24; }
function granPrompt() { if (talk.on || !granNear() || doorAt()) return null; return {badge: [gran.x, gran.y - 32], label: 'to talk', always: true}; }
const granIn = (px, py) => px > gran.x - 5 && px < gran.x + 5 && py > gran.y - 4 && py < gran.y + 2;
function granBlock(px, py) { if (story.granGone || granIn(hero.x, hero.y)) return false; return granIn(px, py); }   // never trap him: if they overlap, he can always walk out
function granStep(dt, rdt) {
  if (story.granGone) { if (talk.who === 'gran') talkClose(); return; }
  const [a_, b_, t_] = mixAt(hour), n = NIGHTNESS[a_] * (1 - t_) + NIGHTNESS[b_] * t_;
  gran.bang = Math.max(0, gran.bang - dt); gran.hop = Math.max(0, gran.hop - dt);
  // Enter: talk to her (a door under his feet wins)
  if (((keys.a && !aWas) || aTap) && !pending && !doorAt()) {
    if (talk.on && talk.who === 'gran') talkClose();
    else if (granNear()) { gran.hop = .15; granTalk13(); } }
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
      || (!story.hasDog && !story.dogGone && !story.dogFire && Math.hypot(dogS.x - nx, dogS.y - ny) < 12);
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
function granItem(a, b, t, n, fk, f2, fl) { return {y: gran.y, d: () => { if (story.granGone) return;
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
function say(text, dur = 4) { if (talk.on || (typeof convo !== 'undefined' && convo)) { sayQ = [text, dur]; return; } sayEl.textContent = text; sayEl.classList.add('on'); sayT = dur; }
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
  if (near && keys.a && !aWas) { if (runeMay()) breakRune(); else runeNo(); }
  if (rune.state === 'intact' && hero.punch && !hero.hitDone && runeMay()) { const P = punchPose();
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
// v0.14: no sound effects (his call). Nothing here touches WebAudio; the calls that remain are guarded no-ops.
const sfx = {tick() {}, clink() {}, muted: true};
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
let FIRE_ = DG_.fire;
function inClearing(x, y) { if (scene === 'hear') return hearClear(x, y); if (scene === 'ambush') return ambArena(x, y) && !wlBlock(x | 0, y | 0); if (scene === 'hear2') return h2Clear(x, y); return ((x - FIRE_[0]) / 124) ** 2 + ((y - FIRE_[1] - 6) / 80) ** 2 < 1 && Math.hypot(x - FIRE_[0], (y - FIRE_[1]) * 1.5) > 16 && !(Math.abs(x - ENTRY[0]) < 20 && y > ENTRY[1] - 6); }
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
  if (scene === 'dungeon' && spirits.every(s => s.state === 'calm')) story.dungeon1Done = true;                // v0.8 story flag: all three spirits are calm
  if (scene === 'dungeon' && !quietShown && spirits.every(s => s.state === 'calm') && spirits.every(s => s.calmK > .9)) { quietShown = true; say('The clearing is quiet.', 6); }
  if (hero.down) { hero.down -= dt; if (hero.down <= 0 && !pending) go(scene === 'hear' ? {to: 'hear', at: [HEAR.stair[0], HEAR.stair[1] - 10], dir: 1, respawn: true} : scene === 'ambush' ? {to: 'ambush', at: [AMB.x - 40, AMB.y + 10], dir: 1, respawn: true} : scene === 'hear2' ? {to: 'hear2', at: h2Respawn(), dir: 1, respawn: true} : {to: 'dungeon', at: ENTRY, dir: 1, respawn: true}); }
}
let hudPulse = 0, heartPulse = 0, FREEZE = false;
function respawn() {
  hearts = HMAX; hero.inv = 1.4; hero.down = 0; hero.kx = hero.ky = 0; shots.length = 0; atkTok = null; tokCd = 0;
  for (const s of spirits) if (s.state !== 'calm') { s.x = s.hx; s.y = s.hy; s.state = 'idle'; s.t = 1; s.vx = s.vy = 0; s.mood = .35; calmInit(s); }
  slip.on = false; slip.meter = 1; slip.counterT = 0;
  say(scene === 'ambush' ? 'You get up. The dog is still barking.' : scene === 'hear2' ? 'You wake by the last door you came through.' : 'You wake by the stair.', 2.6);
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
  const c = slip.cfg, can = (!!SCENES[scene].dodge || scene === 'wild' || scene === 'out' || scene === 'circle') && !pending && !hero.down && !TITLE && !cut && !convo;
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
  hint('counter', 'There. An opening.', 1.8);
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
  lastTarget = s; lastTargetT = 3;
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
  const m = Math.hypot(ix, iy); hero.dodge = {t: 0, dur: .3, dx: ix / m, dy: iy / m}; hero.inv = Math.max(hero.inv || 0, .32); hero.trail = []; cuUse('dodge');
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
  items = items.concat(actorItems(a, b, t));
  const hx = hero.x, hy = hero.y; let ghost = false;
  const list = items.map(o => ({k: o.y, d: o.d, hero: o.hero, it: o,                                    // a moving stone in front of him gets the same x-ray ghost
    tall: !!o.occ && o.y > hy && !(hx + 6 < o.x - o.hw || hx - 6 > o.x + o.hw) && hy > o.y - o.hh + 4}));
  for (const [ax, ay, w, h, ox, oy, foot] of occl) {
    let hit = false;
    for (const it of items) { if (it.x + it.hw < ox || it.x - it.hw > ox + w || it.y < oy || it.y - it.hh > oy + h) continue; hit = true; break; }
    if (!hit) continue;
    const overHero = !(hx + 8 < ox || hx - 8 > ox + w || hy < oy || hy - 28 > oy + h);
    let k = overHero ? frontY(foot, hx) : Math.max(...foot.map(p => p[1]));
    if (overHero && h > 30) { let lo = Infinity, hi = -Infinity; for (const [px] of foot) { lo = Math.min(lo, px); hi = Math.max(hi, px); }   // a canopy: its overlap is cut off
      if (hi - lo <= 12 && (hx < lo - 1 || hx > hi + 1)) k -= 7; }                                // at the trunk base line, so beside the trunk he stays in front
    list.push({k: k - .01, d: () => layer(atl, a, b, t, im => g.drawImage(im, ax, ay, w, h, ox, oy, w, h)), tall: overHero && oy < hy - ((SCENES[scene] && SCENES[scene].zone) ? 3 : 20) && h > ((SCENES[scene] && SCENES[scene].zone) ? 22 : 30) && hy < k});
  }
  list.sort((p, q) => p.k - q.k);
  const FIGHT = SCENES[scene] && SCENES[scene].fight; let heroDone = false, over = false;
  for (const e of list) { e.d(); if (e.tall) ghost = true; if (e.hero) heroDone = true; else if (FIGHT && heroDone && e.it && !e.it.occ && boxHit(e.it.x, e.it.y, e.it.hw * 2, e.it.hh, hx, hy, 16, 28)) over = true; }
  if (FIGHT && (over || ghost) && !hero.down) blitHero(hx, hy - (hero.z || 0));
  else if (ghost && !hero.down) { g.globalAlpha = .38; blitHero(hx, hy - (hero.z || 0)); g.globalAlpha = 1; }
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
  layer(C.bg, a, b, t, im => g.drawImage(im, -cx, -cy));
  if (rune.bgK > 0) layerA(C.bgOpen, a, b, t, rune.bgK, im => g.drawImage(im, -cx, -cy)); seamFeather('circle', a, b, t, -cx, -cy);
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
  g.setTransform(1, 0, 0, 1, -cx, -cy); worldMotes(n, cx, cy, .3); g.setTransform(1, 0, 0, 1, 0, 0);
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
function talkOpen(text, who) { sayEl.classList.remove('on'); sayT = 0; talkSpace(who); talk.on = true; talk.who = who; talk.t = 0; talk.text = text; talkLine.textContent = ''; talkRole.textContent = ROLES[who] || ''; talkEl.classList.add('on'); }
// the box sits above the speaker and the boy (never over the folk's heads); if there's no room above, under their feet;
// the tail points at whoever is talking
function placeTalk(cx, cy) {
  if (!talk.on) return;
  const sp = talk.who === 'gran' ? [gran.x, gran.y, gran.y - 32] : talk.who === 'door' ? [(HV.door[0] + HV.door[1]) / 2, HV.door[3], HV.door[2] - 36] : talk.who === 'cat' ? [CAT.x, CAT.y, CAT.y - 13]
    : (n_ => n_ ? [n_.x, n_.y, n_.y - 31] : SPK[talk.who] ? SPK[talk.who]() : [hero.x, hero.y, hero.y - 30])(scene === 'haven' ? NPCS.find(q => q.id === talk.who) : null);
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
function talkTo(id) { if (id === 'vendor' && story.eggs && !story.haven1) { say2(NPC_LINES.vendorEggs, () => beat('haven1')); aWas = true; aTap = false; return; }
  if (id === 'door') { talkOpen(story.dungeon1Done ? NPC_LINES.hallOpen : NPC_LINES.hallShut, 'door'); return; }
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
  layer(H_.bg, a, b, t, im => g.drawImage(im, -cx, -cy)); seamFeather('haven', a, b, t, -cx, -cy);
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
  worldMotes(n, cx, cy, .3); g.setTransform(1, 0, 0, 1, 0, 0);
  if (0) motes.forEach(m => { m.x = (m.x + m.s * .12) % W; const y = m.y + Math.sin(anim * .7 + m.p) * 3; const al = .3 + .25 * Math.sin(anim * 1.3 + m.p);
    g.fillStyle = n > .5 ? `rgba(200,215,255,${(al * .6).toFixed(2)})` : `rgba(255,232,180,${al.toFixed(2)})`; g.fillRect(Math.floor(m.x), Math.floor(y), 1, 1); });
}

const CBLK_SHUT = A.circle.block.concat(A.circle.monoBlock), CBLK_OPEN = A.circle.block.concat(A.circle.openBlock);
function setLook(L) {
  if (L === 'circle') { if (scene !== 'circle' && scene !== 'dungeon') go({to: 'circle', at: [A.circle.gate[0], A.circle.gate[1] + 22], dir: 1}); return; }
  if (L === 'haven') { if (scene !== 'haven') go({to: 'haven', at: A.haven.entry, dir: 1}); return; }
  if (!A.out[L]) return; LOOK = L;
  if (scene !== 'out') go({to: 'out', at: [190, 140], dir: 0});
  uiSync(); }
function setPrompt(i) { PROMPT = (i + 3) % 3; bubState = ''; uiSync(); }
function setPunch(i) { PSTYLE = i; uiSync(); }
function uiSync() {
  document.querySelectorAll('[data-punch]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.punch === PSTYLE));
  const inCircle = scene === 'circle' || scene === 'dungeon';
  document.querySelectorAll('[data-look]').forEach(b => b.setAttribute('aria-pressed', inCircle ? b.dataset.look === 'circle' : scene === 'haven' ? b.dataset.look === 'haven' : b.dataset.look === LOOK));
  document.getElementById('clockbox').style.display = FIGHTSC.has(scene) ? 'none' : '';
  document.querySelectorAll('[data-prompt]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.prompt === PROMPT));
  const el = document.getElementById('lookname'); if (el) el.textContent = LOOK_NAMES[inCircle ? 'circle' : scene === 'haven' ? 'haven' : LOOK_NAMES[scene] ? scene : LOOK];
  if (scene !== 'haven' && !(scene === 'out' && talk.who === 'gran') && !(typeof convo !== 'undefined' && convo)) talkClose();
}
function draw(door, nearRune) {
  const [a, b, t] = mixAt(hour);
  const n = NIGHTNESS[a] * (1 - t) + NIGHTNESS[b] * t;
  const cx = Math.round(cam.x) + (shakeT > 0 ? Math.round((Math.random() - .5) * 3) : 0), cy = Math.round(cam.y) + (shakeT > 0 ? Math.round((Math.random() - .5) * 3) : 0);
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  const fl = .82 + .18 * Math.sin(anim * 9.1) * Math.sin(anim * 5.3 + 1);
  if (scene === 'circle') seamDraw('circle', a, b, t, n, cx, cy, () => drawCircle(a, b, t, n, cx, cy, nearRune));
  else if (scene === 'dungeon') drawDungeon(cx, cy);
  else if (scene === 'haven') seamDraw('haven', a, b, t, n, cx, cy, () => drawHaven(a, b, t, n, cx, cy));
  else if (scene === 'wild' || scene === 'ambush') drawWorld(a, b, t, n, cx, cy);
  else if (scene === 'hear2') drawHear2(cx, cy);
  else if (isZone(scene) || scene === 'sacral') drawZone(a, b, t, n, cx, cy);
  else if (scene === 'bar' || scene === 'curio' || ROOMS12.includes(scene)) drawRoom2(cx, cy);
  else if (scene === 'hear') drawHear(cx, cy);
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
    const LI = liveItems(); LI.push(granItem(a, b, t, n, fk, f2, fl)); for (const o of actorItems(a, b, t)) LI.push({y: o.y, d: () => o.d()}); LI.filter(o => o.y <= hero.y).forEach(o => o.d(a, b, t));
    drawHero(sheet, a, b, t, [[FIRE[0], FIRE[1], fk * f2 * .75 * Math.max(0, 1 - dist(FIRE[0], FIRE[1] - 4) / 46)], [210, 100, n * .5 * fl * Math.max(0, 1 - dist(210, 100) / 34)], [67, 72, n * .4 * Math.max(0, 1 - dist(67, 72) / 24)]]);
    LI.filter(o => o.y > hero.y).forEach(o => o.d(a, b, t)); drawParts(); drawFx();
    occluders(A.out[LOOK].occl, O.atlas, a, b, t);
    if (fk && fireInFront) flame(FIRE[0], FIRE[1] - 2, fk);
    if (fk) glow(FIRE[0], FIRE[1] - 5, 34, 'rgba(255,150,60,A)', fk * .45 * f2);
    if (n > .55) flies.forEach(f => { f.x += Math.sin(anim * .9 + f.v) * .15; f.y += Math.cos(anim * .7 + f.p) * .1;
      const k = Math.max(0, Math.sin(anim * 2 + f.p * 3)) * (n - .5) * 2; if (k > .05) { g.fillStyle = `rgba(214,255,140,${k.toFixed(2)})`; g.fillRect(Math.floor(f.x), Math.floor(f.y), 1, 1); glow(f.x + .5, f.y + .5, 4, 'rgba(190,255,120,A)', k * .3); } });
    motes.forEach(m => { m.x = (m.x + m.s * .12) % W; const y = m.y + Math.sin(anim * .7 + m.p) * 3; const al = .3 + .25 * Math.sin(anim * 1.3 + m.p);   // v0.14: in the yard's own space
      g.fillStyle = n > .5 ? `rgba(200,215,255,${(al * .6).toFixed(2)})` : `rgba(255,232,180,${al.toFixed(2)})`; g.fillRect(Math.floor(m.x), Math.floor(y), 1, 1); });
    g.setTransform(1, 0, 0, 1, 0, 0);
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
  if (FIGHTSC.has(scene)) drawHUD(); else if ((scene === 'circle' || scene === 'wild' || scene === 'out') && (slip.on || slip.meter < 1)) drawSlipMeter(4, H - 16);
  if (scene === 'out') { g.setTransform(1, 0, 0, 1, 0, 0); placeTalk(cx, cy); }
  bubble(pending || cut ? null : scene === 'out' ? (door && door.kind === 'press' ? door : granPrompt() || interactPrompt()) : scene === 'circle' ? (interactPrompt() || (nearRune && runeMay() ? RUNE_PROMPT : null))
    : scene === 'haven' ? havenPrompt() || interactPrompt() : door && door.kind === 'press' ? door : interactPrompt(), cx, cy);
  if (talk.on && scene !== 'out' && scene !== 'haven') placeTalk(cx, cy);
  if (flashT > 0) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = `rgba(225,246,255,${Math.min(.85, flashT * 3).toFixed(3)})`; g.fillRect(0, 0, W, H); }
  if (fade > 0) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = `rgba(5,6,12,${fade.toFixed(3)})`; g.fillRect(0, 0, W, H); }
  storyOverlay();
  const hh = Math.floor(hour), mm = Math.floor((hour - hh) * 60);
  clockEl.textContent = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`; phaseEl.textContent = scene === 'out' || scene === 'circle' || scene === 'haven' || SCENES[scene].zone ? PHASE(hour) : ({house: 'inside, home', barn: 'inside, the barn', bar: 'inside, the bar', curio: 'inside, the curio shop', cafe: 'inside, the Lantern cafe', store: 'inside, the general store', library: 'inside, the library', inn: 'inside, the inn', pub: 'inside, the Tipsy Lantern', records: 'inside, the record shop', bakery: 'inside, the bakery', cottage: 'inside, an orchard cottage', guard: 'inside, the gatehouse', hear2: 'deeper in the ruin', ambush: ''})[scene] || '';
}
const clockEl = document.getElementById('clock'), phaseEl = document.getElementById('phase');
function fit() {
  const dpr = window.devicePixelRatio || 1, vw = window.innerWidth * dpr, vh = window.innerHeight * dpr;   // v0.11.2: device pixels, so the scale is whole on any screen
  const k0 = Math.max(1, Math.round(vh / 270));                // ~4x at 1080p, like the TV reference
  const sc = SCENES[scene]; let k = sc.zoom ? Math.max(2, Math.round(k0 * sc.zoom)) : k0;     // dungeons sit closer: 6x at 1080p
  const big = scene === 'circle' || scene === 'dungeon' || scene === 'haven' || scene === 'hear' || !!sc.zone;
  W = Math.min(big ? sc.w : 480, Math.ceil(vw / k)); H = Math.min(big ? sc.h : 300, Math.ceil(vh / k));
  cv.width = W; cv.height = H; g.imageSmoothingEnabled = false;
  cv.style.width = W * k / dpr + 'px'; cv.style.height = H * k / dpr + 'px';
  cv.style.left = Math.floor((vw - W * k) / 2) / dpr + 'px'; cv.style.top = Math.floor((vh - H * k) / 2) / dpr + 'px';   // r3: whole-pixel placement (no -50% transform: no half-pixel resample)
  for (const c of [g, bg_, hm_, hr_, an_, hg, pg, mg, sg, tcg]) if (c) c.imageSmoothingEnabled = false;
  document.body.style.setProperty('--hudk', k / dpr + 'px');                  // v0.9: the move hint sits just under the fight HUD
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
// =====================================================================================================================
// v0.12 · THE OUTLANDS (world.js). One joined-up, streamed overworld ('wild', 6144 x 5120 px) replaces v0.11's three
// boxed zones. The ranch, the first haven and the stone circle sit INSIDE it as windows onto their own (locked) pictures,
// so you can see the ranch roof from the paddocks and the haven's wall from the road; their gates are the doors.
//   · ground: drawn here per 256 px chunk (calm 2-3 tone grass that drifts with the country, dirt roads with a bank lip,
//     creek and ponds with an earth bank and foam, tilled fields, plank bridges), cached per time of day
//   · props: the python sprite library (wsprites.py: the ranch / green-world trees, bushes, rocks, farm props, cabins),
//     placed by hand for landmarks and by rule for woods, hedgerows and verges; depth-sorted with the actors
//   · time of day: one look-up grade per mode, fitted from the ranch and haven's own day -> gold / dusk / night art, so
//     the colour changes with the clock, never with the zone
// Country, south to north and west to east: Grandma's farmland -> hedgerows and paddocks -> the creek flats -> long grass
// -> the haven's green valley; east of the main road the woods thicken into the old country round the stones.
// =====================================================================================================================
const WL = {w: 10240, h: 5120, CH: 256};
const WL_HOLES = {
  ranch: {x: 2000, y: 4660, w: 480, h: 300}, haven: {x: 2100, y: 140, w: 640, h: 600}, circle: {x: 5300, y: 2500, w: 560, h: 384}};
// ---- noise -----------------------------------------------------------------------------------------------------------------
function wlH(x, y, s) { let h = (x | 0) * 374761393 + (y | 0) * 668265263 + (s | 0) * 2147483647; h = (h ^ (h >>> 13)) * 1274126177; h ^= h >>> 16; return (h >>> 0) / 4294967296; }
function wlN(x, y, sc, s) { const fx = x / sc, fy = y / sc, ix = Math.floor(fx), iy = Math.floor(fy), u = fx - ix, v = fy - iy;
  const a = wlH(ix, iy, s), b = wlH(ix + 1, iy, s), c = wlH(ix, iy + 1, s), d = wlH(ix + 1, iy + 1, s);
  const su = u * u * (3 - 2 * u), sv = v * v * (3 - 2 * v); return a + (b - a) * su + (c - a) * sv + (a - b - c + d) * su * sv; }
const wlClamp = (v, a, b) => v < a ? a : v > b ? b : v;
// ---- the map --------------------------------------------------------------------------------------------------------------
// roads: k road (22 wide) / track (14) / trail (9) / overgrown (7, grass breaking through)
const WL_HW = {road: 11, track: 7, trail: 4.5, overgrown: 3.5};
const J1 = [2320, 4000], J2 = [2300, 2950], J3 = [2260, 1650], J4 = [3850, 2860];
const WL_ROADS = [
  {id: 'main', k: 'road', pts: [[2448, 4672], [2446, 4560], [2420, 4470], [2350, 4380], [2300, 4250], [2310, 4130], J1, [2400, 3940], [2540, 3900], [2700, 3840], [2800, 3750], [2780, 3660], [2680, 3600], [2622, 3500],
    [2590, 3400], [2480, 3330], [2330, 3290], [2200, 3220], [2160, 3100], [2230, 3010], J2, [2320, 2800], [2420, 2660], [2560, 2540], [2630, 2400], [2580, 2250], [2450, 2140], [2310, 2060], [2210, 1940], [2190, 1800], J3,
    [2350, 1560], [2480, 1480], [2580, 1370], [2560, 1240], [2470, 1150], [2370, 1060], [2330, 960], [2380, 860], [2410, 790], [2420, 732]]},
  {id: 'swlane', k: 'track', pts: [[1990, 4932], [1880, 4930], [1760, 4900], [1620, 4860], [1480, 4820], [1340, 4780], [1210, 4740], [1150, 4720], [980, 4700], [820, 4640], [660, 4560], [540, 4440],
    [470, 4280], [440, 4100], [430, 3920], [440, 3740], [450, 3560], [442, 3410]]},
  {id: 'j1w', k: 'track', pts: [J1, [2200, 3990], [2050, 3960], [1880, 3930], [1700, 3900], [1520, 3880], [1380, 3920], [1260, 4020], [1180, 4180], [1150, 4350], [1150, 4560], [1150, 4720]]},
  {id: 'j1e', k: 'track', pts: [J1, [2480, 4050], [2650, 4080], [2850, 4100], [3050, 4080], [3250, 4060], [3370, 4066]]},
  {id: 'look', k: 'trail', pts: [J2, [2150, 2930], [1980, 2900], [1800, 2860], [1620, 2800], [1450, 2720], [1300, 2640], [1160, 2560], [1040, 2480], [966, 2430]]},
  {id: 'cabin', k: 'trail', pts: [[1450, 2720], [1420, 2560], [1380, 2420], [1340, 2300], [1320, 2206]]},
  {id: 'oldroad', k: 'track', pts: [J2, [2460, 2960], [2650, 2930], [2850, 2880], [3050, 2860], [3250, 2880], [3450, 2900], [3650, 2880], J4]},
  {id: 'gate', k: 'trail', pts: [J4, [3900, 2700], [3960, 2520], [4020, 2340], [4080, 2160], [4120, 1980], [4150, 1800], [4180, 1640], [4210, 1480], [4240, 1320], [4270, 1160], [4300, 1016]]},
  {id: 'stones', k: 'overgrown', pts: [J4, [3940, 2950], [4060, 3060], [4180, 3080], [4260, 3020], [4300, 2982], [4360, 2860], [4400, 2700], [4480, 2600], [4600, 2580], [4680, 2660], [4700, 2800], [4740, 2960],
    [4820, 3060], [4960, 3080], [5060, 3000], [5080, 2860], [5040, 2720], [5100, 2620], [5200, 2600], [5260, 2720], [5250, 2860], [5290, 2960], [5420, 2950], [5520, 2915], [5580, 2906], [5580, 2886]]},   // it winds: nobody keeps it
  {id: 'camp', k: 'track', pts: [J4, [3820, 3000], [3780, 3150], [3762, 3262]]},
  {id: 'swim', k: 'trail', pts: [J3, [2120, 1640], [1960, 1600], [1800, 1560], [1660, 1520]]},
  {id: 'orchard', k: 'track', pts: [J3, [2420, 1680], [2600, 1700], [2800, 1690], [3000, 1660], [3150, 1620], [3250, 1590]]},
  {id: 'east', k: 'track', pts: [[4300, 1016], [4450, 1080], [4650, 1110], [4900, 1130], [5150, 1140], [5450, 1150], [5750, 1150], [6000, 1145], [6250, 1120], [6500, 1060], [6760, 1080], [6980, 1150], [7100, 1160], [7240, 1150], [7500, 1110], [7800, 1100], [8100, 1120], [8300, 1180], [8420, 1320], [8480, 1560], [8520, 1840], [8600, 2120], [8800, 2190], [9050, 2180], [9200, 2120], [9200, 2010]]},
];
// the haven lane: market street runs on east out of the haven (its art ends at x 2740): pavement under the shopfronts, cobbles,
// the south kerb; three public buildings stand on its north side (lane12.py), a trail leaves its east end for the orchard
const ROOMS12 = ['cafe', 'store', 'library', 'inn'];
const LANE = {x0: 2740, x1: 3200, yb: 438, walk: 452, kerb: 499, y1: 504, hx: WL_HOLES.haven.x, hy: WL_HOLES.haven.y,
  bld: [['lane_store', 2796, 'store'], ['lane_library', 2930, 'library'], ['lane_inn', 3080, 'inn']]};
WL_ROADS.push({id: 'lanetrail', k: 'trail', pts: [[3176, 498], [3214, 560], [3236, 680], [3206, 840], [3184, 1000], [3214, 1180], [3236, 1380], [3250, 1590]]});
const WL_CREEK = [[-10, 3330], [300, 3360], [440, 3380], [700, 3420], [1000, 3460], [1300, 3450], [1600, 3470], [1900, 3520], [2200, 3560], [2450, 3560], [2622, 3500], [2800, 3440],
  [3050, 3420], [3300, 3440], [3550, 3400], [3760, 3352], [4000, 3330], [4300, 3300], [4600, 3260], [4900, 3200], [5200, 3140], [5500, 3100], [5800, 3080], [6160, 3060]];
const WL_CREEK_HW = 15;
// v0.13: the creek runs on east under the new country; a river comes down from the north and is forded on the east road
WL_CREEK.push([6600, 3040], [7100, 3000], [7600, 3060], [8200, 3020], [8800, 3080], [9400, 3040], [10260, 3000]);
const WL_RIVER = [[7050, -10], [7020, 300], [6980, 640], [7030, 900], [7050, 1150], [7010, 1500], [7060, 1900], [7000, 2300], [7040, 2700], [7080, 3010]];
const WL_PONDS = [{x: 1500, y: 1490, rx: 110, ry: 58}, {x: 3100, y: 4220, rx: 84, ry: 44}, {x: 4110, y: 1160, rx: 118, ry: 56}];
const WL_PLANKS = [[1610, 1484, 1690, 1496], [431, 3392, 453, 3404], [431, 3352, 453, 3362]];   // the swimming-hole jetty, the washed-out bridge's two stubs
const WL_FIELDS = [{x0: 2050, y0: 4380, x1: 2262, y1: 4560, k: 'veg'}, {x0: 2640, y0: 4300, x1: 2880, y1: 4560, k: 'wheat'}, {x0: 920, y0: 4780, x1: 1110, y1: 4990, k: 'veg'},
  {x0: 1240, y0: 4440, x1: 1440, y1: 4640, k: 'wheat'}, {x0: 2700, y0: 1730, x1: 2960, y1: 1900, k: 'orchard'}];
// fences: rail (farm) or old (grey, sagging wire). gaps: [x, y, half-width]
const WL_FENCES = [
  {k: 'rail', pts: [[2236, 4150], [2600, 4150]], gaps: [[2306, 4150, 16]]}, {k: 'rail', pts: [[2236, 4482], [2600, 4482]], gaps: [[2414, 4482, 16]]},
  {k: 'rail', pts: [[2236, 4150], [2236, 4482]]}, {k: 'rail', pts: [[2600, 4150], [2600, 4482]]},
  {k: 'rail', pts: [[2440, 4116], [3380, 4116]], gaps: [[3100, 4116, 0]]}, {k: 'rail', pts: [[2460, 4030], [2460, 3950]]},
  {k: 'rail', pts: [[3400, 3440], [3400, 5120]], gaps: [[3400, 4066, 13]], gate: [3400, 4066]},
  {k: 'rail', pts: [[880, 4600], [1380, 4600]], gaps: [[1150, 4600, 14]]}, {k: 'rail', pts: [[880, 4600], [880, 5000]], gaps: [[880, 4646, 16]]}, {k: 'rail', pts: [[880, 5000], [1380, 5000]]},
  {k: 'rail', pts: [[2680, 1720], [2980, 1720]], gaps: [[2830, 1720, 14]]},
  {k: 'old', pts: [[3300, 0], [3300, 1640]]}, {k: 'old', pts: [[3300, 1640], [5900, 1640]], gaps: [[4180, 1640, 16]]}, {k: 'old', pts: [[5900, 1640], [5900, 5110]]},
  {k: 'old', pts: [[4300, 1640], [4300, 3300]], gaps: [[4300, 2982, 12]]},
];
// hedgerows: bushes shoulder to shoulder with the odd tree, along the paddock tracks
const WL_HEDGES = [[[1560, 3850], [2270, 3960]], [[2380, 3955], [2420, 3860]], [[2480, 4000], [3360, 4030]], [[2236, 4130], [2236, 3700]], [[2660, 4130], [2660, 3780]],
  [[1240, 3980], [1110, 4560]], [[1600, 4800], [1960, 4880]], [[1500, 4960], [1980, 4990]]];
// hand-placed landmarks: [sprite, x, y, flip?]
const WL_PLACES = [
  // the neighbour's farm (down the south-west lane)
  ['farmhouse', 1100, 4690], ['shed', 1240, 4700], ['windmill', 980, 4590], ['trough', 1030, 4740], ['bale', 1270, 4760], ['bale', 1290, 4772, 1], ['woodpile', 1190, 4610], ['pump', 1060, 4612],
  ['scarecrow', 1010, 4880], ['wheelbarrow', 1130, 4790], ['mailbox', 1196, 4760], ['barrel', 1222, 4706], ['bucket', 1232, 4712], ['sack', 1260, 4716], ['cartwheel', 960, 4710], ['chopblock', 1210, 4640],
  ['signpost3', 1180, 4746],
  // the home paddocks and the dam paddock
  ['trough', 2500, 4300], ['tank', 2550, 4200], ['bale', 2300, 4420], ['bale', 2320, 4430, 1], ['windmill', 3020, 4160], ['trough', 3060, 4180], ['signpost3', 2352, 4012], ['bale', 2700, 4580],
  ['signboard', 3366, 4058], ['mailbox', 2470, 4640], ['sawhorse', 2310, 4560], ['bale', 2780, 4590, 1],
  // the creek bridge and the washed-out one
  ['signboard', 466, 3424], ['stump', 420, 3430], ['log_1', 500, 3440],
  // the crossroads (J2): a bench, the signpost, the post rider's bike spot
  ['signpost3', 2336, 2966], ['bench', 2262, 2930], ['noticeboard', 2370, 2928], ['rock_2', 2370, 2996],
  // the lookout: rocks, a bench facing west, a cairn
  ['boulder_0', 930, 2400], ['boulder_1', 1010, 2390], ['bench', 950, 2450], ['cairn_0', 990, 2470], ['rock_1', 900, 2460], ['rock_3', 1040, 2440],
  // the abandoned cabin (the v0.11 one, moved up the cabin trail into the long grass)
  ['cabin_broken', 1300, 2190], ['mailbox', 1356, 2222], ['fencefrag', 1240, 2230], ['barrel', 1236, 2196], ['bucket', 1376, 2196], ['stump_1', 1400, 2250],
  // J3 and the haven road
  ['signpost3', 2290, 1666], ['well', 2200, 1600], ['bench', 2500, 1300],
  // the swimming hole
  ['log_0', 1560, 1580], ['reeds_0', 1420, 1550], ['reeds_1', 1590, 1440], ['reeds_2', 1380, 1460], ['stump_0', 1700, 1540], ['bucket', 1690, 1500],
  // the orchard and the hives
  ['shed', 3200, 1560], ['crates', 3240, 1610], ['signboard', 3270, 1600], ['barrel', 3160, 1600],
  // the old road east, J4 and the woodcutter's camp
  ['signpost3', 3884, 2846], ['woodpile', 3700, 3240], ['chopblock', 3790, 3236], ['log_2', 3820, 3280], ['stump_2', 3730, 3290], ['sawhorse', 3760, 3214], ['shed', 3680, 3200],
  // the overgrown way to the stones: warning cairns, the sign, offerings
  ['cairn_0', 4156, 3100], ['cairn_1', 4228, 3078], ['signboard', 4340, 2977], ['cairn_0', 4688, 2876], ['cairn_1', 5107, 2880], ['cairn_0', 5224, 2771], ['stump_1', 4985, 3031],
  ['snag_0', 4573, 2528], ['snag_1', 4748, 3078], ['snag_2', 5158, 2683], ['cairn_1', 4446, 2590], ['cairn_0', 5300, 2900],
  // the old gate (drawn live) and the pond country behind it: the mound, lanterns, the shack, the Ranger's log
  ['ruin', 4300, 1000], ['stonelantern', 4258, 1018], ['stonelantern', 4344, 1018], ['cairn_1', 4370, 1060], ['log_1', 4200, 1080], ['shed', 4000, 1060], ['reeds_0', 4010, 1200], ['reeds_2', 4200, 1214],
  ['signpost2', 4470, 1074], ['breadbox', 4140, 1580], ['boulder_0', 4240, 1500],
  // the haven lane: the store, the library, the inn; crates and boards on the pavement; lamps, planters, a bench on the south verge
  ['lane_store', 2796, 438], ['lane_library', 2930, 438], ['lane_inn', 3080, 438],
  ['crate_or', 2758, 451], ['crate_ap', 2770, 452], ['aframe', 2822, 452], ['aframe_book', 2900, 451], ['bikeb', 2986, 451], ['barrelfl', 3006, 450], ['pots', 3150, 450], ['cafetable', 3172, 470],
  ['lamppost', 2780, 520], ['planter', 2846, 514], ['bench', 2900, 522], ['lamppost', 2960, 520], ['planter2', 3016, 514], ['flowercart', 3070, 524], ['lamppost', 3130, 520], ['streettree', 2760, 600],
  ['signpost1', 3196, 520],
  // the haven road verge near the gate
  ['lamppost', 2380, 790], ['lamppost', 2462, 790], ['bench', 2470, 840],
];
// ---- v0.13: THE WALLS. The first haven gets an outer ward (curtain walls round the haven and Lantern Lane, a gatehouse on the
// haven road, a postern for the orchard trail, towers at the corners, guards); far east, past the heath, the ford and the
// poplar mile, KINDLEWICK: the second haven, a walled city of four quarters (the Gate Ward, Lantern Square, Neon Row,
// Orchard End) with the Old Square (the v0.11 lantern square, its bar and curio shop) through an inner arch.
// Walls are drawn here (wlPaintWalls); the city's houses come from the python sprite library (city13.py).
WL_PLACES.splice(WL_PLACES.findIndex(p => p[0] === 'lamppost' && p[1] === 2380), 3, ['lamppost', 2362, 846], ['lamppost', 2482, 846], ['bench', 2530, 856], ['signboard', 2500, 846]);
const HAVEN_W = {x0: 2040, y0: 92, x1: 3270, y1: 800};
const CITY = {x0: 8600, y0: 440, x1: 10000, y1: 2000};
// walls: h (runs east-west, foot line y) or v (runs north-south, line x); gates: open spans along the run
const WALLS = [
  {k: 'h', y: HAVEN_W.y1, x0: HAVEN_W.x0, x1: HAVEN_W.x1, gates: [[2396, 2448], [3194, 3240]]}, {k: 'h', y: HAVEN_W.y0, x0: HAVEN_W.x0, x1: HAVEN_W.x1, gates: []},
  {k: 'v', x: HAVEN_W.x0, y0: HAVEN_W.y0, y1: HAVEN_W.y1}, {k: 'v', x: HAVEN_W.x1, y0: HAVEN_W.y0, y1: HAVEN_W.y1},
  {k: 'h', y: CITY.y1, x0: CITY.x0, x1: CITY.x1, gates: [[9174, 9226]]}, {k: 'h', y: CITY.y0, x0: CITY.x0, x1: CITY.x1, gates: []},
  {k: 'v', x: CITY.x0, y0: CITY.y0, y1: CITY.y1}, {k: 'v', x: CITY.x1, y0: CITY.y0, y1: CITY.y1},
  {k: 'h', y: 700, x0: 9000, x1: 9440, gates: [[9108, 9156]], low: true},
];
const TOWERS = [[2040, 800], [3270, 800], [2040, 92], [3270, 92], [2370, 800], [2474, 800], [3176, 800], [3258, 800], [2660, 92],
  [8600, 2000], [10000, 2000], [8600, 440], [10000, 440], [9150, 2000], [9250, 2000], [8600, 1220], [10000, 1220], [9300, 440]];
const ARCHES = [[2422, 800, 'gatearch'], [3217, 800, 'postern'], [9200, 2000, 'gatearch'], [9132, 700, 'postern']];
// paving inside the walls: cobbled streets, flagged squares
const CITY_PAVE = [
  {x0: 9000, y0: 1800, x1: 9420, y1: 1996, k: 'flag'},   // the Gate Ward
  {x0: 9176, y0: 1180, x1: 9226, y1: 1800, k: 'cob'},    // the high street
  {x0: 9000, y0: 960, x1: 9440, y1: 1180, k: 'flag'},    // Lantern Square
  {x0: 9112, y0: 704, x1: 9152, y1: 960, k: 'cob'},      // the lane to the Old Square
  {x0: 9440, y0: 1040, x1: 9980, y1: 1092, k: 'cob'},    // Neon Row
  {x0: 9440, y0: 1092, x1: 9484, y1: 1432, k: 'cob'},
  {x0: 9440, y0: 1380, x1: 9980, y1: 1432, k: 'cob'},    // Neon Row, the back street
  {x0: 8660, y0: 1480, x1: 9176, y1: 1514, k: 'cob'},    // Orchard End lanes
  {x0: 8660, y0: 1740, x1: 9176, y1: 1772, k: 'cob'},
  {x0: 9226, y0: 1600, x1: 9900, y1: 1634, k: 'cob'},    // the east lane past the duck pond
  {x0: 2760, y0: 640, x1: 3200, y1: 664, k: 'cob'},      // the haven's outer ward lane (south of Lantern Lane)
];
// buildings: [sprite, x, foot y, room or null]; doors are cut from the sprite's own geometry (A.city)
const CITY_BLD = [
  ['c_guard', 9070, 1840, 'guard'], ['c_stable', 9340, 1840, null],
  ['c_house1', 9070, 960, null], ['c_pub', 9220, 960, 'pub'], ['c_house4', 9374, 960, null],
  ['c_hall', 9546, 1040, null], ['c_records', 9684, 1040, 'records'], ['c_tailor', 9800, 1040, null], ['c_house2', 9916, 1040, null],
  ['c_undercroft', 9530, 1380, null], ['c_shop2', 9656, 1380, null], ['c_shop3', 9780, 1380, null], ['c_house3', 9904, 1380, null],
  ['c_cottage', 8740, 1480, 'cottage'], ['c_cottage2', 8880, 1480, null], ['c_bakery', 9060, 1480, 'bakery'],
  ['c_cottage3', 8740, 1740, null], ['c_cottage2', 8900, 1740, null], ['c_house4', 9060, 1740, null],
  ['c_cottage3', 9330, 1600, null], ['c_house2', 9480, 1600, null], ['c_cottage', 9800, 1600, null],
  // the haven's outer ward: houses between Lantern Lane and the wall
  ['c_house3', 2810, 640, null], ['c_cottage3', 2930, 640, null], ['c_house4', 3060, 640, null], ['c_cottage2', 3170, 640, null],
  // farms in the orchard country outside Kindlewick
  ['c_cottage2', 8150, 1640, null], ['c_cottage3', 7740, 940, null], ['c_stable', 8290, 1700, null],
];
for (const [s, x, y] of CITY_BLD) WL_PLACES.push([s, x, y]);
WL_PLACES.push(
  // the Gate Ward
  ['c_stall_fruit', 9030, 1960], ['c_stall_bread', 9080, 1964], ['noticeboard', 9290, 1924], ['well', 9370, 1950], ['barrel', 9126, 1846], ['c_crate_ap', 9140, 1850], ['woodpile', 9420, 1846],
  ['bale', 9400, 1860], ['lamppost', 9160, 1980], ['lamppost', 9240, 1980], ['trough', 9300, 1872], ['wheelbarrow', 9010, 1880],
  // Lantern Square: lamps, tables, stalls, a well for a fountain, planters, benches
  ['lamppost', 9010, 990], ['lamppost', 9420, 990], ['lamppost', 9010, 1170], ['lamppost', 9420, 1170], ['well', 9220, 1080],
  ['cafetable', 9140, 1010], ['cafetable', 9300, 1010], ['cafetable', 9120, 1140], ['cafetable', 9330, 1140], ['c_stall_flower', 9040, 1100], ['c_stall_fruit', 9396, 1100],
  ['planter', 9180, 1170], ['planter2', 9270, 1170], ['bench', 9220, 1150], ['flowercart', 9060, 1040], ['barrelfl', 9160, 966], ['barrelfl', 9284, 966], ['aframe', 9196, 974],
  // the lane to the Old Square
  ['stonelantern', 9102, 716], ['stonelantern', 9164, 716], ['lamppost', 9100, 860], ['planter', 9170, 900],
  // Neon Row
  ['lamppost', 9500, 1100], ['lamppost', 9740, 1100], ['lamppost', 9920, 1100], ['bikeb', 9610, 1048], ['aframe_book', 9716, 1050], ['pots', 9840, 1048], ['crate_or', 9590, 1386], ['c_barrel', 9706, 1388],
  ['bikeb', 9846, 1388], ['lamppost', 9600, 1440], ['lamppost', 9860, 1440], ['cafetable', 9940, 1100], ['signboard', 9470, 1236],
  // Orchard End
  ['picket', 8740, 1528], ['picket', 8880, 1528], ['mailbox', 8780, 1490], ['barrel', 8930, 1490], ['planter', 9010, 1490], ['aframe', 9090, 1492], ['bale', 8690, 1660], ['bale', 8706, 1668, 1],
  ['wheelbarrow', 8820, 1770], ['bucket', 8990, 1756], ['pump', 9010, 1700], ['scarecrow', 9700, 1830], ['tank', 9920, 1720], ['bench', 9560, 1700], ['lamppost', 9300, 1640], ['lamppost', 9700, 1640],
  ['mailbox', 9360, 1612], ['picket', 9800, 1648],
  // the haven's outer ward: guards' brazier, a cart, barrels by the wall, a well, a noticeboard just inside the gate
  ['barrel', 2340, 780], ['c_barrel', 2500, 778], ['noticeboard', 2520, 760], ['woodpile', 2300, 770], ['well', 2860, 720], ['lamppost', 2790, 690], ['lamppost', 3120, 690],
  ['crate_or', 3020, 680], ['c_crate_ap', 3034, 684], ['bench', 2960, 700], ['planter', 2900, 692], ['wheelbarrow', 2700, 760], ['bale', 2640, 770],
  // the long road east: the heath (a waystation's ruin, standing stones, a lone snag), the ford, the poplar mile, the orchard country
  ['ruin', 6420, 1010], ['cairn_1', 6380, 1020], ['boulder_0', 6300, 1180], ['boulder_1', 6560, 1200], ['cairn_0', 6620, 1000], ['snag_1', 6700, 1220], ['signpost2', 6200, 1150],
  ['boulder_1', 6050, 1060], ['cairn_1', 6860, 1010], ['rock_2', 6900, 1210],
  ['signboard', 6930, 1190], ['log_1', 7110, 1206], ['stump_2', 7140, 1100], ['reeds_0', 6996, 1100], ['reeds_1', 7090, 1190],
  ['woodpile', 7380, 1196], ['log_0', 7420, 1206], ['sack', 7440, 1196], ['cartwheel', 7460, 1210], ['bucket', 7400, 1210], ['signpost3', 7820, 1140],
  ['scarecrow', 8000, 1380], ['trough', 8200, 1740], ['bale', 8100, 1760], ['bale', 8120, 1770, 1], ['windmill', 8040, 1660], ['mailbox', 8190, 1660], ['signpost2', 8440, 1240],
);
const WL_POPLARS = []; for (const sd of [-1, 1]) for (let x = 7260 + (sd > 0 ? 17 : 0), k = 0; x < 7800; x += Math.round(34 * (.72 + wlH(k, sd + 5, 104) * .56)), k++) { if (wlH(k, sd, 105) < .08) continue;   // v0.15: never a clone row
  WL_POPLARS.push([x, (x < 7500 ? 1150 - (x - 7260) * .16 : 1112) + sd * 32 + (sd > 0 ? 26 : 0) + Math.round((wlH(k, sd, 106) - .5) * 6)]); }
WL_FIELDS.push({x0: 7880, y0: 1240, x1: 8240, y1: 1480, k: 'wheat'}, {x0: 7700, y0: 1560, x1: 7980, y1: 1780, k: 'veg'}, {x0: 9660, y0: 1760, x1: 9900, y1: 1900, k: 'veg'},
  {x0: 8660, y0: 1560, x1: 8980, y1: 1700, k: 'orchard'}, {x0: 8660, y0: 1250, x1: 8980, y1: 1440, k: 'orchard'}, {x0: 7560, y0: 860, x1: 7900, y1: 1040, k: 'orchard'});
WL_PONDS.push({x: 9620, y: 1720, rx: 70, ry: 34}, {x: 6480, y: 1300, rx: 90, ry: 40});
const inCity = (x, y) => x > CITY.x0 && x < CITY.x1 && y > CITY.y0 && y < CITY.y1;
const inHavenW = (x, y) => x > HAVEN_W.x0 && x < HAVEN_W.x1 && y > HAVEN_W.y0 && y < HAVEN_W.y1;
function paveAt(x, y) { for (const p of CITY_PAVE) if (x >= p.x0 && x < p.x1 && y >= p.y0 && y < p.y1) return p; return null; }
// ---- country: 0 farm, 1 hedge / paddock, 2 long grass, 3 woods, 4 the old country ------------------------------------------------
const WL_CIRC_C = [WL_HOLES.circle.x + 280, WL_HOLES.circle.y + 200];
function wlBiome(x, y) {
  const X = x + (wlN(x, y, 700, 1) - .5) * 260, Y = y + (wlN(x, y, 600, 2) - .5) * 220;
  let tw = Y > 3900 ? 0 : Y > 3250 ? (3900 - Y) / 650 : Y > 2650 ? 1 + (3250 - Y) / 600 : Y > 2000 ? 2 : Y > 1300 ? 2 - (2000 - Y) / 700 * 1.5 : .4;
  if (X > 3000) { const te = 3 + wlClamp((X - 4100) / 900, 0, 1); tw = tw + (te - tw) * wlClamp((X - 3000) / 600, 0, 1); }
  const dc = Math.hypot(x - WL_CIRC_C[0], (y - WL_CIRC_C[1]) * 1.2); tw = tw + (.8 - tw) * wlClamp(1 - (dc - 300) / 170, 0, 1);   // the stones sit in an old sunlit clearing
  const dp = Math.hypot(x - 4110, y - 1160); tw = tw + (2.7 - tw) * wlClamp(1 - (dp - 160) / 300, 0, 1) * .6;                 // the rain pond: softer woods
  if (X > 5600) { const hk = wlClamp((X - 5600) / 800, 0, 1), fk = wlClamp((X - 7300) / 700, 0, 1);       // v0.13: heath, then farmland
    const far = wlClamp((Math.abs(Y - 1200) - 900) / 600, 0, 1);                                                  // away from the road the old woods stay
    tw = tw + (2.35 - tw) * hk * (1 - far); tw = tw + (.7 - tw) * fk * (1 - far * .7); }
  return wlClamp(tw, 0, 4);
}
// forest: where the trees close in (higher = thicker); thresholds per country
function wlForest(x, y, t) {
  let f = wlN(x, y, 300, 5) * .62 + wlN(x, y, 95, 6) * .38;
  const th = t < 1 ? .8 - t * .06 : t < 2 ? .74 + (t - 1) * .02 : t < 3 ? .76 - (t - 2) * .3 : .46 - (t - 3) * .06;
  const edge = Math.min(x, y, WL.w - x, WL.h - y); if (edge < 200) f += (200 - edge) / 200 * .6;            // the world's rim is woods
  for (const k in WL_HOLES) { const H_ = WL_HOLES[k], dx = Math.max(H_.x - x, 0, x - H_.x - H_.w), dy = Math.max(H_.y - y, 0, y - H_.y - H_.h), d = Math.hypot(dx, dy);
    if (d < 90) f += (90 - d) / 90 * .5; }                                                                // the holes are framed by trees
  if (inCity(x, y) || inHavenW(x, y)) f -= 1.2; else if (Math.abs(x - CITY.x0 - 700) < 840 && Math.abs(y - 1220) < 880) f -= .5;
  if (x > 3300 && x < 6200 && y < 1640) f += .12; if (x > 4300 && y > 1640 && y < 3300) f += .1;                      // behind the old fences
  return f - th;
}
const WL_PAL = [   // per country: base, alt, light, shade (forest floor)
  [[0x5a, 0x8e, 0x40], [0x4e, 0x80, 0x3c], [0x6c, 0x9e, 0x46], [0x40, 0x6e, 0x36]],
  [[0x56, 0x88, 0x3e], [0x4a, 0x7a, 0x3a], [0x66, 0x96, 0x44], [0x3c, 0x68, 0x34]],
  [[0x76, 0x80, 0x44], [0x68, 0x72, 0x3c], [0x86, 0x8e, 0x4c], [0x54, 0x5e, 0x32]],
  [[0x4c, 0x7c, 0x44], [0x45, 0x72, 0x40], [0x5a, 0x8c, 0x4a], [0x34, 0x5c, 0x36]],
  [[0x38, 0x5a, 0x40], [0x32, 0x52, 0x3a], [0x44, 0x6a, 0x4a], [0x26, 0x42, 0x32]]];
const WL_PALQ = [];   // v0.13: eighth steps (33 palettes): transitions drift, never band
for (let q = 0; q <= 32; q++) { const t = q / 8, i = Math.min(3, Math.floor(t)), k = t - i; WL_PALQ.push(WL_PAL[0].map((_, j) => WL_PAL[i][j].map((v, c) => Math.round(v + (WL_PAL[i + 1][j][c] - v) * k)))); }
const hexC = h => [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
const WL_PATH = ['c4a06a', 'b4905c', 'a68250', 'd0ae76'].map(hexC), WL_PATHW = ['8e7e5e', '7e6e52', '6e6048', 'a29272'].map(hexC), WL_LIP = hexC('7a5a36'), WL_LIPW = hexC('4a3e2c');
const WL_WATER = ['5cc4b4', '4ab0a6', '9ee0d0', '3e9a96'].map(hexC), WL_BANK = ['c8742e', 'a2561e', '5a3018'].map(hexC), WL_FOAM = hexC('e6fff4');
const WL_BANKN = ['4a3220', '6e4a2c'].map(hexC), WL_WSH = hexC('3a8e8a'), WL_BANKS = ['a8784a', '7e5432', '553620'].map(hexC), WL_STONEB = ['b4ae9c', '8a8476', '5e5a50'].map(hexC);   // v0.15 banks
const WL_SOIL = ['6b4a2c', '5a3c22', '7d5834', '3b7c3a', '58994a', '8cc462'].map(hexC), WL_WHEAT = ['c8a84a', 'b08e3a', 'dcc068', '8a6e2a'].map(hexC);
const LANE_SS = ['5e4a30', '92784d', 'b79b67', 'd5bd81', 'efdca3'].map(hexC), LANE_CB = ['4f4739', '6c675c', '898171', 'a69c87', 'c3b8a6'].map(hexC), LANE_DK = hexC('3f301d');
function hvH(...a) { let v = 2166136261; for (const x of a) v = Math.imul((v ^ (x | 0)) >>> 0, 16777619) >>> 0; return v; }
const LANE_CUTS = new Map();
function laneFlag(x, y, seed = 7) {
  const row = Math.floor(y / 7), r = y % 7; let cuts = LANE_CUTS.get(row);
  if (!cuts) { cuts = []; let xx = -(hvH(row, seed) % 9), k = 0; while (xx < 2000) { cuts.push(xx); xx += 8 + hvH(row, k, seed) % 9; k++; } LANE_CUTS.set(row, cuts); }
  let a = cuts[0]; for (const c of cuts) { if (c > x) break; a = c; }
  const u = x - a, k = hvH(a, row, seed) % 9;
  if (r === 6 || u === 0) return 1; if (r === 0 && k % 3 === 0) return 4; return k < 6 ? 3 : 2;
}
function laneCobble(x, y) {
  const row = Math.floor(y / 5), r = y % 5, off = (row % 2) * 3 + hvH(row, 9) % 2, u = (x + off) % 7, col = Math.floor((x + off) / 7), k = hvH(col, row, 2) % 7;
  if (r === 4 || u === 6) return (r === 4 && u === 6) ? 'c0' : 'c1';
  if ((r === 0 && (u === 0 || u === 5)) || (r === 3 && (u === 0 || u === 5))) return 'c1';
  const base = k < 4 ? 'c3' : k < 6 ? 'c2' : 's2';
  if (r === 0 || (u === 0 && r < 3)) return base === 'c3' ? 'c4' : 'c3';
  return base;
}
function laneCol(x, y) {
  const hx = x - LANE.hx, hy = y - LANE.hy;
  if (x >= LANE.x1 - 3) return x === LANE.x1 - 1 ? LANE_DK : LANE_SS[x === LANE.x1 - 3 ? 4 : 2];
  if (y < LANE.walk) return y === LANE.yb - 8 ? LANE_DK : LANE_SS[laneFlag(hx, hy)];
  if (y < LANE.kerb) { const c = laneCobble(hx, hy); return c[0] === 'c' ? LANE_CB[+c[1]] : LANE_SS[+c[1]]; }
  return y === LANE.kerb ? LANE_CB[0] : y === LANE.kerb + 1 ? LANE_SS[4] : y === LANE.kerb + 2 ? LANE_SS[2] : LANE_DK;
}
const WL_PLANK = ['8e5c34', '6c4026', 'ab7644', '3a2616'].map(hexC);
const WL_DIRT = ['806a46', '74603e'].map(hexC), WL_HEATH = ['76685a', '6a5e52'].map(hexC);
// a tuft: a little three-blade clump on a jittered 9 px grid (1 = the lit blade tips, 2 = the shade at its foot)
function wlTuft(x, y) { const cx = Math.floor(x / 9), cy = Math.floor(y / 9), h = wlH(cx, cy, 33); if (h > .42) return 0;
  const tx = cx * 9 + 2 + (wlH(cx, cy, 34) * 5 | 0), ty = cy * 9 + 2 + (wlH(cx, cy, 35) * 5 | 0), dx = x - tx, dy = y - ty;
  if (dy === 0 && (dx === 0 || dx === 2)) return 1; if (dy === -1 && dx === 1) return 1; if (dy === 1 && dx >= 0 && dx <= 2) return 2; return 0; }
// the odd flower: a 3-pixel bloom in small drifts (never single specks)
const WL_FLW = [[0xf2, 0xee, 0xde], [0xe8, 0xcc, 0x5e], [0xc6, 0x98, 0xd8]];
function wlFlower(x, y) { if (wlN(x, y, 60, 36) < .72) return null; const cx = Math.floor(x / 13), cy = Math.floor(y / 11), h = wlH(cx, cy, 37); if (h > .3) return null;
  const tx = cx * 13 + 3 + (wlH(cx, cy, 38) * 7 | 0), ty = cy * 11 + 3 + (wlH(cx, cy, 39) * 5 | 0), dx = x - tx, dy = y - ty;
  if ((dx === 0 && Math.abs(dy) <= 1) || (dy === 0 && Math.abs(dx) <= 1)) return dx === 0 && dy === 0 ? [0xf8, 0xe0, 0x70] : WL_FLW[(h * 10 | 0) % 3]; return null; }
// ---- geometry helpers ------------------------------------------------------------------------------------------------------
function segD(px, py, ax, ay, bx, by) { const dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy; let t = L ? ((px - ax) * dx + (py - ay) * dy) / L : 0; t = t < 0 ? 0 : t > 1 ? 1 : t; const ex = ax + dx * t - px, ey = ay + dy * t - py; return Math.sqrt(ex * ex + ey * ey); }
const WL_SEGS = [];   // every road / creek segment: {ax, ay, bx, by, hw, k}
for (const r of WL_ROADS) for (let i = 0; i < r.pts.length - 1; i++) WL_SEGS.push({ax: r.pts[i][0], ay: r.pts[i][1], bx: r.pts[i + 1][0], by: r.pts[i + 1][1], hw: WL_HW[r.k], k: r.k, road: r.id});
for (let i = 0; i < WL_CREEK.length - 1; i++) WL_SEGS.push({ax: WL_CREEK[i][0], ay: WL_CREEK[i][1], bx: WL_CREEK[i + 1][0], by: WL_CREEK[i + 1][1], hw: WL_CREEK_HW, k: 'creek'});
for (let i = 0; i < WL_RIVER.length - 1; i++) WL_SEGS.push({ax: WL_RIVER[i][0], ay: WL_RIVER[i][1], bx: WL_RIVER[i + 1][0], by: WL_RIVER[i + 1][1], hw: 20, k: 'creek'});
function segsNear(x0, y0, x1, y1, pad) { return WL_SEGS.filter(s => Math.max(s.ax, s.bx) + s.hw + pad > x0 && Math.min(s.ax, s.bx) - s.hw - pad < x1 && Math.max(s.ay, s.by) + s.hw + pad > y0 && Math.min(s.ay, s.by) - s.hw - pad < y1); }
function inHole(x, y) { for (const k in WL_HOLES) { const H_ = WL_HOLES[k]; if (x >= H_.x && x < H_.x + H_.w && y >= H_.y && y < H_.y + H_.h) return k; } return null; }
const WASHED = [442, 3378];   // the washed-out bridge: water wins between the two stubs
// the class of one ground pixel: 0 grass, 1 path, 2 water, 3 soil, 4 plank, 5 hole, 6 wheat, 7 orchard grass, 8 the lane's paving
function wlClass15(x, y, segs) {
  if (inHole(x, y)) return 5;
  if (x >= LANE.x0 && x < LANE.x1 && y >= LANE.yb - 8 && y < LANE.y1) return 8;
  if ((x > 2700 && x < 3300 && y > 600 && y < 700) || (x > 8900 && x < 10000 && y > 690 && y < 2000)) { const pv = paveAt(x, y); if (pv) return pv.k === 'cob' ? 9 : 10; }
  for (const p of WL_PLANKS) if (x >= p[0] && x <= p[2] && y >= p[1] && y <= p[3]) return 4;
  let road = 99, water = 99, wob = (wlN(x, y, 9, 7) - .5) * 3;
  for (const s of segs) { const d = segD(x, y, s.ax, s.ay, s.bx, s.by) - s.hw; if (s.k === 'creek') { const dw = d + (wlN(x, y, 23, 8) - .5) * 5; if (dw < water) water = dw; } else if (d + wob < road) { road = d + wob; if (road < 0 && s.k === 'overgrown' && wlN(x, y, 6, 9) > .6) road = 1; } }
  for (const p of WL_PONDS) { const e = Math.sqrt(((x - p.x) / p.rx) ** 2 + ((y - p.y) / p.ry) ** 2); const d = (e - 1) * Math.min(p.rx, p.ry) + (wlN(x, y, 17, 10) - .5) * 6; if (d < water) water = d; }
  if (water < 0) { if (road < 0 && Math.hypot(x - WASHED[0], y - WASHED[1]) > 26) return 4; return 2; }
  if (road < 0) return 1;
  for (const f of WL_FIELDS) if (x >= f.x0 && x < f.x1 && y >= f.y0 && y < f.y1) {
    if (f.k === 'wheat') { const e = Math.min(x - f.x0, f.x1 - 1 - x, y - f.y0), rag = wlN(x, y, 7, 91) * 7;   // v0.15: a ragged edge, and only the heads show at the back
      if (e < rag - 1) return 0; if (y - f.y0 < 2 && ((x - f.x0 + 1) % 4) !== 2) return 0; return 6; }
    return f.k === 'orchard' ? 7 : 3; }
  return 0;
}
// ---- v0.15 ground helpers -------------------------------------------------------------------------------------------------------
function wheatCol(x, y, F_) {
  const y0 = F_ ? F_.y0 : 0, x0 = F_ ? F_.x0 : 0, k = Math.floor((y - y0) / 7), ry = (y - y0) % 7, off = (k % 2) * 2, m = Math.floor((x - x0 - off) / 4), u = (x - x0 - off) - m * 4;
  const hh = wlH(m, k, 95), lift = hh < .3 ? 1 : 0, r = ry + lift, pop = hh > .985;
  if (F_) { const L = Math.hypot(F_.x1 - F_.x0, F_.y1 - F_.y0), tx = (x - F_.x0) / (F_.x1 - F_.x0), ty = (y - F_.y0) / (F_.y1 - F_.y0);   // the trampled track, corner to corner
    if (Math.abs(tx - ty * .8 - .12) * L < 3 + wlN(x, y, 9, 96) * 2) return wlH(x, y, 97) < .2 ? [0x9a, 0x7e, 0x40] : wlH(x, y, 98) < .5 ? [0xc8, 0xb0, 0x66] : [0xb8, 0x9c, 0x52]; }
  const LIT = [0xf2, 0xda, 0x84], HEAD = [0xdc, 0xbc, 0x5c], BODY = [0xc0, 0x9a, 0x3e], BDK = [0x9c, 0x7a, 0x2e], BASE = [0x6e, 0x52, 0x22], RED = [0xd8, 0x40, 0x2e];
  if (r === 0) return u === 1 ? (pop ? RED : LIT) : BDK; if (r === 1) return u <= 1 ? (pop ? RED : LIT) : u === 2 ? HEAD : BDK;
  if (r === 2) return u === 3 ? BODY : pop && u === 1 ? RED : HEAD; if (r === 3) return u === 3 ? BDK : BODY; if (r === 4) return u === 3 || u === 0 ? BDK : BODY;
  if (r === 5) return BDK; return BASE;
}
function cityFlag15(x, y) {
  const row = Math.floor(y / 6), r = y % 6, off = hvH(row, 31) % 7; let a = -off, w = 0, k = 0;
  while (true) { w = 10 + hvH(row, k, 32) % 6; if (a + w > x % 2048) break; a += w; k++; if (k > 400) break; }
  const u = (x % 2048) - a, h = hvH(row, k, 33) % 10, jog = (hvH(row, k, 34) % 3) === 0 ? 1 : 0;
  if (r === 5 || u === 0 || (u === 1 && jog && r < 3)) return LANE_SS[1];
  let c = h < 3 ? LANE_SS[2] : h < 8 ? LANE_SS[3] : LANE_SS[2];
  if ((r === 0 || u === 1) && h % 2 === 0) c = LANE_SS[4];
  if (r === 4 && h % 3 === 0) c = LANE_SS[2];
  if (wlN(x, y, 26, 99) > .72) c = [c[0] * .86 | 0, c[1] * .86 | 0, c[2] * .86 | 0];   // worn, darker patches
  return c;
}
// worn earth: only near a road or a gate, a dithered edge, pebbles, and a puddle in the hollows (never a lone stain in the grass)
function wlWorn(x, y, segs, bare) {
  let dr = 99; for (const s of segs) { if (s.k === 'creek') continue; const d = segD(x, y, s.ax, s.ay, s.bx, s.by) - s.hw; if (d < dr) dr = d; }
  if (dr > 22) return null; const k = (bare - .86) / .035 - dr / 30;
  if (k < 1 && wlH(x, y, 100) > k) return null;
  if (bare > .955 && dr < 14) return (y % 3 === 0 && wlH(x, y, 101) < .5) ? [0xb4, 0xcc, 0xd0] : [0x6a, 0x8a, 0x96];
  if (wlH(x, y, 102) < .04) return [0x9a, 0x8c, 0x74]; if (wlH(x, y - 1, 102) < .04) return [0x5a, 0x48, 0x30];
  return WL_DIRT[wlN(x, y, 6, 103) > .55 ? 0 : 1];
}
// ---- one ground chunk (day colours; the grade makes the others) ----------------------------------------------------------------
function wlChunkDay15(ci, cj) {
  const S_ = WL.CH, x0 = ci * S_, y0 = cj * S_, P = 10, CW = S_ + 2 * P, CHh = S_ + 2 * P;
  const segs = segsNear(x0 - 14, y0 - 14, x0 + S_ + 14, y0 + S_ + 14, 8);
  const cls = new Uint8Array(CW * CHh);
  for (let j = 0; j < CHh; j++) for (let i = 0; i < CW; i++) cls[j * CW + i] = wlClass(x0 + i - P, y0 + j - P, segs);
  const C = (i, j) => cls[(j + P) * CW + i + P];
  const id = new ImageData(S_, S_), d = id.data;
  for (let j = 0; j < S_; j++) for (let i = 0; i < S_; i++) {
    const x = x0 + i, y = y0 + j, c = C(i, j), o = (j * S_ + i) * 4; let col = null;
    const t = wlBiome(x, y), wild = t > 3.2;
    if (c === 5) { d[o + 3] = 0; continue; }
    if (c === 8) { col = laneCol(x, y); d[o] = col[0]; d[o + 1] = col[1]; d[o + 2] = col[2]; d[o + 3] = 255; continue; }
    if (c === 0 || c === 7) {
      // v0.13 ground: three tones in soft, broad patches (no speckle), lighter sun patches and darker hollows, tufts drawn
      // in little clusters, bare earth and (on the heath) heather in drifts; the bank under a road keeps its shade lip
      const tq = wlClamp(Math.round((t + (wlN(x, y, 160, 11) - .5) * .35) * 8), 0, 32), pal = WL_PALQ[tq];
      const p = wlN(x, y, 90, 3) * .55 + wlN(x, y, 34, 4) * .3 + wlN(x, y, 17, 23) * .15;
      const hdd = holeDist(x, y), sh = hdd > 70 && wlForest(x, y, t) > -.02;   // v0.14: no forest shade hard against a window
      col = sh ? (p > .62 ? pal[1] : pal[3]) : p < .4 ? pal[1] : p > .66 ? pal[2] : pal[0];
      if (!sh) { const bare = wlN(x, y, 46, 24); const wv = t < 2.6 && bare > .86 ? wlWorn(x, y, segs, bare) : null; if (wv) col = wv;
        else if (t > 1.9 && t < 2.8 && x > 5600 && wlN(x, y, 38, 25) > .74) col = wlN(x, y, 9, 26) > .5 ? WL_HEATH[0] : WL_HEATH[1]; }
      const tc = wlTuft(x, y); if (tc && !sh) col = tc === 1 ? pal[2] : pal[3];
      const up = C(i, j - 1);
      if (up === 1 || up === 3 || up === 6 || up === 9 || up === 10) col = pal[3];
      if (up === 2) col = pal[3];
      if (C(i, j - 2) === 6 && up === 6) col = pal[3]; else if (up === 6 || C(i, j - 2) === 6) col = [Math.max(0, pal[3][0] - 10), Math.max(0, pal[3][1] - 12), Math.max(0, pal[3][2] - 6)];   // the wheat's shadow on the verge
      if (c === 0 && (C(i, j - 1) === 4 || C(i, j - 2) === 4)) col = pal[3];
      if (c === 7 && ((x >> 2) + (y >> 2)) % 9 === 0 && wlH(x >> 2, y >> 2, 3) < .3) col = pal[2];
      if (!sh && t < 3) { const fl = wlFlower(x, y); if (fl) col = fl; }
      col = holeTint(col, pal[0], x, y);   // v0.14: no seam at the windows
    } else if (c === 1) {
      const PP = wild ? WL_PATHW : WL_PATH, p = wlN(x, y, 7, 12);
      col = p < .3 ? PP[1] : p > .78 ? PP[3] : PP[0]; if (wlN(x, y, 19, 13) < .22) col = PP[2];
      if (C(i, j - 1) !== 1 && C(i, j - 1) !== 4) col = wild ? WL_LIPW : WL_LIP;                         // the lip under the grass bank
      else if (C(i, j - 2) !== 1 && C(i, j - 2) !== 4) col = PP[2];
      else if (C(i, j + 1) === 0) col = PP[3];
      if (wlH(x, y, 14) < .004) col = [0x8a, 0x7a, 0x6a];
      if (!wild) { let bd = 99, bs = null; for (const s of segs) { if (s.k !== 'road' && s.k !== 'track') continue; const dd = segD(x, y, s.ax, s.ay, s.bx, s.by); if (dd < bd) { bd = dd; bs = s; } }   // v0.15: two wheel ruts
        if (bs && Math.abs(bd - bs.hw * .45) < .75 && wlN(x, y, 13, 92) > .32 && C(i, j - 1) === 1) col = PP[2]; }
    } else if (c === 2) {
      const a1 = C(i, j - 1) !== 2, a2 = C(i, j - 2) !== 2, a3 = C(i, j - 3) !== 2, a4 = C(i, j - 4) !== 2;
      const W_ = WL_WATER;
      const b1 = C(i, j + 1) !== 2, b2 = C(i, j + 2) !== 2, b3 = C(i, j + 3) !== 2, b4 = C(i, j + 4) !== 2;
      const nearPl = C(i, j - 1) === 4 || C(i, j - 2) === 4 || C(i, j - 3) === 4, shPl = C(i - 1, j) === 4 || C(i - 2, j) === 4 || C(i - 3, j) === 4 || C(i, j - 4) === 4 || C(i, j - 5) === 4 || C(i, j - 6) === 4;
      const st = wlH(x >> 2, (y + (x >> 2)) >> 1, 93) < .45;                                   // stones in the near bank
      col = a1 ? WL_BANKN[0] : a2 ? WL_BANKN[1] : a3 ? WL_WSH : a4 ? (wlH(x >> 1, y, 15) < .55 ? WL_FOAM : W_[0]) : W_[0];
      if (nearPl) col = C(i, j - 1) === 4 ? WL_PLANK[1] : C(i, j - 2) === 4 ? [0x4a, 0x2c, 0x18] : [0x2a, 0x1a, 0x0e];   // the deck's front stringer
      else if (!a1 && !a2 && b1) col = st ? WL_STONEB[2] : WL_BANKS[2];
      else if (!a1 && !a2 && b2) col = st ? WL_STONEB[1] : WL_BANKS[1];
      else if (!a1 && !a2 && b3) col = st ? WL_STONEB[0] : WL_BANKS[0];
      else if (!a1 && !a2 && b4) col = W_[3];
      else if (shPl && !a1) col = WL_WSH;
      if (!a1 && !a2 && !a3 && !a4 && !b1 && !b2 && !b3 && !b4 && !nearPl && !shPl) {
        const side = C(i - 1, j) !== 2 || C(i + 1, j) !== 2 || C(i, j + 1) !== 2;
        if (side) col = C(i - 1, j) !== 2 && C(i - 1, j) !== 4 ? WL_BANKN[1] : wlH(x, y >> 1, 16) < .6 ? WL_FOAM : W_[0];
        else { const deep = C(i, j - 9) === 2 && C(i, j + 6) === 2 && C(i - 8, j) === 2 && C(i + 8, j) === 2; col = deep ? W_[1] : W_[0];
          if ((y % 9 === 0) && wlN(x, y, 11, 17) > .68) col = W_[2]; if (wild && deep) col = W_[3]; }
      }
    } else if (c === 3) {                                                                            // v0.14: furrows (the plants are sprites now)
      const F_ = WL_FIELDS.find(q => x >= q.x0 && x < q.x1 && y >= q.y0 && y < q.y1), r = F_ ? (y - F_.y0) % 9 : y % 9;
      col = r === 0 ? [0x9a, 0x72, 0x48] : r === 1 ? WL_SOIL[2] : r < 4 ? WL_SOIL[0] : r < 6 ? [0x4a, 0x32, 0x1c] : wlH(x, y, 29) < .05 ? WL_SOIL[3] : WL_SOIL[1];
      if (r === 1 && wlH(x >> 1, y, 29) < .4) col = [0x9a, 0x72, 0x48];
      if (C(i, j - 1) !== 3) col = [0x9a, 0x72, 0x48]; if (C(i, j + 1) !== 3 || C(i, j + 2) !== 3) col = [0x3a, 0x26, 0x16]; else if (C(i, j + 3) !== 3) col = [0x5a, 0x3c, 0x22];
    } else if (c === 6) {                                                                            // v0.14: rows of wheat recede in 3/4: under each row a dark line, then a soil furrow lit at its far lip
      const F_ = WL_FIELDS.find(q => x >= q.x0 && x < q.x1 && y >= q.y0 && y < q.y1); col = wheatCol(x, y, F_);
      if (C(i, j + 1) !== 6) col = [0x5a, 0x40, 0x1c]; else if (C(i, j + 2) !== 6 || C(i, j + 3) !== 6 || C(i, j + 4) !== 6) col = ((x + (y >> 1)) % 3 === 0) ? [0x8a, 0x6a, 0x2a] : ((x % 3) === 1 ? [0xc0, 0x9a, 0x3e] : [0xa8, 0x86, 0x34]);
    } else if (c === 9 || c === 10) {
      const ox = x % 1792, oy = y;
      if (c === 10) { col = cityFlag(x, y); const pv = q => q === 9 || q === 10;
        if (!pv(C(i, j + 1))) col = LANE_CB[0]; else if (!pv(C(i, j + 2))) col = LANE_CB[1]; else if (!pv(C(i, j + 3))) col = LANE_CB[4];   // the kerb's south face, its lit top
        else if (!pv(C(i - 1, j)) || !pv(C(i + 1, j)) || !pv(C(i, j - 1))) col = LANE_CB[3];
        else if ((!pv(C(i - 3, j)) || !pv(C(i + 3, j)) || !pv(C(i, j - 3))) && col === LANE_SS[1] && wlH(x, y, 94) < .6) col = [0x5e, 0x8a, 0x3e]; }   // grass in the outer joints
      else { const q = laneCobble(ox, oy); col = q[0] === 'c' ? LANE_CB[+q[1]] : LANE_SS[+q[1]]; }
      if (C(i, j - 1) !== c && C(i, j - 1) !== 9 && C(i, j - 1) !== 10) col = LANE_DK;
    } else if (c === 4) {
      const horiz = true, r = horiz ? y % 4 : x % 4; col = r === 3 ? WL_PLANK[3] : r === 0 ? WL_PLANK[2] : (x * 13 + (y >> 2) * 7) % 23 === 0 ? WL_PLANK[1] : WL_PLANK[0];
      if (C(i, j + 1) !== 4) col = WL_PLANK[3];
      if (C(i - 1, j) === 2 || C(i - 1, j) === 0) col = WL_PLANK[3]; else if (C(i - 2, j) === 2) col = WL_PLANK[2];   // v0.15: the stringers
      if (C(i + 1, j) === 2 || C(i + 1, j) === 0) col = WL_PLANK[3]; else if (C(i + 2, j) === 2) col = WL_PLANK[1];
    }
    d[o] = col[0]; d[o + 1] = col[1]; d[o + 2] = col[2]; d[o + 3] = 255;
  }
  return id;
}
// ---- the grade: a 16^3 look-up per mode (fitted offline), trilinear, cached per colour ------------------------------------------
const WL_LUT = A.wlut || {};
const WL_GCACHE = {gold: new Map(), dusk: new Map(), night: new Map(), night0: new Map()};
function wlGradeCol(r, g_, b, m, raw) {
  const L = WL_LUT[m]; if (!L) return [r, g_, b];
  const key = (r << 16) | (g_ << 8) | b, M = WL_GCACHE[raw && m === 'night' ? 'night0' : m]; const hit = M.get(key); if (hit) return hit;
  const f = v => { const u = v / 16 - .5; const i = Math.max(0, Math.min(14, Math.floor(u))); return [i, Math.max(0, Math.min(1, u - i))]; };
  const [ri, rt] = f(r), [gi, gt] = f(g_), [bi, bt] = f(b), out = [0, 0, 0];
  for (let dr = 0; dr < 2; dr++) for (let dg = 0; dg < 2; dg++) for (let db = 0; db < 2; db++) {
    const w = (dr ? rt : 1 - rt) * (dg ? gt : 1 - gt) * (db ? bt : 1 - bt); if (!w) continue;
    const k = (((ri + dr) * 16 + gi + dg) * 16 + bi + db) * 3; out[0] += L[k] * w; out[1] += L[k + 1] * w; out[2] += L[k + 2] * w; }
  if (m === 'night' && !raw) {   // v0.15: the night is not one flat navy: a soft moonlit lift on the light ground (paths, water, stone), and a trace of each colour's own hue
    const Ld = .3 * r + .59 * g_ + .11 * b, u = wlClamp((Ld - 100) / 95, 0, 1), lift = .04 + .3 * u * u * (3 - 2 * u), mo = [176, 186, 208], dc = [r - Ld, g_ - Ld, b - Ld], Lo = .3 * out[0] + .59 * out[1] + .11 * out[2];
    for (let i = 0; i < 3; i++) { const o_ = Lo + (out[i] - Lo) * .84; out[i] = wlClamp(o_ * 1.08 + (mo[i] - o_) * lift + dc[i] * .05, 0, 255); } }
  const res = [Math.round(out[0]), Math.round(out[1]), Math.round(out[2])]; M.set(key, res); return res;
}
function wlGrade(id, m, raw) {
  if (m === 'day') return id;
  const o = new ImageData(id.width, id.height), s = id.data, d = o.data;
  for (let i = 0; i < s.length; i += 4) { if (!s[i + 3]) continue; const c = wlGradeCol(s[i], s[i + 1], s[i + 2], m, raw); d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = s[i + 3]; }
  return o;
}
const toCanvas = id => { const c = document.createElement('canvas'); c.width = id.width; c.height = id.height; c.getContext('2d').putImageData(id, 0, 0); return c; };
const WL_CDAY = new Map(), WL_CC = new Map();   // chunk day ImageData; graded canvases (LRU)
// v0.15: the night lift fades out as the ground nears a window (the ranch, the haven, the stones keep their own night), so the edge still meets
function wlGradeNearHole(id, ci, cj) {
  const o = new ImageData(id.width, id.height), s = id.data, d = o.data;
  for (let y = 0; y < id.height; y++) for (let x = 0; x < id.width; x++) { const i = (y * id.width + x) * 4; if (!s[i + 3]) continue;
    const hd = holeDist(ci * 256 + x, cj * 256 + y), w = hd >= 220 ? 0 : hd <= 30 ? 1 : 1 - (hd - 30) / 190;
    const c = wlGradeCol(s[i], s[i + 1], s[i + 2], 'night'), c0 = w > 0 ? wlGradeCol(s[i], s[i + 1], s[i + 2], 'night', true) : c;
    d[i] = Math.round(c[0] + (c0[0] - c[0]) * w); d[i + 1] = Math.round(c[1] + (c0[1] - c[1]) * w); d[i + 2] = Math.round(c[2] + (c0[2] - c[2]) * w); d[i + 3] = s[i + 3]; }
  return o;
}
function wlChunk(ci, cj, m) {
  const k = ci + ',' + cj + ',' + m; let c = WL_CC.get(k);
  if (c) { WL_CC.delete(k); WL_CC.set(k, c); return c; }
  if (!HOLE_OK) { holeEdgeBuild(); HOLE_OK = Object.keys(HOLE_EDGE).length >= 3; if (!HOLE_OK) for (const q in HOLE_EDGE) delete HOLE_EDGE[q]; }
  let day = WL_CDAY.get(ci + ',' + cj); if (!day) { day = wlChunkDay(ci, cj); WL_CDAY.set(ci + ',' + cj, day); if (WL_CDAY.size > 140) WL_CDAY.delete(WL_CDAY.keys().next().value); }
  c = toCanvas(m === 'night' && holeDist(ci * 256 + 128, cj * 256 + 128) < 400 ? wlGradeNearHole(day, ci, cj) : wlGrade(day, m)); WL_CC.set(k, c); if (WL_CC.size > 72) WL_CC.delete(WL_CC.keys().next().value);
  return c;
}
// ---- sprites: the python library + a few drawn here (fences, offerings, pickups, critters) ----------------------------------------
// tiny pixel grids: '.' clear, letters from the palette
const WL_PIX = {
  rail: {p: {o: '3e2818', a: '6e4a2e', b: '9a6e44', c: '563a22'}, g: ['ooo.........', 'oba.........', 'obaoooooooooo', 'obabbbbbbbbbbo', 'obaaaaaaaaaaao', 'oba.ooooooooo', 'oba..........', 'obaoooooooooo', 'obabbbbbbbbbbo', 'obaaaaaaaaaaao', 'oba.ooooooooo', 'oba..........', 'oca..........', 'ooo..........'], a: [1, 13]},
  railpost: {p: {o: '3e2818', a: '6e4a2e', b: '9a6e44', c: '563a22'}, g: ['ooo', 'oba', 'oba', 'oba', 'oba', 'oba', 'oba', 'oba', 'oba', 'oba', 'oba', 'oba', 'oca', 'ooo'], a: [1, 13]},
  old: {p: {o: '2a2626', a: '5a524e', b: '7e7470', w: '8a8e96', x: '5a5e66'}, g: ['oo...........', 'ob...........', 'ob.w.........', 'obw.ww.......', 'oba...ww.....', 'oba.....ww...', 'oba.......ww.', 'ob.x........w', 'ob.xx........', 'oba..xx......', 'oba....xx....', 'oba......xxx.', 'oba.........x', 'ooo..........'], a: [1, 13]},
  railv: {p: {o: '3e2818', a: '6e4a2e', b: '9a6e44', c: 'c8a06a', s: '2a1c12'}, g: ['..b.', '.ab.', '.ab.', '.ab.', '.ab.', '.ab.', '.ab.', '.ab.', '.ab.', '.ab.', '.ab.', 'ooo.', 'occo', 'obas', 'obas', 'obas', 'obas', 'obas', 'obas', 'obas', 'obas', 'obas', 'obas', 'oaas', 'ooo.'], a: [1, 24]},
  oldv: {p: {o: '2a2626', a: '5a524e', b: '7e7470', w: '8a8e96', x: '5a5e66'}, g: ['.w..', '.w..', '..w.', '..w.', '.w..', '.x..', '.x..', '..x.', '..x.', 'oo..', 'ob..', 'ob..', 'oba.', 'oba.', 'oba.', 'oba.', 'ob..', 'ob..', 'oba.', 'oba.', 'oba.', 'oba.', 'ooo.'], a: [1, 22]},
  oldpost: {p: {o: '2a2626', a: '5a524e', b: '7e7470'}, g: ['oo.', 'ob.', 'ob.', 'oba', 'oba', 'oba', 'oba', 'ob.', 'ob.', 'oba', 'oba', 'oba', 'oba', 'ooo'], a: [1, 13]},
  ribbons: {p: {r: 'd84a3a', w: 'f4ecdc', y: 'f2c848', b: '6a8ad0', o: '3a2418'}, g: ['oooooooo', '.r.w..y.', '.r.w..y.', '.r..w.y.', 'r...w..y', 'r...w..y', '....w...', '.....w..'], a: [4, 7]},
  offering: {p: {o: '3a2418', c: 'c8742e', d: '8a4a1e', f: 'f2a6b8', y: 'f2c848', w: 'f6f2e2', g: '58994a'}, g: ['..f.y.w..', '.fgfygwg.', 'occccccco', '.oddddddo.', '..ooooo..'], a: [4, 4]},
  bowl: {p: {o: '2a1a14', c: '8a8676', d: '5a5650', y: 'f2c848', l: 'fff0a0'}, g: ['..yly..', 'occccco', '.oddddo', '..ooo..'], a: [3, 3]},
  hen: {p: {o: '2a1a14', w: 'f6f2e2', s: 'c8c0a8', r: 'd84a3a', y: 'f2c848'}, g: ['..r....', '.owo...', 'yoww...', '.owwwwo', '.owswwo', '..owwo.', '...y.y.'], a: [3, 6]},
  coin: {p: {o: '5a3c10', y: 'f2c848', l: 'fff0a0', d: 'c8902a'}, g: ['.ooo.', 'oyldo', 'oyydo', 'oyddo', '.ooo.'], a: [2, 4]},
  purse: {p: {o: '2a1a14', b: '8a5c34', l: 'ab7644', y: 'f2c848'}, g: ['..yy..', '.oyyo.', 'oblllo', 'obbbbo', 'obbbbo', '.oooo.'], a: [3, 5]},
  shroom: {p: {o: '2a1a14', r: 'c87a3a', l: 'e8a860', w: 'f4ecdc'}, g: ['.ooo.', 'orlro', 'ooooo', '..w..', '.ow..'], a: [2, 4]},
  berry: {p: {o: '1a2a14', g: '3b7c3a', b: '4a2a6a', l: '8a6ac0'}, g: ['.gg..', 'gbbg.', 'blbbg', '.bbl.', '..b..'], a: [2, 4]},
  bloom: {p: {o: '2a3a1a', g: '58994a', p: 'c6a2ea', w: 'f6eefc'}, g: ['.p.p.', 'pwpwp', '.pgp.', '..g..', '..g..'], a: [2, 4]},
  feather: {p: {w: 'f4ecdc', s: 'a8a0b8', o: '4a4258'}, g: ['....w', '...ws', '..ws.', '.ws..', 'os...'], a: [1, 4]},
  trinket: {p: {o: '2a1a14', y: 'f2c848', l: 'fff0a0'}, g: ['.l.', 'lyl', '.o.'], a: [1, 2]},
  sheep: {p: {o: '3a3030', w: 'f4ecdc', s: 'd8ccb8', k: '2a2226', e: 'f4ecdc'}, g: ['....oooooo...', '..oowwwwwwoo.', '.owwwwwwwwwwo', 'okkowwwwwwwso', 'okekwwwwwwwso', '.okowswwwwso.', '..oossssssoo.', '...oko..oko..', '...ooo..ooo..'], a: [6, 8]},
  sheep2: {p: {o: '3a3030', w: 'f4ecdc', s: 'd8ccb8', k: '2a2226', e: 'f4ecdc'}, g: ['.............', '....oooooo...', '..oowwwwwwoo.', '.owwwwwwwwwwo', 'owwwwwwwwwwso', 'okkowwwwwwso.', 'okekssssssoo.', '.okoo.ko.ko..', '..oo..oo.oo..'], a: [6, 8]},
  gatepost: {p: {o: '3e2818', a: '6e4a2e', b: '9a6e44', c: 'c8a06a'}, g: ['oooo', 'occa', 'obba', 'obba', 'obba', 'obba', 'obba', 'obba', 'obba', 'obba', 'obba', 'obba', 'obba', 'obba', 'obba', 'oooo'], a: [2, 15]},
  bpost: {p: {o: '3a2616', a: '6c4026', b: '8e5c34'}, g: ['ooo', 'oba', 'oba', 'oba', 'oba', 'ooo'], a: [1, 5]},
  locked: {p: {o: '3e2818', a: '6e4a2e', b: '9a6e44', m: '8a8e96', l: 'c8ccd8', k: '5a5e66'}, g: ['oo......................oo', 'obooooooooooooooooooooooba', 'obbbbbbbbbbbbbbbbbbbbbbbba', 'obaaaaaaaaaaaaaaaaaaaaaaba', 'ob.o.....o.....o.....o..ba', 'obooooooooooooooooooooooba', 'obbbbbbbbbbbmlbbbbbbbbbbba', 'obaaaaaaaaaamkaaaaaaaaaaba', 'ob.o.....o..ll...o.....oba', 'obooooooooooooooooooooooba', 'obbbbbbbbbbbbbbbbbbbbbbbba', 'obaaaaaaaaaaaaaaaaaaaaaaba', 'ob......................ba', 'oo......................oo'], a: [13, 13]},
};
// ---- v0.13 wall painter: curtain wall runs, towers with slate caps, a gatehouse arch with its portcullis up, a postern,
// banners, apples for the orchard trees. Painted once into the atlas (day colours; the grade does the rest).
const STONE = {o: '#2a2622', m: '#4e4a42', d: '#6a6458', b: '#827c6e', l: '#9c9686', h: '#b8b2a0', moss: '#56743a', mossd: '#3e5a2c', slate: ['#2c3448', '#3c4660', '#526080', '#7080a0'], wood: ['#3e2818', '#6e4a2e', '#9a6e44']};
function wlPaintExtra(x_, X0, Y0) {
  const P = (x, y, c) => { x_.fillStyle = c; x_.fillRect(X0 + x, Y0 + y, 1, 1); };
  const R = (x, y, w, h, c) => { x_.fillStyle = c; x_.fillRect(X0 + x, Y0 + y, w, h); };
  const out = {}; let cx = 0;
  const face = (ox, oy, w, h, seed) => {                       // stone courses: 8 x 5 blocks, staggered, mortar, the odd moss and a lit top edge per block
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const row = (y / 5) | 0, r = y % 5, off = row % 2 ? 4 : 0, u = (x + off) % 8, k = wlH(((x + off) / 8) | 0, row, seed);
      let c = k < .3 ? STONE.d : k < .8 ? STONE.b : STONE.l; if (r === 4 || u === 7) c = STONE.m; else if (r === 0) c = k < .3 ? STONE.b : STONE.h;
      if (y > h - 6 && wlH(x, y, seed + 1) < .35) c = wlH(x, y, seed + 2) < .5 ? STONE.moss : STONE.mossd;
      P(ox + x, oy + y, c); } };
  const top = (ox, oy, w, h) => { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) P(ox + x, oy + y, (x + y * 3) % 7 === 0 ? STONE.b : y === 0 ? STONE.h : STONE.l); };
  const merlons = (ox, oy, w) => { for (let x = 0; x < w; x++) { const m = (x % 8) < 5; if (!m) continue; for (let y = 0; y < 5; y++) P(ox + x, oy + y, y === 0 ? STONE.h : (x % 8) === 4 ? STONE.d : STONE.l); P(ox + x, oy + 5, STONE.m); } };
  const reg = (name, w, h, ax, ay, extra) => { out[name] = {r: [X0 + cx, Y0, w, h], a: [ax, ay], b: [], s: null, g: false, pix: true, ...(extra || {})}; cx += w + 2; };
  // wallh: 32 wide, merlons, walkway, a 24 px face, a dark foot
  { const o = cx;                                                                                   // v0.15 wallh in 3/4: a low back parapet, a flagged wall-walk (lit),
    R(o, 0, 32, 1, STONE.h); R(o, 1, 32, 1, STONE.d);                                                // the front merlons standing on its front edge, then the face
    for (let y = 2; y < 10; y++) for (let x = 0; x < 32; x++) { const row = (y - 2) >> 2, u = (x + row * 5) % 9; P(o + x, y, (y - 2) % 4 === 3 || u === 8 ? STONE.b : wlH((x + row * 5) / 9 | 0, row, 64) < .3 ? STONE.l : STONE.h); }
    for (let x = 0; x < 32; x++) { const m = (x % 8) < 5; if (m) { P(o + x, 6, STONE.h); for (let y = 7; y < 12; y++) P(o + x, y, (x % 8) === 4 ? STONE.d : y === 7 ? STONE.l : STONE.b); } else { P(o + x, 10, STONE.m); P(o + x, 11, STONE.b); } }
    face(o, 12, 32, 24, 3); R(o, 12, 32, 1, STONE.m); R(o, 36, 32, 1, STONE.o); reg('wallh', 32, 37, 16, 36); }
  // wallv: a run seen from above (a walkway between two rows of merlons), 20 wide, 16 tall; wallvend: the same with a face below
  { const o = cx;                                                                                  // v0.14: wallv in 3/4
    top(o + 4, 0, 12, 16);                                                                            // the walkway
    for (const px of [0, 16]) for (let y = 0; y < 16; y++) { const m = (y % 8) < 5, u = y % 8;        // parapets: merlon blocks (lit top, front face) and crenels
      for (let x = 0; x < 4; x++) { let c; if (m) c = u < 3 ? (x === 0 ? STONE.h : STONE.l) : (x === 3 ? STONE.m : STONE.d); else c = u === 5 ? STONE.m : x < 2 ? STONE.b : STONE.l; P(o + px + x, y, c); } }
    for (let y = 0; y < 16; y++) { P(o, y, STONE.o); P(o + 4, y, STONE.m); P(o + 15, y, STONE.m); }
    for (let y = 0; y < 16; y++) for (let x = 0; x < 8; x++) { const row = (y / 5) | 0, r = y % 5, u = (x + (row % 2) * 3) % 6, k = wlH(row, ((x + (row % 2) * 3) / 6) | 0, 61);   // the east face (in shade): stone courses
      P(o + 20 + x, y, x === 7 ? STONE.o : x === 0 ? STONE.o : r === 4 || u === 5 ? '#3a3632' : k < .4 ? STONE.m : STONE.d); }
    for (let y = 0; y < 16; y++) if (wlH(y, 3, 62) < .3) P(o + 21 + (wlH(y, 4, 63) * 5 | 0), y, STONE.mossd);
    x_.fillStyle = 'rgba(20,14,40,.34)'; x_.fillRect(X0 + o + 28, Y0, 5, 16); x_.fillStyle = 'rgba(20,14,40,.16)'; x_.fillRect(X0 + o + 33, Y0, 3, 16);
    reg('wallv', 36, 16, 10, 15); }
  { const o = cx; R(o, 0, 20, 12, STONE.l); top(o + 4, 0, 12, 12); for (let y = 0; y < 12; y++) { P(o, y, STONE.o); P(o + 19, y, STONE.o); P(o + 1, y, STONE.h); P(o + 18, y, STONE.d); } face(o, 12, 20, 24, 5); R(o, 12, 20, 1, STONE.m); R(o, 36, 20, 1, STONE.o); reg('wallvend', 20, 37, 10, 36); }
  // tower: 40 wide, a slate cone, battlements, a slit window, a lit left edge
  { const o = cx, w = 40;
    for (let y = 0; y < 26; y++) { const half = Math.round((y + 1) / 26 * 22); for (let x = 20 - half; x < 20 + half; x++) { const u = x - (20 - half), sl = STONE.slate; P(o + x, y, u < 2 ? sl[3] : (y % 4 === 3) ? sl[0] : u > half * 1.4 ? sl[1] : sl[2]); } }
    P(o + 20, 0, '#d8b048'); P(o + 20, -1 < 0 ? 0 : 0, '#d8b048');
    merlons(o, 26, w); top(o, 32, w, 4); face(o, 36, w, 40, 9); R(o, 36, w, 1, STONE.m);
    for (let y = 46; y < 58; y++) { P(o + 19, y, STONE.o); P(o + 20, y, '#14100e'); } for (let y = 52; y < 62; y++) { P(o + 9, y, '#14100e'); P(o + 30, y, '#14100e'); }
    for (let y = 36; y < 76; y++) { P(o, y, STONE.o); P(o + 1, y, STONE.h); P(o + w - 1, y, STONE.o); P(o + w - 2, y, STONE.d); } R(o, 76, w, 1, STONE.o);
    for (let x = 0; x < 8; x++) { const lift = (x + 1) >> 1;                                       // v0.15: the east side face (in shade), stepping up and back
      for (let y = 30 - lift; y < 77 - lift; y++) { const row = (y / 5) | 0, c = y === 30 - lift ? STONE.b : y < 36 - lift ? STONE.m : (y % 5 === 4 || (x + row) % 6 === 5) ? '#3a3632' : wlH(x >> 2, row, 65) < .5 ? STONE.m : STONE.d; P(o + w + x, y, c); }
      P(o + w + x, 77 - lift, STONE.o); P(o + w + x, 29 - lift, STONE.o); }
    for (let y = 26; y < 77; y++) P(o + w + 8, y - 4, STONE.o);
    reg('tower', w + 9, 77, 20, 76, {tw: true}); }
  // gatearch: 72 wide: a face with a round-topped opening 48 wide x 38 high (see-through), the portcullis teeth drawn up, keystone
  { const o = cx, w = 72, h = 54; merlons(o, 0, w); top(o, 6, w, 5); face(o, 11, w, h - 11, 11); R(o, h - 1, w, 1, STONE.o);
    for (let y = 16; y < h; y++) for (let x = 12; x < 60; x++) { const ry = y - 16, rx = x - 36; const inA = ry > 10 || (rx * rx) / (24 * 24) + ((ry - 10) * (ry - 10)) / (10 * 10) < 1; if (inA) { x_.clearRect(X0 + o + x, Y0 + y, 1, 1); } }
    for (let x = 12; x < 60; x++) for (let y = 13; y < 18; y++) { const ry = y - 16, rx = x - 36; if (Math.abs((rx * rx) / (25 * 25) + ((ry - 10) ** 2) / 121 - 1) < .12) P(o + x, y, STONE.h); }
    for (let x = 14; x < 58; x += 4) { const ry0 = 10 - Math.sqrt(Math.max(0, 1 - ((x - 36) ** 2) / 576)) * 10; for (let y = 16 + Math.ceil(ry0); y < 16 + Math.ceil(ry0) + 4; y++) P(o + x, y, '#3a3632'); P(o + x, 16 + Math.ceil(ry0) + 4, '#5a5650'); }
    R(o + 34, 12, 4, 4, STONE.h); R(o + 34, 15, 4, 1, STONE.d);
    for (let y = 16; y < h; y++) for (let x = 12; x < 60; x++) { const ry = y - 16, rx = x - 36, inA = ry > 10 || (rx * rx) / 576 + ((ry - 10) ** 2) / 100 < 1; if (!inA) continue;   // v0.15: the passage
      const vault = ry < 22, side = x < 17 || x > 54;
      if (side && ry < 34) P(o + x, y, x < 17 ? (x === 12 ? STONE.o : x < 15 ? STONE.wood[1] : STONE.wood[0]) : (x === 59 ? STONE.o : x > 56 ? STONE.wood[0] : STONE.wood[1]));   // the door leaves, swung back
      else if (vault) P(o + x, y, (ry % 5 === 0) ? '#2e2824' : ry < 8 ? '#141010' : '#1e1a18'); }
    for (let x = 17; x < 55; x++) P(o + x, 16 + 22, '#5a5248');
    reg('gatearch', w, h, 36, h - 1, {arch: [12, 60]}); }
  // postern: a smaller arch 40 wide, a 24 px opening
  { const o = cx, w = 40, h = 40; merlons(o, 0, w); top(o, 6, w, 4); face(o, 10, w, h - 10, 13); R(o, h - 1, w, 1, STONE.o);
    for (let y = 16; y < h; y++) for (let x = 8; x < 32; x++) { const ry = y - 16, rx = x - 20; if (ry > 8 || rx * rx / 144 + ((ry - 8) ** 2) / 64 < 1) { x_.clearRect(X0 + o + x, Y0 + y, 1, 1); if (ry < 14) P(o + x, y, ry % 4 === 0 ? '#2e2824' : '#1a1614'); } }
    reg('postern', w, h, 20, h - 1, {arch: [8, 32]}); }
  // a banner on a pole (red with a gold stripe) and a torch bracket
  { const o = cx; R(o + 1, 0, 1, 26, STONE.wood[0]); R(o + 2, 2, 7, 16, '#a83a30'); R(o + 2, 2, 7, 1, '#d85a48'); R(o + 5, 2, 1, 16, '#e8b440'); for (let x = 2; x < 9; x++) if (Math.abs(x - 5) > 1) P(o + x, 18, '#a83a30'); R(o + 8, 3, 1, 14, '#7a2420'); reg('banner', 10, 26, 1, 36); }
  { const o = cx; R(o + 2, 4, 2, 8, STONE.wood[1]); R(o + 1, 3, 4, 2, STONE.wood[0]); P(o + 2, 0, '#ffe070'); P(o + 3, 1, '#ffb040'); P(o + 2, 1, '#ffd060'); P(o + 2, 2, '#e8702c'); P(o + 3, 2, '#ffb040'); reg('torch', 6, 12, 3, 28); }
  // v0.14: a wheat clump (front-on stalks, heads lit from the left, dark at the root) x3, and garden plants: cabbage, carrot tops, beans
  for (let v = 0; v < 3; v++) { const o = cx, w = 14, h = 14;
    for (let i = 0; i < 6; i++) { const sx = 1 + i * 2 + (wlH(i, v, 71) < .5 ? 0 : 1), top_ = 2 + (wlH(i, v, 72) * 4 | 0), lean = wlH(i, v, 73) < .3 ? -1 : wlH(i, v, 73) > .8 ? 1 : 0;
      for (let y = top_ + 3; y < h; y++) P(o + sx + (y < top_ + 6 ? lean : 0), y, y > h - 4 ? '#8a6e2a' : y > h - 7 ? '#b08e3a' : '#c8a84a');
      const hx = sx + lean; P(o + hx, top_, '#f2dc8a'); P(o + hx, top_ + 1, '#dcc068'); P(o + hx + 1, top_ + 1, '#b08e3a'); P(o + hx, top_ + 2, '#dcc068'); P(o + hx + 1, top_ + 2, '#9a7a30'); P(o + hx - 1, top_ + 1, '#f2dc8a'); }
    for (let x = 0; x < w; x++) P(o + x, h - 1, '#5a4420');
    reg('wheat' + v, w, h, 7, h - 1); }
  { const o = cx, L = ['......', '.lLLl..', 'lLMLMl.', 'LMWMMLd', 'lMMMMdd', '.dMMdd.', '..ooo..'];
    const pal = {l: '#9ccc56', L: '#86c650', M: '#58994a', W: '#d4ec9a', d: '#3b7c3a', o: '#2a4a20'};
    L.forEach((r, j) => [...r].forEach((ch, i) => { if (pal[ch]) P(o + i, j, pal[ch]); })); reg('cabbage', 7, 7, 3, 6); }
  { const o = cx, L = ['.l.l..', 'lLlLl.', '.LdLd.', 'l.Ld..', '..Ld..', '.oOo..'];
    const pal = {l: '#8cc462', L: '#58994a', d: '#2e6a26', O: '#e07a2a', o: '#a2561e'};
    L.forEach((r, j) => [...r].forEach((ch, i) => { if (pal[ch]) P(o + i, j, pal[ch]); })); reg('carrot', 6, 6, 3, 5); }
  // apples: a scatter of red fruit for the orchard trees' canopies
  { const o = cx; const pts = [[3, 4], [9, 2], [15, 6], [6, 10], [12, 12], [18, 11], [2, 14], [10, 7]]; for (const [x, y] of pts) { R(o + x, y, 2, 2, '#c83a2e'); P(o + x, y, '#f06a50'); P(o + x + 1, y + 1, '#8a2420'); } reg('apples', 21, 16, 10, 40); }
  return out;
}

const WL_IDX = {};
let WATL = {}, WGLOW = null, WL_READY = false;
function wlBuildAtlas(base, glowImg) {
  const idx = A.wspr.idx; const extraH = 180 + V15_ATLAS_H + V16_ATLAS_H + 8, Wd = Math.max(base.width, 600), Hd = base.height + extraH;
  const c = document.createElement('canvas'); c.width = Wd; c.height = Hd; const x_ = c.getContext('2d'); x_.drawImage(base, 0, 0);
  Object.assign(WL_IDX, idx);
  let px = 0; const py = base.height + 1;
  for (const [nm, S_] of Object.entries(WL_PIX)) { const w = Math.max(...S_.g.map(r => r.length)), h = S_.g.length;
    S_.g.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== '.' && S_.p[ch]) { x_.fillStyle = '#' + S_.p[ch]; x_.fillRect(px + i, py + j, 1, 1); } }));
    WL_IDX[nm] = {r: [px, py, w, h], a: S_.a, b: [], s: null, g: false, pix: true}; px += w + 1; }
  Object.assign(WL_IDX, wlPaintExtra(x_, 0, base.height + 42));
  Object.assign(WL_IDX, v15Paint(x_, 0, base.height + 172, Wd));
  Object.assign(WL_IDX, v16Paint(x_, 0, base.height + 172 + V15_ATLAS_H + 4, Wd)); v16Alias();   // v0.16: 3/4 fences, gates, pickets; old flat props aliased
  v15Recolour(x_); v16Recolour(x_);   // v0.15: the woods by day are natural greens (the plum and teal oaks become olive and bottle green)   // v0.15 (v15.js): 3/4 rocks, the mound, the roadside things
  const day = x_.getImageData(0, 0, Wd, Hd);
  for (const m of STATES) WATL[m] = toCanvas(wlGrade(day, m, true));   // v0.15: the things that stand keep the locked night; only the ground takes the moon lift
  const gc = document.createElement('canvas'); gc.width = Wd; gc.height = Hd; gc.getContext('2d').drawImage(glowImg, 0, 0); WGLOW = gc;
  WL_READY = true;
}
// ---- objects: placed, hedged, grown -----------------------------------------------------------------------------------------
const WL_OBJ = [], WL_BUCK = new Map(), WL_KO = new Uint8Array((WL.w >> 3) * (WL.h >> 3));
const KOW = WL.w >> 3, WL_PG = new Uint8Array((WL.w >> 3) * (WL.h >> 3));
const pgAt = (x, y) => x < 0 || y < 0 || x >= WL.w || y >= WL.h ? 0 : WL_PG[(y >> 3) * KOW + (x >> 3)];
const koSet = (x, y, r) => { for (let j = Math.max(0, (y - r) >> 3); j <= Math.min((WL.h >> 3) - 1, (y + r) >> 3); j++) for (let i = Math.max(0, (x - r) >> 3); i <= Math.min(KOW - 1, (x + r) >> 3); i++) WL_KO[j * KOW + i] = 1; };
const koAt = (x, y) => x < 0 || y < 0 || x >= WL.w || y >= WL.h ? 1 : WL_KO[(y >> 3) * KOW + (x >> 3)];
function wlAdd(s, x, y, o = {}) { const I = WL_IDX[s]; if (!I) return null; const ob = {s, x: Math.round(x), y: Math.round(y), f: !!o.f, I, k: o.k, tag: o.tag}; WL_OBJ.push(ob); return ob; }
const CGW = WL.w >> 2, CGH = WL.h >> 2, WL_CG = new Uint8Array(CGW * CGH);
const cgSet = (x, y, v = 1) => { const i = x >> 2, j = y >> 2; if (i >= 0 && j >= 0 && i < CGW && j < CGH) WL_CG[j * CGW + i] = v; };
function cgPoly(poly, ox, oy, flip) {
  const pts = poly.map(([x, y]) => [ox + (flip ? -x : x), oy + y]);
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const [x, y] of pts) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  for (let y = (y0 >> 2) << 2; y <= y1; y += 4) for (let x = (x0 >> 2) << 2; x <= x1; x += 4) if (inPoly(x + 2, y + 2, pts)) cgSet(x, y);
}
function cgEll(cx, cy, rx, ry) { for (let y = cy - ry; y <= cy + ry; y += 4) for (let x = cx - rx; x <= cx + rx; x += 4) if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1) cgSet(x, y); }
function wlTreeKind(t, x, y) {
  const h = wlH(x, y, 41), v = Math.floor(wlH(x, y, 42) * 5);
  if (t < .8) return h < .15 ? 'oak_lime_' + v : 'oak_farm_' + v;
  if (t < 1.6) return h < .12 ? 'pine_spruce_' + (v % 3) : h < .55 ? 'oak_hedge_' + v : 'oak_farm_' + v;
  if (t < 2.5) return h < .2 ? 'pine_scrubpine_' + (v % 3) : h < .55 ? 'oak_scrub_' + v : h < .8 ? 'oak_gold_' + v : 'oak_hedge_' + v;
  if (t < 3.4) return h < .3 ? 'pine_spruce_' + (v % 3) : h < .7 ? 'oak_wood_' + v : 'oak_deep_' + v;
  return h < .35 ? 'pine_wildpine_' + (v % 3) : h < .8 ? 'oak_wild_' + v : h < .92 ? 'oak_deep_' + v : h < .97 ? 'oak_plum_' + v : 'snag_' + (v % 3);
}
const bset = t => t < 1 ? 'farm' : t < 2 ? 'farm' : t < 2.6 ? 'scrub' : t < 3.4 ? 'wood' : 'wild';
const gset = t => t < .9 ? 'farm' : t < 1.7 ? 'hedge' : t < 2.6 ? 'scrub' : t < 3.4 ? 'wood' : 'wild';
function wlGen() {
  // keep-outs: roads, water, holes, fields, landmarks
  for (const s of WL_SEGS) { const L = Math.hypot(s.bx - s.ax, s.by - s.ay), n = Math.ceil(L / 6); for (let i = 0; i <= n; i++) koSet(Math.round(s.ax + (s.bx - s.ax) * i / n), Math.round(s.ay + (s.by - s.ay) * i / n), Math.round(s.hw + (s.k === 'creek' ? 6 : 12))); }
  for (const s of WL_SEGS) { if (s.k === 'creek') continue; const L = Math.hypot(s.bx - s.ax, s.by - s.ay), n = Math.ceil(L / 4);
    for (let i = 0; i <= n; i++) { const x = s.ax + (s.bx - s.ax) * i / n, y = s.ay + (s.by - s.ay) * i / n, r = s.hw + 2;
      for (let dy = -r; dy <= r; dy += 4) for (let dx = -r; dx <= r; dx += 4) if (dx * dx + dy * dy <= r * r) { const X = x + dx | 0, Y = y + dy | 0; if (X >= 0 && Y >= 0 && X < WL.w && Y < WL.h) WL_PG[(Y >> 3) * KOW + (X >> 3)] = 1; } } }
  for (const p of WL_PONDS) for (let a = 0; a < 6.3; a += .05) for (let k = 0; k <= 1; k += .25) koSet(Math.round(p.x + Math.cos(a) * p.rx * k), Math.round(p.y + Math.sin(a) * p.ry * k), Math.round(14 + 6 * k));
  for (const k in WL_HOLES) { const H_ = WL_HOLES[k]; for (let y = H_.y; y < H_.y + H_.h; y += 8) for (let x = H_.x; x < H_.x + H_.w; x += 8) koSet(x, y, 0); }
  for (let y = 320; y < 540; y += 8) for (let x = LANE.x0; x < LANE.x1 + 16; x += 8) koSet(x, y, 0);
  for (const f of WL_FIELDS) for (let y = f.y0 - 8; y < f.y1 + 8; y += 8) for (let x = f.x0 - 8; x < f.x1 + 8; x += 8) koSet(x, y, 0);
  for (const [s, x, y, f] of WL_PLACES) { const o = wlAdd(s, x, y, {f}); if (o) { const r = o.I.r; koSet(x, y - (r[3] >> 2), Math.max(14, (r[2] >> 1) + 6)); } }
  if (typeof V15_CLEAR !== 'undefined') for (const [x, y, r] of V15_CLEAR) koSet(x, y, r);   // v0.15: little clearings round the stops in the wood
  v16Fences();   // v0.16: every fence run in 3/4 (v16.js)
  // hedgerows
  for (const [[ax, ay], [bx, by]] of WL_HEDGES) { const L = Math.hypot(bx - ax, by - ay), n = Math.round(L / 13);
    for (let k = 0; k <= n; k++) { const x = Math.round(ax + (bx - ax) * k / n + (wlH(k, ax, 3) - .5) * 4), y = Math.round(ay + (by - ay) * k / n + (wlH(k, ay, 4) - .5) * 3);
      if (koAt(x, y)) continue; const t = wlBiome(x, y);
      if (k % 6 === 3 && wlH(x, y, 5) < .7) wlAdd(wlTreeKind(Math.min(t, 1.4), x, y), x, y + 2, {f: wlH(x, y, 6) < .5, tag: 'tree'});
      else wlAdd('bush_' + bset(t) + '_' + (k % 4), x, y, {f: wlH(x, y, 7) < .5, tag: 'bush'}); } }
  // v0.13: the walls (posts every 32 px, collisions along the run, gates left open), towers, arches, banners and torches
  for (const Wl of WALLS) {
    const open_ = v => (Wl.gates || []).some(([a, b]) => v > a - 1 && v < b + 1);
    if (Wl.k === 'h') { for (let x = Wl.x0 + 16; x <= Wl.x1 - 8; x += 32) if (!(Wl.gates || []).some(([a, b]) => x + 16 > a && x - 16 < b)) wlAdd('wallh', x, Wl.y, {tag: 'wall'});
      for (let x = Wl.x0; x <= Wl.x1; x += 2) { if (open_(x)) continue; for (let y = Wl.y - 12; y <= Wl.y; y += 2) cgSet(x, y); if (x % 8 === 0) koSet(x, Wl.y - 10, 16); } }
    else { for (let y = Wl.y0 + 16; y < Wl.y1; y += 16) wlAdd('wallv', Wl.x, y, {tag: 'wall'});
      for (let y = Wl.y0; y <= Wl.y1; y += 2) { for (let x = Wl.x - 12; x <= Wl.x + 18; x += 2) cgSet(x, y); if (y % 8 === 0) koSet(Wl.x, y, 16); } } }
  for (const [x, y] of TOWERS) { wlAdd('tower', x, y + 4, {tag: 'wall'}); for (let yy = y - 14; yy <= y + 4; yy += 2) for (let xx = x - 20; xx <= x + 20; xx += 2) cgSet(xx, yy); koSet(x, y - 10, 30); }
  for (const [x, y, k] of ARCHES) { wlAdd(k, x, y, {tag: 'arch'}); if (k === 'gatearch') { wlAdd('banner', x - 46, y + 1); wlAdd('banner', x + 38, y + 1); wlAdd('torch', x - 30, y + 1); wlAdd('torch', x + 28, y + 1); } }
  for (const [x, y] of WL_POPLARS) if (!koAt(x, y)) { const h = wlH(x, y, 107); wlAdd(h < .12 ? 'oak_hedge_' + (x % 5) : h < .2 ? 'pine_scrubpine_' + (x % 3) : 'pine_spruce_' + (Math.floor(wlH(x, y, 108) * 3)), x, y, {tag: 'tree', f: wlH(x, y, 109) < .5}); }
  // v0.14: the crops stand up: wheat in rows of front-on clumps, the kitchen gardens in rows of cabbages and carrot tops
  for (const f of WL_FIELDS) { if (f.k === 'wheat') { for (let x = f.x0 + 3; x < f.x1 - 3; x += 5) if (wlH(x, f.y1, 85) > .1) wlAdd('wheat' + ((x * 7) % 3), x + Math.round((wlH(x, f.y1, 81) - .5) * 3), f.y1 - 1, {f: wlH(x, f.y1, 82) < .5, tag: 'crop'}); }
    else if (f.k === 'veg') { for (let y = f.y0 + 4, r = 0; y < f.y1 - 4; y += 9, r++) { if (wlH(r, f.x0, 110) < .12) continue; for (let x = f.x0 + 5 + (r % 2) * 4; x < f.x1 - 4; x += 8) if (wlH(x, y, 83) > .08) wlAdd(r % 3 === 1 ? 'carrot' : 'cabbage', x, y, {f: wlH(x, y, 84) < .5, tag: 'crop'}); } } }
  WL_FIELDS.forEach((f, fi) => { if (f.k !== 'orchard' || fi === 4) return; for (let y = f.y0 + 30, r = 0; y < f.y1; y += 34, r++) for (let x = f.x0 + 16 + (r % 2) * 18; x < f.x1 - 8; x += Math.round(38 * (.75 + wlH(x, y, 111) * .5))) {
    if (wlH(x, y, 112) < .07) continue; const jy = y + Math.round((wlH(x, y, 113) - .5) * 8), h = wlH(x, y, 114);   // v0.15: spacing jittered, mixed trees, the odd gap
    const o = wlAdd(h < .1 ? 'oak_farm_' + (x % 5) : 'oak_lime_' + Math.floor(wlH(x, y, 115) * 5), x, jy, {f: wlH(x, y, 116) < .5, tag: 'tree'}); if (o && h >= .1 && h < .8) { const ap = wlAdd('apples', x + (o.f ? 1 : -1), jy); if (ap) ap.y += .2; } } });
  // woods: staggered rows; the denser the country the closer the trunks
  for (let y = 0, row = 0; y < WL.h + 30; row++) {
    const t0 = wlBiome(WL.w / 2, y), sy = 15;
    for (let x = (row % 2) * 13 - 14; x < WL.w + 16; x += 26) {
      const jx = Math.round(x + (wlH(x, y, 31) - .5) * 16), jy = Math.round(y + (wlH(x, y, 32) - .5) * 9);
      if (jx < 0 || jy < 0 || jx >= WL.w || jy >= WL.h) { if (jx > -14 && jy > -10 && jx < WL.w + 14 && jy < WL.h + 30) { const o = wlAdd(wlTreeKind(wlBiome(wlClamp(jx, 0, WL.w - 1), wlClamp(jy, 0, WL.h - 1)), jx, jy), jx, jy, {f: wlH(jx, jy, 33) < .5, tag: 'tree'}); } continue; }
      const t = wlBiome(jx, jy), f = wlForest(jx, jy, t);
      if (f < 0) { if (f > -.07 && wlH(jx, jy, 34) < .22 && !koAt(jx, jy)) wlAdd('bush_' + bset(t) + '_' + Math.floor(wlH(jx, jy, 35) * 4), jx, jy, {f: wlH(jx, jy, 36) < .5, tag: 'bush'});
        else if (f > -.16 && f < -.07 && wlH(jx, jy, 37) < .06 && !koAt(jx, jy)) { const k_ = wlTreeKind(t, jx, jy); wlAdd(k_, jx, jy, {f: wlH(jx, jy, 38) < .5, tag: 'tree'});   // a lone tree out in the open: v0.13, in a clump of two or three
          for (const [dx, dy] of [[-14, 7], [12, 9]]) if (wlH(jx + dx, jy, 41) < .7 && !koAt(jx + dx, jy + dy) && !pgAt(jx + dx, jy + dy - 30)) wlAdd(wlTreeKind(t, jx + dx, jy + dy), jx + dx, jy + dy, {f: wlH(jx + dx, jy, 42) < .5, tag: 'tree'});
          if (wlH(jx, jy, 43) < .6 && !koAt(jx + 4, jy + 12)) wlAdd('bush_' + bset(t) + '_' + Math.floor(wlH(jx, jy, 44) * 4), jx + 4, jy + 12, {tag: 'bush'}); }
        continue; }
      if (koAt(jx, jy) || koAt(jx, jy - 20) || koAt(jx - 10, jy - 8) || koAt(jx + 10, jy - 8)) continue;
      if (pgAt(jx, jy - 34) || pgAt(jx, jy - 52) || pgAt(jx - 16, jy - 40) || pgAt(jx + 16, jy - 40) || pgAt(jx - 12, jy - 20) || pgAt(jx + 12, jy - 20)) continue;
      const sparse = t >= 1.6 && t < 2.6 ? .35 : 0; if (wlH(jx, jy, 39) < sparse) continue;
      if (f < .16 && wlN(jx, jy, 84, 88) < .3) { if (wlH(jx, jy, 45) < .4 && !koAt(jx, jy)) wlAdd('bush_' + bset(t) + '_' + Math.floor(wlH(jx, jy, 46) * 4), jx, jy, {tag: 'bush'}); continue; }   // v0.13: glades and ragged edges
      wlAdd(wlTreeKind(t, jx, jy), jx, jy, {f: wlH(jx, jy, 40) < .5, tag: 'tree', forest: true});
      if (wlForest(jx, jy + 18, wlBiome(jx, jy + 18)) < 0 && !koAt(jx, jy + 9)) { const u = wlH(jx, jy, 123);   // v0.15: the wood's front edge
        if (u < .45) wlAdd('fern15_' + Math.floor(wlH(jx, jy, 124) * 3), jx + Math.round((wlH(jx, jy, 125) - .5) * 14), jy + 7, {f: wlH(jx, jy, 126) < .5, tag: 'under'});
        else if (u < .55) wlAdd(t > 2.6 ? 'mush_' + Math.floor(wlH(jx, jy, 127) * 3) : 'fern15_1', jx + 6, jy + 8, {tag: 'under'});
        else if (u < .6 && !koAt(jx - 10, jy + 12)) wlAdd('log_' + Math.floor(wlH(jx, jy, 128) * 3), jx - 12, jy + 11); }
    }
    y += sy;
  }
  // verges: grass clumps, blooms, rocks, the odd stump or log along every road
  for (const s of WL_SEGS) { if (s.k === 'creek') continue; const L = Math.hypot(s.bx - s.ax, s.by - s.ay), nx = -(s.by - s.ay) / L, ny = (s.bx - s.ax) / L, n = Math.round(L / 9);
    for (let k = 0; k < n; k++) for (const sd of [-1, 1]) { const h = wlH(Math.round(s.ax) + k * 7, Math.round(s.ay) + sd * 3, 51);
      const off = s.hw + 5 + wlH(k, s.ax + sd, 52) * 18, x = Math.round(s.ax + (s.bx - s.ax) * k / n + nx * off * sd), y = Math.round(s.ay + (s.by - s.ay) * k / n + ny * off * sd);
      if (inHole(x, y) || wlClass(x, y, segsNear(x - 1, y - 1, x + 1, y + 1, 30)) !== 0) continue; const t = wlBiome(x, y);
      if (h < .3) wlAdd('grass_' + gset(t) + '_' + Math.floor(wlH(x, y, 53) * 4), x, y, {f: wlH(x, y, 54) < .5, tag: 'grass'});
      else if (h < .36) wlAdd('bloom', x, y, {tag: 'flower'});
      else if (h < .385) wlAdd('rock15_' + Math.floor(wlH(x, y, 55) * 6), x, y, {f: wlH(x, y, 56) < .5});
      else if (h < .395 && s.k !== 'road') wlAdd(t > 2.5 ? 'mush_' + Math.floor(wlH(x, y, 57) * 3) : 'stump_' + Math.floor(wlH(x, y, 58) * 3), x, y);
      else if (h < .43 && !koAt(x, y + 6)) wlAdd('bush_' + bset(t) + '_' + Math.floor(wlH(x, y, 59) * 4), x, y + 4, {f: wlH(x, y, 60) < .5, tag: 'bush'}); } }
  // creek banks: reeds; open ground: clumps and blooms
  for (let i = 0; i < WL_CREEK.length - 1; i++) { const [ax, ay] = WL_CREEK[i], [bx, by] = WL_CREEK[i + 1], L = Math.hypot(bx - ax, by - ay), n = Math.round(L / 14);
    for (let k = 0; k < n; k++) for (const sd of [-1, 1]) { const x = Math.round(ax + (bx - ax) * k / n), y = Math.round(ay + (by - ay) * k / n + sd * (WL_CREEK_HW + 4 + (sd > 0 ? 5 : 0)));
      if (wlH(x, y, 61) < .2 && wlClass(x, y, segsNear(x - 1, y - 1, x + 1, y + 1, 40)) === 0 && !inHole(x, y)) for (const [dx, dy] of [[0, 0], [-5, 2], [5, 1], [2, 4]]) if (wlH(x + dx, y, 62) < .8) wlAdd('reeds_' + Math.floor(wlH(x + dx, y + dy, 62) * 3), x + dx, y + dy, {f: dx < 0}); } }
  for (const p of WL_PONDS) for (let a = 0; a < 6.28; a += .16) { const x = Math.round(p.x + Math.cos(a) * (p.rx + 6)), y = Math.round(p.y + Math.sin(a) * (p.ry + 6)) + 4; if (wlH(x, y, 63) < .28 && wlClass(x, y, segsNear(x - 1, y - 1, x + 1, y + 1, 30)) === 0) for (const [dx, dy] of [[0, 0], [-4, 2], [4, 1]]) wlAdd('reeds_' + Math.floor(wlH(x + dx, y, 64) * 3), x + dx, y + dy, {f: dx < 0}); }
  for (let y = 24; y < WL.h - 16; y += 22) for (let x = 20; x < WL.w - 20; x += 22) {
    const jx = x + Math.round((wlH(x, y, 71) - .5) * 16), jy = y + Math.round((wlH(x, y, 72) - .5) * 12), h = wlH(jx, jy, 73);
    if (h > .3 || inHole(jx, jy)) continue; const t = wlBiome(jx, jy); if (wlForest(jx, jy, t) > -.03) continue;
    if (koAt(jx, jy) && h > .05) continue; if (wlClass(jx, jy, segsNear(jx - 1, jy - 1, jx + 1, jy + 1, 30)) !== 0) continue;
    if (h < .17) wlAdd('grass_' + gset(t) + '_' + Math.floor(wlH(jx, jy, 74) * 4), jx, jy, {f: h < .08, tag: 'grass'});
    else if (h < .22 && t < 3) wlAdd('bloom', jx, jy, {tag: 'flower'});
    else if (h < .235) wlAdd('rock15_' + Math.floor(wlH(jx, jy, 75) * 6), jx, jy, {f: wlH(jx, jy, 79) < .5});
    else if (h < .25 && t > 2.6) wlAdd('mush_' + Math.floor(wlH(jx, jy, 76) * 3), jx, jy);
    else if (h < .262) wlAdd(t > 2.4 ? 'log_' + Math.floor(wlH(jx, jy, 77) * 3) : 'boulder15_' + Math.floor(wlH(jx, jy, 78) * 4), jx, jy, {f: wlH(jx, jy, 80) < .5});
  }
  // the orchard: rows of apple-ish trees (the lime oaks, small)
  for (let y = 1760; y < 1890; y += 34) for (let x = 2720; x < 2950; x += Math.round(40 * (.75 + wlH(x, y, 117) * .5))) { if (wlH(x, y, 118) < .07) continue; const xx = x + ((y / 34) % 2) * 20;
    const o = wlAdd('oak_lime_' + Math.floor(wlH(x, y, 119) * 5), xx, y + Math.round((wlH(x, y, 120) - .5) * 8), {f: wlH(x, y, 121) < .5, tag: 'tree'}); if (o && wlH(x, y, 122) < .7) { const ap = wlAdd('apples', xx + (o.f ? 1 : -1), o.y); if (ap) ap.y += .2; } }
  // ribbons in the trees by the stones' trail; offerings at a stump; bowls at the mound
  wlAdd('ribbons', 4584, 2507); wlAdd('ribbons', 4773, 3082); wlAdd('ribbons', 5184, 2698); wlAdd('offering', 4990, 3028); wlAdd('bowl', 4978, 3037);
  wlAdd('offering', 4280, 1030); wlAdd('bowl', 4322, 1030); wlAdd('bowl', 4334, 1034); wlAdd('offering', 4262, 2994);
  wlAdd('locked', 3400, 4078);
  // the old bridge rails over the creek on the main road
  for (let k = 0; k < 5; k++) { wlAdd('bpost', 2608 + k * 0, 3478 + k * 11); wlAdd('bpost', 2636, 3478 + k * 11); }
  // collisions: the rim, water, holes (their gates left open), solid props, the woods' trunks
  for (let i = 0; i < CGW; i++) { WL_CG[i] = 1; WL_CG[(CGH - 1) * CGW + i] = 1; } for (let j = 0; j < CGH; j++) { WL_CG[j * CGW] = 1; WL_CG[j * CGW + CGW - 1] = 1; }
  for (let j = 0; j < CGH; j++) for (let i = 0; i < CGW; i++) { const x = i * 4 + 2, y = j * 4 + 2;
    if (inHole(x, y)) { WL_CG[j * CGW + i] = 1; continue; }
    const ss = WL_SEGS_NEAR_CELL(x, y); if (!ss) continue; if (wlWet(x, y, ss)) WL_CG[j * CGW + i] = 1; }
  for (const o of WL_OBJ) {
    if (o.I.b && o.I.b.length && !/^grass|^bloom|^reeds/.test(o.s)) for (const p of o.I.b) cgPoly(p, o.x, o.y, o.f);
    if (o.tag === 'tree') { if (o.s.startsWith('pine')) cgEll(o.x, o.y - 2, 7, 4); else cgEll(o.x, o.y - 2, 10, 5); }
    else if (o.tag === 'bush') cgEll(o.x, o.y - 2, 8, 3);
    else if (/^rock|^stump|^log|^boulder|^cairn/.test(o.s) && !(o.I.b && o.I.b.length)) cgEll(o.x, o.y - 2, Math.max(4, o.I.r[2] / 2 - 2 | 0), 3);
  }
  for (const k in WL_HOLES) for (const gt of WL_GATES.filter(q => q.hole === k)) for (let y = gt.y0 - 6; y <= gt.y1 + 2; y += 2) for (let x = gt.x0; x <= gt.x1; x += 2) cgSet(x, y, 0);
  for (const gt of WL_GATES.filter(q => q.pocket)) for (let y = gt.y0; y <= gt.y1; y += 2) for (let x = gt.x0; x <= gt.x1; x += 2) cgSet(x, y, 0);
  for (const Wl of WALLS) if (Wl.k === 'h') for (const [a, b] of Wl.gates || []) for (let y = Wl.y - 16; y <= Wl.y + 4; y += 2) for (let x = a; x <= b; x += 2) cgSet(x, y, 0);
  // the deep woods are solid (you walk round them, on the paths and through the clearings)
  for (let y = 4; y < WL.h; y += 8) for (let x = 4; x < WL.w; x += 8) { if (koAt(x, y) || pgAt(x, y) || inHole(x, y)) continue; const t = wlBiome(x, y);
    if (wlForest(x, y, t) > .07) { cgSet(x - 4, y - 4); cgSet(x, y - 4); cgSet(x - 4, y); cgSet(x, y); } }
  // buckets by chunk (foot point)
  for (const o of WL_OBJ) { const k = (o.x >> 8) + ',' + (o.y >> 8); let b = WL_BUCK.get(k); if (!b) WL_BUCK.set(k, b = []); b.push(o); }
}
const WL_SNC = new Map();
const WL_CSEGS = WL_SEGS.filter(s => s.k === 'creek');
function wlWet(x, y, ss) { if (wlClass(x, y, ss) === 2) return true; return false; }
function WL_SEGS_NEAR_CELL(x, y) { const k = (x >> 6) + ',' + (y >> 6); let s = WL_SNC.get(k); if (s === undefined) { const x0 = (x >> 6) * 64, y0 = (y >> 6) * 64; const wet = WL_CSEGS.some(q => Math.max(q.ax, q.bx) + 30 > x0 && Math.min(q.ax, q.bx) - 30 < x0 + 64 && Math.max(q.ay, q.by) + 30 > y0 && Math.min(q.ay, q.by) - 30 < y0 + 64);
      s = segsNear(x0 - 4, y0 - 4, x0 + 68, y0 + 68, 30); s = wet || WL_PONDS.some(p => Math.abs(p.x - x) < p.rx + 80 && Math.abs(p.y - y) < p.ry + 80) ? s : null; WL_SNC.set(k, s); } return s; }
// ---- exits (the holes' gates and the edge of the map) --------------------------------------------------------------------------
const WR = WL_HOLES.ranch, WHv = WL_HOLES.haven, WC = WL_HOLES.circle;
const WL_GATES = [
  {hole: 'ranch', x0: WR.x + 418, x1: WR.x + 478, y0: WR.y, y1: WR.y + 12, to: 'out', at: [448, 26], dir: 0, side: 's'},
  {hole: 'ranch', x0: WR.x, x1: WR.x + 10, y0: WR.y + 250, y1: WR.y + 296, to: 'out', at: [16, 282], dir: 3, side: 'e', sideIn: true},
  {hole: 'haven', x0: WHv.x + 298, x1: WHv.x + 342, y0: WHv.y + WHv.h - 12, y1: WHv.y + WHv.h, to: 'haven', at: [320, 574], dir: 1, side: 'n'},
  {hole: 'haven', x0: WHv.x + WHv.w - 8, x1: WHv.x + WHv.w, y0: WHv.y + 316, y1: WHv.y + 358, to: 'haven', at: [626, 336], dir: 2, side: 'w', sideIn: true},
  {hole: 'circle', x0: WC.x + 264, x1: WC.x + 296, y0: WC.y + WC.h - 12, y1: WC.y + WC.h, to: 'circle', at: [280, 366], dir: 1, side: 'n'},
  {pocket: true, x0: 4288, x1: 4312, y0: 996, y1: 1012, to: 'hear', at: null, dir: 1, side: 'n'},
  {pocket: true, x0: 9114, x1: 9150, y0: 682, y1: 700, to: 'sacral', at: null, dir: 1, side: 'n'},
];
// ---- live world bits: pickups, critters, the region name --------------------------------------------------------------------------
function wlRegion(x, y) {
  const near = (px, py, r) => Math.hypot(x - px, y - py) < r;
  if (near(WR.x + 240, WR.y + 150, 420)) return 'Grandma\'s paddocks';
  if (near(1100, 4720, 360)) return 'The neighbour\'s farm';
  if (near(442, 3400, 260)) return 'The old creek bridge';
  if (near(980, 2440, 260)) return 'The lookout';
  if (near(1310, 2200, 220)) return 'The empty cabin';
  if (near(1500, 1490, 260)) return 'The swimming hole';
  if (near(3000, 1720, 380)) return 'The orchard';
  if (x >= LANE.x0 - 4 && x < LANE.x1 + 40 && y > 330 && y < 560) return 'Lantern Lane, the haven';
  if (inHavenW(x, y)) return 'The haven\'s outer ward';
  if (near(2422, 830, 160)) return 'The haven gate';
  if (inCity(x, y)) return y > 1800 ? 'Kindlewick, the Gate Ward' : y < 960 ? 'Kindlewick, the Old Square lane' : y < 1240 && x < 9440 ? 'Kindlewick, Lantern Square' : x > 9440 && y < 1450 ? 'Kindlewick, Neon Row' : x < 9180 ? 'Kindlewick, Orchard End' : 'Kindlewick, the east lane';
  if (near(9200, 2120, 300)) return 'Before the gates of Kindlewick';
  if (x > 7500 && x < 8600 && Math.abs(y - 1300) < 600) return 'The orchard country';
  if (x > 7220 && x <= 7500 && Math.abs(y - 1140) < 300) return 'The poplar mile';
  if (Math.abs(x - 7040) < 180 && Math.abs(y - 1150) < 300) return 'The ford';
  if (x > 5700 && x < 7000 && Math.abs(y - 1150) < 500) return 'The long heath';
  if (near(WHv.x + 320, WHv.y + 640, 360)) return 'The haven road';
  if (near(J2[0], J2[1], 220)) return 'The crossroads';
  if (near(3760, 3260, 240)) return 'The woodcutter\'s camp';
  if (x > 3300 && y < 1640) return near(4200, 1100, 420) ? 'The rain pond' : 'Behind the old gate';
  if (near(WL_CIRC_C[0], WL_CIRC_C[1], 560)) return 'The old stones';
  if (Math.abs(y - 3420) < 220 && x < 3400) return 'The creek flats';
  const t = wlBiome(x, y);
  return t < 1.3 ? 'The paddocks' : t < 2.6 ? 'Long grass country' : t < 3.5 ? 'The east woods' : 'The old country';
}
// ---- critters out here: sheep in the paddocks, rabbits in the long grass, frogs at the water, bugs in the woods ----------------
const WL_CRIT = [];
function wlCritters() {
  const add = (k, x, y, r) => WL_CRIT.push({k, x, y, hx: x, hy: y, r: r || 60, t: wlH(x, y, 90) * 5, face: wlH(x, y, 91) < .5 ? 1 : -1, tx: x, ty: y, f: 0, jump: 0});
  for (const [x, y] of [[2300, 4220], [2340, 4300], [2520, 4250], [2560, 4380], [2470, 4410], [2280, 4400]]) add('sheep', x, y, 60);
  for (const [x, y] of [[2900, 4200], [2960, 4260], [3180, 4180], [3220, 4290]]) add('sheep', x, y, 70);
  for (const [x, y] of [[960, 4660], [1020, 4790], [1300, 4840]]) add('sheep', x, y, 40);
  for (let i = 0; i < 26; i++) { const x = 600 + wlH(i, 1, 92) * 4600, y = 1200 + wlH(i, 2, 93) * 2900; if (wlClass(x, y, segsNear(x - 1, y - 1, x + 1, y + 1, 30)) === 0 && !inHole(x, y)) add(wlBiome(x, y) > 2.8 ? 'bug' : 'hop', x, y, 50); }
  for (const p of WL_PONDS) for (let k = 0; k < 3; k++) add('frog', p.x - p.rx * .7 + k * p.rx * .6, p.y + p.ry + 10, 24);
}
function wlCritStep(dt) {
  for (const c of WL_CRIT) { if (Math.abs(c.x - hero.x) > 520 || Math.abs(c.y - hero.y) > 360) continue; c.t += dt;
    if (c.k === 'sheep') {
      const d = Math.hypot(hero.x - c.x, hero.y - c.y), dd = dogC.on ? Math.hypot(dogC.x - c.x, dogC.y - c.y) : 999;
      if ((d < 26 || dd < 24) && !c.flee) { const s_ = d < dd ? hero : dogC, a = Math.atan2(c.y - s_.y, c.x - s_.x); c.tx = c.x + Math.cos(a) * 34; c.ty = c.y + Math.sin(a) * 20; c.flee = .9; }
      if (c.flee > 0) c.flee -= dt; else if (Math.random() < dt * .25) { c.tx = c.hx + (Math.random() - .5) * c.r * 2; c.ty = c.hy + (Math.random() - .5) * c.r; }
      const dx = c.tx - c.x, dy = c.ty - c.y, L = Math.hypot(dx, dy);
      if (L > 1) { const sp = Math.min(L, (c.flee > 0 ? 34 : 9) * dt), nx = c.x + dx / L * sp, ny = c.y + dy / L * sp; if (!wlBlock(nx, ny) && Math.hypot(nx - c.hx, ny - c.hy) < c.r * 1.3) { c.x = nx; c.y = ny; } else { c.tx = c.x; c.ty = c.y; } c.face = dx > 0 ? 1 : -1; c.walk = true; } else c.walk = false;
      continue; }
    const d = Math.hypot(hero.x - c.x, hero.y - c.y);
    if (d < 28 || (dogC.on && Math.hypot(dogC.x - c.x, dogC.y - c.y) < 22)) { const a = Math.atan2(c.y - hero.y, c.x - hero.x); c.vx = Math.cos(a) * 60; c.vy = Math.sin(a) * 30; c.jump = .3; }
    if (c.jump > 0) { c.jump -= dt; const nx = c.x + c.vx * dt, ny = c.y + c.vy * dt; if (!wlBlock(nx, ny)) { c.x = nx; c.y = ny; } }
    else if (Math.hypot(c.hx - c.x, c.hy - c.y) > c.r && Math.random() < dt) { c.jump = .3; c.vx = (c.hx - c.x) * .8; c.vy = (c.hy - c.y) * .8; }
    else if (Math.random() < dt * .4) { c.jump = .25; c.vx = (Math.random() - .5) * 60; c.vy = (Math.random() - .5) * 30; } }
}
// ---- collisions --------------------------------------------------------------------------------------------------------------
const OLDGATE = [4180, 1640];
function wlBlock(px, py) {
  if (px < 0 || py < 0 || px >= WL.w || py >= WL.h) return true;
  if (WL_CG[(py >> 2) * CGW + (px >> 2)]) return true;
  if (!story.called && px > OLDGATE[0] - 28 && px < OLDGATE[0] + 28 && py > OLDGATE[1] - 6 && py < OLDGATE[1] + 4) return true;
  if (px > 3394 && px < 3406 && py > 4040 && py < 4094) return true;                     // the locked gate
  if (typeof wlNpcBlock === 'function' && wlNpcBlock(px, py)) return true;
  return false;
}
// ---- the dog leads (the errand to the haven): ahead on the road, waits at gates and forks, barks the way, fetches strays ---------
function polyOf(P) { const s = [0]; for (let i = 1; i < P.length; i++) s.push(s[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return {P, s, L: s[s.length - 1]}; }
function polyProj(R, x, y) { let best = {d: 1e9, s: 0}; for (let i = 0; i < R.P.length - 1; i++) { const [ax, ay] = R.P[i], [bx, by] = R.P[i + 1], dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy;
  let t = L2 ? ((x - ax) * dx + (y - ay) * dy) / L2 : 0; t = wlClamp(t, 0, 1); const d = Math.hypot(ax + dx * t - x, ay + dy * t - y); if (d < best.d) best = {d, s: R.s[i] + Math.sqrt(L2) * t}; } return best; }
function polyPt(R, s) { s = wlClamp(s, 0, R.L); for (let i = 0; i < R.P.length - 1; i++) if (s <= R.s[i + 1]) { const k = (s - R.s[i]) / ((R.s[i + 1] - R.s[i]) || 1); return [R.P[i][0] + (R.P[i + 1][0] - R.P[i][0]) * k, R.P[i][1] + (R.P[i + 1][1] - R.P[i][1]) * k]; } return R.P[R.P.length - 1].slice(); }
const LEAD_W = polyOf(WL_ROADS[0].pts.slice(1));
const LEAD_STOPS = [[2420, 4470, 'gate'], [2306, 4140, 'gate'], [J1[0], J1[1], 'fork'], [2622, 3518, 'bridge'], [J2[0], J2[1], 'fork'], [J3[0], J3[1], 'fork'], [2420, 760, 'end']].map(([x, y, k]) => ({x, y, k, s: polyProj(LEAD_W, x, y).s}));
const LEAD_OUT = polyOf([[260, 210], [290, 174], [352, 158], [366, 120], [348, 86], [448, 30]]);   // round the yard's things (a BFS path, string-pulled)
const lead = {s: 0, st: 'go', t: 0, bk: 0, stop: 0, said: false, bang: 0, scene: null};
const dogLeading = () => dogC.on && story.hasDog && !story.haven1 && !story.dogGone && (scene === 'wild' || scene === 'out') && !cut;
function woof(at) { dogC.bark = .55; lead.bang = 1; lead.bk = 0; sfx.woof && sfx.woof(); }
function dogLead0(dt, hd) {
  if (!dogLeading()) return false;
  const R = scene === 'wild' ? LEAD_W : LEAD_OUT, stops = scene === 'wild' ? LEAD_STOPS : [{s: R.L, k: 'end', x: 448, y: 30}];
  if (lead.scene !== scene) { lead.scene = scene; lead.s = polyProj(R, dogC.x, dogC.y).s; lead.st = 'go'; lead.t = 0; lead.stop = 0; const hs = polyProj(R, hero.x, hero.y).s; while (lead.stop < stops.length - 1 && stops[lead.stop].s < hs + 10) lead.stop++; }
  lead.t += dt; lead.bk += dt; lead.bang = Math.max(0, lead.bang - dt);
  const hp = polyProj(R, hero.x, hero.y), next = stops[Math.min(lead.stop, stops.length - 1)];
  while (lead.stop < stops.length - 1 && hp.s > stops[lead.stop].s + 24) lead.stop++;            // he went on past it himself: fine
  const ds = polyProj(R, dogC.x, dogC.y); lead.s = ds.d < 30 ? ds.s : lead.s;
  if (hp.d > 120 && lead.st !== 'fetch') { lead.st = 'fetch'; lead.t = 0; }
  if (lead.st === 'fetch') {
    if (hp.d < 70) { lead.st = 'go'; lead.s = polyProj(R, dogC.x, dogC.y).s; }
    else { const toR = polyPt(R, hp.s), side = hero.x > toR[0] ? -1 : 1;
      dogC.tx = hero.x + side * 18; dogC.ty = hero.y + 4;
      if (hd < 34) { dogC.face = toR[0] > dogC.x ? 1 : -1; if (lead.bk > 2.2) { woof(); if (!lead.said) { lead.said = true; say('The dog barks, and looks back toward the road.', 3); } } }
      dogC.st = 'lead'; return true; }
  }
  const tgt = Math.min(hp.s + 64, next.s);
  if (lead.st === 'wait') {
    const [sx, sy] = polyPt(R, next.s); dogC.tx = sx + 8; dogC.ty = sy + 6; dogC.face = hero.x > dogC.x ? 1 : -1;
    if (Math.hypot(hero.x - sx, hero.y - sy) < 50) { if (next.k !== 'end') { woof(); dogC.face = polyPt(R, next.s + 40)[0] > dogC.x ? 1 : -1; lead.st = 'go'; lead.stop++; lead.t = 0; } }
    else if (lead.bk > 3.2) woof();
    dogC.st = 'lead'; return true;
  }
  // go: trot along the road a little ahead of him (never more than ~90 px), stopping at the next gate or fork
  if (lead.s > hp.s + 96) { const p = polyPt(R, lead.s); dogC.tx = p[0]; dogC.ty = p[1] + 4; dogC.face = hero.x > dogC.x ? 1 : -1; if (lead.bk > 4) woof(); }
  else { const p = polyPt(R, Math.min(lead.s + 26, tgt)); dogC.tx = p[0] + (next.k === 'end' ? 0 : 3); dogC.ty = p[1] + 4; }
  if (lead.s >= next.s - 6 && Math.hypot(dogC.x - polyPt(R, next.s)[0], dogC.y - polyPt(R, next.s)[1]) < 16) { lead.st = 'wait'; lead.bk = 2.6; }
  dogC.st = 'lead'; return true;
}
// ---- drawing ------------------------------------------------------------------------------------------------------------------
let wsh = null;
const SH_K = {day: [3, 1, .24], gold: [8, 1.4, .3], dusk: [5, 1.25, .22], night: [-3, 1, .2]};
function wlVisible(cx, cy) {
  const out = []; const c0 = (cx - 80) >> 8, c1 = (cx + W + 80) >> 8, r0 = (cy - 8) >> 8, r1 = (cy + H + 150) >> 8;
  for (let j = r0; j <= r1; j++) for (let i = c0; i <= c1; i++) { const b = WL_BUCK.get(i + ',' + j); if (!b) continue;
    for (const o of b) { const [, , w, h] = o.I.r, ax = o.I.a[0], ay = o.I.a[1], x0 = o.f ? o.x - (w - ax) : o.x - ax, y0 = o.y - ay;
      if (x0 > cx + W + 2 || x0 + w < cx - 2 || y0 > cy + H + 2 || y0 + h < cy - 2) continue; out.push(o); } }
  return out;
}
function wlSpr(o, a, b, t, alpha = 1) {
  const [sx, sy, w, h] = o.I.r, [ax, ay] = o.I.a;
  const one = im => { if (o.f) { g.save(); g.translate(o.x, 0); g.scale(-1, 1); g.drawImage(im, sx, sy, w, h, -ax, o.y - ay, w, h); g.restore(); } else g.drawImage(im, sx, sy, w, h, o.x - ax, o.y - ay, w, h); };
  g.globalAlpha = alpha; one(WATL[a]); if (t > 0) { g.globalAlpha = alpha * t; one(WATL[b]); } g.globalAlpha = 1;
}
function wlSprAt(name, x, y, a, b, t, f) { const I = WL_IDX[name]; if (I) wlSpr({I, x, y, f}, a, b, t); }
const WL_LAMPS = [[2780, 490, 30], [2960, 490, 30], [3130, 490, 30], [2807, 390, 20], [2913, 408, 20], [2947, 408, 20], [3032, 408, 22], [1086, 4660, 30], [1150, 4668, 26], [4010, 1040, 30], [2380, 760, 34], [2462, 760, 34], [3700, 3180, 26]];
for (const [k, x, y] of WL_PLACES) if (k === 'lamppost' && (x > 6000 || inHavenW(x, y) || Math.abs(y - 846) < 4)) WL_LAMPS.push([x, y - 30, 30]);
for (const [x, y, k] of ARCHES) if (k === 'gatearch') WL_LAMPS.push([x - 30, y - 30, 26], [x + 28, y - 30, 26]);
WL_LAMPS.push([9220, 930, 40], [9684, 1010, 30], [9546, 1000, 34], [9060, 1450, 26], [9070, 1810, 26], [7400, 1190, 34]);
// strings of coloured bulbs across Lantern Square, Neon Row and the bakery lane; neon on the hall and the record shop
const CITY_STRINGS = [[9010, 980, 9430, 980, 10], [9010, 1060, 9430, 1060, 12], [9040, 1170, 9400, 1170, 9], [9450, 1100, 9970, 1100, 8], [9450, 1440, 9970, 1440, 8], [8670, 1520, 9170, 1520, 6], [2770, 668, 3190, 668, 7]];
const CITY_NEON = [[9546, 986, '255,90,200', 30], [9684, 1010, '120,230,255', 20], [9530, 1350, '255,200,90', 22], [9800, 1006, '255,140,170', 14]];
function wlCityLights(n, cx, cy) {
  for (const [x0, y0, x1, y1, sag] of CITY_STRINGS) { if (Math.max(x0, x1) < cx - 10 || Math.min(x0, x1) > cx + W + 10 || y0 < cy - 30 || y0 > cy + H + 50) continue;
    const N = Math.floor(Math.hypot(x1 - x0, y1 - y0) / 7);
    g.fillStyle = 'rgba(30,24,28,.7)'; for (let i = 0; i <= N * 2; i++) { const k = i / (N * 2); g.fillRect(Math.round(x0 + (x1 - x0) * k), Math.round(y0 - 34 + Math.sin(k * Math.PI) * sag), 1, 1); }
    for (let i = 1; i < N; i++) { const k = i / N, x = Math.round(x0 + (x1 - x0) * k), y = Math.round(y0 - 34 + Math.sin(k * Math.PI) * sag) + 1;
      const c = ['255,214,120', '255,140,170', '160,220,255', '200,255,160'][i % 4], fk = .65 + .35 * Math.sin(anim * 2 + i * 1.3);
      g.fillStyle = `rgba(${c},${(n > .3 ? fk : .55).toFixed(2)})`; g.fillRect(x, y, 1, 2); if (n > .3) glow(x + .5, y + 1, 5, `rgba(${c},A)`, .22 * n * fk); } }
  if (n > .25) for (const [x, y, c, r] of CITY_NEON) { if (Math.abs(x - cx - W / 2) > W || Math.abs(y - cy - H / 2) > H) continue; const bl = Math.sin(anim * 1.3 + x) > -.85 ? 1 : .35; glow(x, y, r, `rgba(${c},A)`, .25 * n * bl); }
}
function drawWorld(a, b, t, n, cx, cy) {
  if (!SEAM_SKIP) { g.fillStyle = '#20301c'; g.fillRect(0, 0, W, H); }
  if (!WL_READY) return;
  // the holes: the ranch, the haven and the stones, seen from outside
  const holeImg = {ranch: img.out[LOOK].bg, haven: img.haven.bg, circle: img.circle.bg};
  for (const k in WL_HOLES) { const H_ = WL_HOLES[k]; if (H_.x > cx + W || H_.x + H_.w < cx || H_.y > cy + H || H_.y + H_.h < cy) continue;
    if (SEAM[k]) continue;   // v0.14: the haven and the stones are drawn live, after the ground (below)
    const I = holeImg[k]; if (!I || !I.day) continue;
    layer(I, a, b, t, im => g.drawImage(im, H_.x - cx, H_.y - cy));
    if (k === 'ranch') seamFeather('ranch', a, b, t, H_.x - cx, H_.y - cy);
    if (k === 'circle' && rune.bgK > 0) layerA(img.circle.bgOpen, a, b, t, rune.bgK, im => g.drawImage(im, H_.x - cx, H_.y - cy)); }
  // the ground
  const S_ = WL.CH;
  for (let j = Math.max(0, cy >> 8); j <= Math.min((WL.h >> 8) - 1, (cy + H - 1) >> 8); j++) for (let i = Math.max(0, cx >> 8); i <= Math.min((WL.w >> 8) - 1, (cx + W - 1) >> 8); i++) {
    g.globalAlpha = 1; g.drawImage(wlChunk(i, j, a), i * S_ - cx, j * S_ - cy);
    if (t > 0) { g.globalAlpha = t; g.drawImage(wlChunk(i, j, b), i * S_ - cx, j * S_ - cy); g.globalAlpha = 1; } }
  for (const k in SEAM) { const H_ = WL_HOLES[k]; if (H_.x - SEAM_PAD > cx + W || H_.x + H_.w + SEAM_PAD < cx || H_.y - SEAM_PAD > cy + H || H_.y + H_.h + SEAM_PAD < cy) continue; seamHole(k, a, b, t, n, cx, cy); }
  const vis = wlVisible(cx, cy);
  // soft shadows, all on one layer so overlaps never stack
  if (!wsh || wsh.width !== W || wsh.height !== H) { wsh = document.createElement('canvas'); wsh.width = W; wsh.height = H; }
  const sg = wsh.getContext('2d'); sg.setTransform(1, 0, 0, 1, 0, 0); sg.clearRect(0, 0, W, H); sg.fillStyle = '#140e28';
  const [sdx, sk, sal] = SH_K[a];
  for (const o of vis) { const s = o.I.s; if (o.I.noSh) continue; if (o.tag === 'grass' || o.tag === 'flower' || o.I.pix && o.tag !== 'fence') continue;
    let ex, ey, rx, ry; if (s && s[0] === 'blob') { ex = o.x + (o.f ? -s[1] : s[1]) + sdx; ey = o.y + s[2] + 1; rx = s[3] * sk; ry = s[4]; }
    else { const w = o.I.r[2]; ex = o.x + sdx * .6; ey = o.y; rx = Math.max(3, w * .42) * (sk * .9); ry = Math.max(2, Math.min(6, w * .12)); }
    sg.beginPath(); sg.ellipse(ex - cx, ey - cy, rx, ry, 0, 0, 7); sg.fill(); }
  g.globalAlpha = sal * (1 - n * .3) + .04; g.drawImage(wsh, 0, 0); g.globalAlpha = 1;
  g.setTransform(1, 0, 0, 1, -cx, -cy); v15Pools(n, cx, cy);
  const items = [heroItem(sheet, a, b, t, wlLights(n))];
  for (const o of vis) { const [, , w, h] = o.I.r; const tall = o.tag === 'tree' || h > 26;
    items.push({x: o.x, y: o.y + (o.tag === 'grass' ? 1 : 0), hw: tall ? Math.max(6, w * .36) : w / 2, hh: h, occ: tall, d: () => wlSpr(o, a, b, t)}); }
  for (const c of WL_CRIT) { if (Math.abs(c.x - cx - W / 2) > W / 2 + 30 || Math.abs(c.y - cy - H / 2) > H / 2 + 30) continue;
    if (c.k === 'sheep') items.push({x: c.x, y: c.y, hw: 6, hh: 10, d: () => wlSprAt(c.walk && Math.floor(c.t * 4) % 2 ? 'sheep2' : 'sheep', c.x, c.y, a, b, t, c.face > 0)});
    else items.push({x: c.x, y: c.y, hw: 4, hh: 8, d: () => drawCrit(c, n)}); }
  wlLiveItems(items, a, b, t, n); if (scene === 'ambush') ambItems(items); else ix13Items(items);
  fireflyItems(items, n, cx, cy);   // v0.14: in the world, by the water and the wood's edge, in the depth sort
  drawSorted(items, [], {}, a, b, t);
  // night: window glass, lamps, fireflies in the woods
  if (n > .2) { g.globalAlpha = Math.min(1, (n - .2) * 1.6);
    for (const o of vis) if (o.I.g) { const [sx, sy, w, h] = o.I.r, [ax, ay] = o.I.a; g.drawImage(WGLOW, sx, sy, w, h, o.x - ax, o.y - ay, w, h); }
    g.globalAlpha = 1;
    for (const [x, y, r] of WL_LAMPS) if (Math.abs(x - cx - W / 2) < W && Math.abs(y - cy - H / 2) < H) glow(x, y, r, 'rgba(255,190,100,A)', .3 * n);
  }
  wlCityLights(n, cx, cy);
  if (lead.bang > 0 && dogC.on) drawBang(Math.round(dogC.x), Math.round(dogC.y) - 30, lead.bang);
  if (!story.d2room1) WL_GLYPH.forEach(([x, y], i) => { if ((i + Math.floor(anim * 4)) % 7 === 0) { g.fillStyle = 'rgba(200,190,255,.75)'; g.fillRect(x, y, 1, 1); } });
  if (!SEAM_SKIP) { drawParts(); drawFx(); placeTalk(cx, cy); }
  for (const f of folkHere()) if (f.bang > 0) drawBang(Math.round(f.x), Math.round(f.y) - 40, f.bang);
  worldMotes(n, cx, cy);   // v0.14: the motes drift in the world, not on the glass
  g.setTransform(1, 0, 0, 1, 0, 0);
}
const WL_GLYPH = [[4280, 972], [4284, 980], [4318, 974], [4322, 984], [4276, 990], [4326, 992]];
function wlLights(n) { return WL_LAMPS.map(([lx, ly, r]) => [lx, ly, n * .6 * Math.max(0, 1 - Math.hypot(hero.x - lx, hero.y - 12 - ly) / (r * 1.1))]).filter(l => l[2] > .02); }

// =====================================================================================================================
// v0.11 · ACT 1, THE FIRST STRETCH. Everything new in this build lives in this block (story.js), spliced into r20.js
// just before the asset loader. It adds:
//   · the outlands: three connected zones (fork, wood, pond) + edge exits joining the ranch, the first haven, the stone
//     circle, the hearing ruin and the second town
//   · the second town (a lantern square, the bar with a musician, the curio shop) and the hearing ruin's first room
//   · the story: flags, beats, gates, scripted moments, the quest line, autosave, the title screen and save / load
//   · the dog as a COMPANION (autonomous: beside, ahead, sniffing; helps in fights on its own; never in the line)
//   · the Ranger as the first PARTY member (JRPG line in the world; ranged AI in fights; "pass the swing" on E)
// Placeholder dialogue: warm, plain, short, Australian spelling, role tags only. Symbolism stays invisible.
// Parents: absent (not in the story for now). The grandfather has passed. The ranch is Grandma's.
// =====================================================================================================================
Object.assign(story, {awake: false, talkedGran: false, hasDog: false, eggs: false, haven1: false, chunk1: false, dogGone: false, granGone: false,
  sawEmpty: false, called: false, ranger: false, d2room1: false, sacral: false, bell: false, peeked: false, parents: 'absent'});
const ZN = [];                                                                            // v0.12: the boxed zones are gone; the outlands are one streamed scene, 'wild' (world.js)
const isZone = s => ZN.includes(s);
const TOWN = A.sacral, HEAR = A.hear;
// ---- scenes and exits -----------------------------------------------------------------------------------------------
// side: which way he must be walking to go through ('n' up, 's' down, 'e' right, 'w' left). gate(): a reason he can't yet.
const edge = (x0, x1, y0, y1, to, at, dir, side, gate) => ({x0, x1, y0, y1, to, at, dir, kind: 'auto', side, gate});
const WL_ENTRY = [WL_HOLES.ranch.x + 448, WL_HOLES.ranch.y - 22];
SCENES.out.doors.push(edge(418, 478, 8, 22, 'wild', WL_ENTRY, 1, 'n', () => outGate13('n')));
SCENES.out.doors.push(edge(0, 8, 250, 296, 'wild', [WL_HOLES.ranch.x - 14, WL_HOLES.ranch.y + 272], 2, 'w', () => outGate13('w')));
SCENES.wild = {w: WL.w, h: WL.h, timed: true, zone: true, wild: true, doors: WL_GATES.map(q => edge(q.x0, q.x1, q.y0, q.y1, q.to,
  q.to === 'hear' ? [HEAR.stair[0], HEAR.stair[1] - 10] : q.to === 'sacral' ? [320, 462] : q.at, q.dir, q.side,
  q.to === 'hear' ? () => story.ranger ? null : 'The dark door hums. You do not want to go in there alone.'
  : q.to === 'sacral' ? () => !story.ranger ? 'The road east is long. You would rather not walk it alone.' : !story.d2room1 ? 'The Ranger shakes his head. "That hum first. It\'ll only follow us."' : null
  : q.to === 'out' && q.side === 'e' ? () => null : null))};
A.wild = {w: WL.w, h: WL.h, block: [], occl: []};
SCENES.dungeon.fight = true;
SCENES.circle.doors.push(edge(264, 296, 372, 384, 'wild', [WL_HOLES.circle.x + 280, WL_HOLES.circle.y + WL_HOLES.circle.h + 16], 0, 's'));
SCENES.haven.doors[0].to = 'wild'; SCENES.haven.doors[0].at = [WL_HOLES.haven.x + 320, WL_HOLES.haven.y + WL_HOLES.haven.h + 16];
// v0.12: the haven goes on. Market street runs east out onto Lantern Lane (the outlands' own streamed ground, see LANE);
// the cafe's open doorway is a door now; the lane's store, library and inn each have a room (lane12.py).
SCENES.haven.doors.push(edge(632, 640, 314, 358, 'wild', [WL_HOLES.haven.x + WL_HOLES.haven.w + 14, WL_HOLES.haven.y + 336], 3, 'e'));
const CAFE_DOOR = {x0: 86, x1: 112, y0: 286, y1: 310, badge: [99, 246], out: [99, 312]};
SCENES.haven.doors.push({...CAFE_DOOR, to: 'cafe', at: A.cafe.entry, dir: 1, kind: 'press', badge: CAFE_DOOR.badge, label: 'to go in'});
SCENES.cafe = {w: 320, h: 180, room: true, zoom: 1.5, doors: [{...A.cafe.exit, to: 'haven', at: CAFE_DOOR.out, dir: 0, kind: 'auto', side: 's'}]};
const LANE_DOORS = {};
for (const [spr, ax, room] of LANE.bld) { const L_ = A.lane[spr], x0 = ax + L_.door[0], x1 = ax + L_.door[1];
  LANE_DOORS[room] = {x0: x0 - 3, x1: x1 + 3, y0: LANE.yb - 4, y1: LANE.yb + 10, badge: [(x0 + x1) / 2, LANE.yb - 38], out: [(x0 + x1) / 2, LANE.yb + 14]};
  SCENES.wild.doors.push({...LANE_DOORS[room], to: room, at: A[room].entry, dir: 1, kind: 'press', label: 'to go in'});
  SCENES[room] = {w: 320, h: 180, room: true, zoom: 1.5, doors: [{...A[room].exit, to: 'wild', at: LANE_DOORS[room].out, dir: 0, kind: 'auto', side: 's'}]}; }
SCENES.sacral = {w: TOWN.w, h: TOWN.h, timed: true, zone: true, town: true, doors: [
  edge(296, 344, TOWN.h - 8, TOWN.h, 'wild', [9132, 724], 0, 's'),
  {...TOWN.barDoor, to: 'bar', at: A.bar.entry, dir: 1, kind: 'press', badge: TOWN.barDoor.badge, label: 'to go in'},
  {...TOWN.curioDoor, to: 'curio', at: A.curio.entry, dir: 1, kind: 'press', badge: TOWN.curioDoor.badge, label: 'to go in'}]};
SCENES.bar = {w: 320, h: 180, room: true, zoom: 1.5, doors: [{...A.bar.exit, to: 'sacral', at: TOWN.barDoor.out, dir: 0, kind: 'auto', side: 's'}]};
SCENES.curio = {w: 320, h: 180, room: true, zoom: 1.5, doors: [{...A.curio.exit, to: 'sacral', at: TOWN.curioDoor.out, dir: 0, kind: 'auto', side: 's'}]};
SCENES.hear = {w: HEAR.w, h: HEAR.h, dodge: true, fight: true, doors: [
  edge(HEAR.stair[0] - 12, HEAR.stair[0] + 12, HEAR.stair[1] + 2, HEAR.stair[1] + 16, 'wild', [4300, 1026], 0, 's')]};
LOOK_NAMES.wild = 'The outlands'; LOOK_NAMES.sacral = 'Kindlewick, the Old Square';
LOOK_NAMES.hear = 'The humming mound';
// walk grids: the outland zones and the town are open ground framed by woods; this says where feet may go (4 px cells)
function zoneBlock(px, py) {
  if (scene === 'wild') return wlBlock(px | 0, py | 0);
  if (scene === 'ambush') return wlBlock(px | 0, py | 0) || !ambArena(px, py);
  if (scene === 'hear2') return !h2Walk(px, py);
  const Z = A[scene]; if (!Z || !Z.walk || !(SCENES[scene] && SCENES[scene].zone)) return false;
  const i = (py >> 2) * Z.gw + (px >> 2); if (Z.walk[i] !== '1') return true;
  if (Z.water) { for (const [ox, oy] of [[0, -4], [0, -8], [-4, -4], [4, -4], [0, 4]]) { const q = ((py + oy) >> 2) * Z.gw + ((px + ox) >> 2); if (Z.water[q] === '1') return true; } }
  return false;
}
// ---- the title screen, settings, controls, save / load --------------------------------------------------------------
const SAVE_KEY = 'scape.save.v013', OLD_SAVE_KEYS = ['scape.save.v011', 'scape.save.v012'];
let TITLE = true, settings = {volume: 70};
try { Object.assign(settings, JSON.parse(localStorage.getItem('scape.settings') || '{}')); } catch (e) {}
const titleEl = document.getElementById('title'), questEl = document.getElementById('quest');
function hasSave() { try { return !!localStorage.getItem(SAVE_KEY); } catch (e) { return false; } }
function saveGame(why) {
  if (TITLE || cut) return false;
  let sc = scene, x = hero.x, y = hero.y;
  if (sc === 'dungeon') { sc = 'circle'; x = MONO[0]; y = MONO[1] + 14; }                 // a fight is never saved mid-way: you come back up by the stone
  if (sc === 'hear' || sc === 'hear2') { sc = 'wild'; x = 4300; y = 1030; }
  if (sc === 'ambush') { sc = 'wild'; x = AMB.x - 60; y = AMB.y - 20; }
  const data = {v: 13, inv: invSave(), scene: sc, x: Math.round(x), y: Math.round(y), dir: hero.dir, hour, look: LOOK, story: {...story}, party: party.map(p => p.id),
    rune: rune.state === 'open' ? 'open' : 'intact', items: [...items], why, t: Date.now()};
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(data)); } catch (e) { return false; }
  lastSave = data; savedFlash = 1.6; return true;
}
let lastSave = null, savedFlash = 0;
function loadGame() {
  let d; try { d = JSON.parse(localStorage.getItem(SAVE_KEY)); } catch (e) { d = null; }
  if (!d) return false;
  if (d.v !== 13) { try { localStorage.removeItem(SAVE_KEY); } catch (e) {} return false; }
  Object.assign(story, d.story || {}); invLoad(d.inv); hour = d.hour ?? START_HOUR; LOOK = d.look || 'green';
  items.clear(); (d.items || []).forEach(i => items.add(i));
  party.length = 0; for (const id of d.party || []) addParty(id, true);
  if (d.rune === 'open') { rune.state = 'open'; rune.sink = rune.slide = rune.bgK = 1; }
  if (story.dungeon1Done) { for (const s of spiritsD1) { s.state = 'calm'; s.calmK = 1; s.orbOut = true; } }
  dogC.on = story.hasDog && !story.dogGone; dogC.dead = false; loadGame13();
  startPlay(d.scene, d.x, d.y, d.dir || 0); say('Welcome back.', 2.2); return true;
}
function newGame() {
  spirits = makeSpirits(); spiritsD1 = spirits; spiritsHear = null; quietShown = false; story.dungeon1Done = false; story.d1beat = false; story.saidHall = false; BEATS.length = 0;
  for (const k of Object.keys(story)) if (typeof story[k] === 'boolean') story[k] = false;
  hour = 7.2; LOOK = 'green'; items.clear(); invReset(); party.length = 0; dogC.on = false; dogC.dead = false;
  try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
  story.day = 1; newGame13();
  startPlay('house', 244, 118, 0);
  story.awake = true; beat('wake');
}
// never trapped where he lands: if the spot is solid, the nearest free ground in widening rings
function unstick() { if (free(hero.x, hero.y)) return true;
  for (let r = 2; r <= 48; r += 2) for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2, x = hero.x + Math.cos(a) * r, y = hero.y + Math.sin(a) * r; if (free(x, y)) { hero.x = x; hero.y = y; return true; } }
  return false; }
function startPlay(sc, x, y, dir) {
  TITLE = false; titleEl.classList.remove('on'); document.body.classList.remove('titling');
  scene = sc; hero.x = x; hero.y = y; hero.dir = dir; pending = null; fade = 1; parts.length = 0;
  if (sc === 'hear' || sc === 'dungeon') respawn();
  unstick();
  placeCompanions(true); uiSync(); fit(); snapCam(); questSync();
}
// title menu: arrow keys + Enter, or the mouse
const MENU = [...titleEl.querySelectorAll('[data-m]')]; let menuI = 0;
function menuSync() { MENU.forEach((b, i) => b.classList.toggle('sel', i === menuI)); const c = titleEl.querySelector('[data-m=cont]'); c.disabled = !hasSave(); }
function menuGo(m) {
  if (m === 'new') { if (hasSave() && !confirmNew) { confirmNew = true; titleEl.querySelector('[data-m=new]').textContent = 'New game (overwrites your save)'; return; } newGame(); }
  else if (m === 'cont') { if (hasSave()) loadGame(); }
  else if (m === 'set') titleEl.classList.add('settings');
  else if (m === 'ctl') titleEl.classList.add('controls');
}
let confirmNew = false;
MENU.forEach((b, i) => { b.addEventListener('click', () => { menuI = i; menuGo(b.dataset.m); }); b.addEventListener('mouseenter', () => { menuI = i; menuSync(); }); });
titleEl.querySelectorAll('[data-back]').forEach(b => b.addEventListener('click', () => titleEl.classList.remove('settings', 'controls')));
// v0.14: no sound effects, so no volume slider (the setting stays off)
document.getElementById('setfs').addEventListener('click', () => { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); });
addEventListener('keydown', e => {
  if (!TITLE) { if (e.code === 'Escape' && !cut && !uiOpen()) { openPause(); } return; }
  if (e.code !== 'KeyF' && e.code !== 'Tab') e.stopImmediatePropagation();
  if (titleEl.classList.contains('settings') || titleEl.classList.contains('controls')) { if (e.code === 'Escape' || e.code === 'Backspace' || e.code === 'Enter') { titleEl.classList.remove('settings', 'controls'); e.preventDefault(); } return; }
  if (e.code === 'ArrowDown' || e.code === 'KeyS') { do menuI = (menuI + 1) % MENU.length; while (MENU[menuI].disabled); menuSync(); e.preventDefault(); }
  if (e.code === 'ArrowUp' || e.code === 'KeyW') { do menuI = (menuI + MENU.length - 1) % MENU.length; while (MENU[menuI].disabled); menuSync(); e.preventDefault(); }
  if ((e.code === 'Enter' || e.code === 'Space') && !e.repeat) { menuGo(MENU[menuI].dataset.m); e.preventDefault(); }
}, true);
function openPause() { saveGame('menu'); TITLE = true; confirmNew = false; titleEl.querySelector('[data-m=new]').textContent = 'New game'; titleEl.classList.add('on', 'paused'); document.body.classList.add('titling'); menuI = 1; menuSync(); }
// the title backdrop: the ranch at dusk, the wordmark in pixel type (drawn, never a font)
const WM = {S: ['.####', '#....', '#....', '.###.', '....#', '....#', '####.'], C: ['.####', '#....', '#....', '#....', '#....', '#....', '.####'],
  A: ['.###.', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'], P: ['####.', '#...#', '#...#', '####.', '#....', '#....', '#....'],
  E: ['#####', '#....', '#....', '####.', '#....', '#....', '#####']};
function drawWordmark(cx, y, s) {
  const word = 'SCAPE', w = word.length * 6 * s - s, x0 = Math.round(cx - w / 2), o = Math.max(1, Math.round(s / 3));
  const each = fn => [...word].forEach((ch, k) => WM[ch].forEach((r, j) => [...r].forEach((c, i) => { if (c === '#') fn(x0 + k * 6 * s + i * s, y + j * s, j, i); })));
  g.fillStyle = 'rgba(20,10,24,.55)'; each((X, Y) => g.fillRect(X + o * 2, Y + o * 2, s, s));            // a soft drop
  g.fillStyle = '#1a0f14'; each((X, Y) => g.fillRect(X - o, Y - o, s + o * 2, s + o * 2));              // the outline
  each((X, Y, j) => { g.fillStyle = j >= 5 ? '#f0c27a' : '#f4ecdc'; g.fillRect(X, Y, s, s); });           // the face, warm at the foot
  g.fillStyle = '#ffffff'; each((X, Y, j) => { if (j === 0) g.fillRect(X, Y, s, o); });
  g.fillStyle = '#c8803a'; each((X, Y, j) => { if (j === 6) g.fillRect(X, Y + s - o, s, o); });
}
function drawTitle() {
  const L = img.out.green; if (!L.bg.dusk || !L.bg.night) return;
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  const cx = Math.max(0, Math.min(480 - W, 140 - W / 2 + 100)), cy = Math.max(0, Math.min(300 - H, 30));
  g.drawImage(L.bg.dusk, cx, cy, W, H, 0, 0, W, H); g.globalAlpha = .5; g.drawImage(L.bg.night, cx, cy, W, H, 0, 0, W, H); g.globalAlpha = 1;
  g.setTransform(1, 0, 0, 1, -cx, -cy);
  const fl = .82 + .18 * Math.sin(anim * 9.1) * Math.sin(anim * 5.3 + 1);
  glow(224, 98, 16, 'rgba(255,190,90,A)', .32 * fl); glow(208, 107, 22, 'rgba(255,170,70,A)', .18 * fl);
  bulbs.forEach(([x, y], i) => { const k = .7 * (.55 + .45 * Math.sin(anim * 2.2 + i * 1.7)); g.fillStyle = `rgba(255,224,130,${k.toFixed(2)})`; g.fillRect(x, y + 1, 1, 1); glow(x + .5, y + 1.5, 4, 'rgba(255,200,100,A)', k * .35); });
  flame(FIRE[0], FIRE[1] - 2, .7); glow(FIRE[0], FIRE[1] - 5, 34, 'rgba(255,150,60,A)', .3 * fl);
  flies.forEach(f => { f.x += Math.sin(anim * .9 + f.v) * .15; f.y += Math.cos(anim * .7 + f.p) * .1;
    const k = Math.max(0, Math.sin(anim * 2 + f.p * 3)) * .7; if (k > .05) { g.fillStyle = `rgba(214,255,140,${k.toFixed(2)})`; g.fillRect(Math.floor(f.x), Math.floor(f.y), 1, 1); glow(f.x + .5, f.y + .5, 4, 'rgba(190,255,120,A)', k * .3); } });
  g.setTransform(1, 0, 0, 1, 0, 0);
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(40,16,48,.55)'); gr.addColorStop(.45, 'rgba(60,24,56,.12)'); gr.addColorStop(1, 'rgba(10,6,20,.6)'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const s = Math.max(2, Math.round(W / 84));
  drawWordmark(W / 2, Math.round(H * .14), s);
}
// ---- items --------------------------------------------------------------------------------------------------------------
const items = new Set();
// ---- the quest line (top left, under the clock; G hides it) ----------------------------------------------------------------
let questHidden = false;
function questText0() {
  const S = story;
  if (!S.talkedGran) return 'Find Grandma out in the yard.';
  if (!S.hasDog && !S.dogGone) return 'Take the dog with you. He is by his kennel.';
  if (!S.chunk1) {
    if (!S.haven1 && !S.dungeon1Done) return 'Take Grandma\'s eggs to the haven. The dog knows the way.';
    if (S.haven1 && !S.dungeon1Done) return 'Head home. Grandma will want to know the eggs got there.';
    if (!S.haven1 && S.dungeon1Done) return 'The stones are quiet. Grandma\'s eggs still need taking to the haven.';
  }
  if (!S.dogGone) return 'Head home to the ranch.';
  if (!S.sawEmpty) return 'Find Grandma.';
  if (!S.called) return 'Rest a while. The house is very quiet.';
  if (!S.ranger) return 'Go through the old gate, up the trail from the east woods.';
  if (!S.d2room1) return 'Follow the hum to the mound by the rain pond.';
  if (!S.sacral) return 'Take the road east from the rain pond.';
  return 'Explore the lantern town. (This is as far as the demo goes.)';
}
function questSync() { document.body.classList.toggle('fight', FIGHTSC.has(scene)); const t = questText(); if (questEl.dataset.t !== t) { questEl.dataset.t = t; questEl.querySelector('span').textContent = t; questEl.classList.remove('new'); void questEl.offsetWidth; questEl.classList.add('new'); } }
addEventListener('keydown', e => { if (e.code === 'KeyG' && !e.repeat && !TITLE) { questHidden = !questHidden; document.body.classList.toggle('noquest', questHidden); } });
// ---- story beats: one function per beat, every one autosaves ------------------------------------------------------------
const BEATS = [];
function beat(id) {
  BEATS.push(id);
  if (id === 'wake') { say('Morning. Grandma is out in the yard.', 4); }
  if (id === 'granTalk') { story.talkedGran = true; }
  if (id === 'eggs') { story.eggs = true; items.add('eggs'); }
  beat13(id);
  if (id === 'dog') { story.hasDog = true; dogC.on = true; placeCompanions(true); say('The dog is up and wagging. He is coming with you.', 3.4); }
  if (id === 'haven1') { story.haven1 = true; items.delete('eggs'); }
  if (id === 'd1') { say('The clearing is quiet.', 5); }
  if (id === 'chunk1') { story.chunk1 = true; }
  if (id === 'dogGone') { story.dogGone = true; story.granGone = true; dogC.on = false; story.dogFire = false; }
  if (id === 'empty') { story.sawEmpty = true; }
  if (id === 'called') { story.called = true; }
  if (id === 'ranger') { story.ranger = true; addParty('ranger'); }
  if (id === 'd2room1') { story.d2room1 = true; }
  if (id === 'sacral') { story.sacral = true; }
  questSync(); saveGame(id);
}
// ---- the talk box, extended: who is speaking (role tag) and where they stand --------------------------------------------
Object.assign(ROLES, {dog: 'Dog', boy: '', local: 'Mushroom local', ranger: 'Ranger', sign: 'Signpost', mailbox: 'Mailbox', cabin: 'Old cabin',
  gatep: 'Old gate', note: '', voice: '...', barkeep: 'Barkeep', musician: 'Musician', regular: 'Regular', keeper: 'Curio keeper', grower: 'Apple grower',
  lamplighter: 'Lamplighter', cards: 'Card player', dancer: 'Dancer', busker: 'Busker', owl: 'Night owl', bell: '', hall: 'Hall door', grocer: 'Grocer'});
const SPK = {};                                                                           // who -> () => [x, feetY, headY]
// v0.11.2: where a speaker stands (feet), for spacing the boy beside them when a talk opens
function spkFeet(who) {
  if (!who || who === 'boy' || who === 'voice' || who === 'note') return null;
  if (who === 'gran') return story.granGone ? null : [gran.x, gran.y];
  if (scene === 'haven' && typeof NPCS !== 'undefined') { const n = NPCS.find(q => q.id === who); if (n) return [n.x, n.y]; }
  const f = FOLK.find(q => q.id === who && q.scene === scene); if (f) return [f.x, f.y];
  if (who === 'ranger') { const p = party.find(q => q.id === 'ranger'); return p ? null : scene === 'wild' ? [rangerNpc.x, rangerNpc.y] : null; }
  return null;
}
let talkMove = null;
function talkSpace(who) {
  const sp = spkFeet(who); if (!sp) return;
  if (!boxHit(hero.x, hero.y, 16, 28, sp[0], sp[1], 18, 31)) { hero.dir = dir8(sp[0] - hero.x, sp[1] - hero.y); return; }
  const sd = hero.x >= sp[0] ? 1 : -1;
  for (const [x, y] of [[sp[0] + sd * 19, hero.y], [sp[0] - sd * 19, hero.y], [sp[0] + sd * 19, sp[1]], [sp[0] - sd * 19, sp[1]], [hero.x, sp[1] + 30], [sp[0] + sd * 19, sp[1] + 10], [sp[0] - sd * 19, sp[1] + 10]])
    if (free(x, y) && !boxHit(x, y, 16, 28, sp[0], sp[1], 18, 31)) { talkMove = {x, y, sp}; return; }
}
function talkMoveStep(dt) {
  if (!talkMove) return; const dx = talkMove.x - hero.x, dy = talkMove.y - hero.y, d = Math.hypot(dx, dy);
  if (d < .8) { hero.x = talkMove.x; hero.y = talkMove.y; hero.dir = dir8(talkMove.sp[0] - hero.x, talkMove.sp[1] - hero.y); talkMove = null; return; }
  const st = Math.min(d, 70 * dt); hero.x += dx / d * st; hero.y += dy / d * st; hero.dir = dir8(dx, dy);
}
let sayQ = null;                                                                          // a narration line held back while a talk box is up
// ---- conversations: lines in order, Enter moves on (finishes the line first), the boy stands still while they talk --------
var convo = null;
function say2(lines, done) { convo = {lines, i: -1, done}; convoNext(); }
function convoNext() {
  if (!convo) return; convo.i++;
  if (convo.i >= convo.lines.length) { const d = convo.done; convo = null; talkClose(); if (d) d(); return; }
  const [who, text] = convo.lines[convo.i]; talkOpen(text, who); talkEl.classList.toggle('voice', who === 'voice');
}
function convoStep(rdt) {
  if (!convo) return false;
  talk.t += rdt; const k = Math.min(talk.text.length, Math.floor(talk.t * 42)); if (talkLine.textContent.length !== k) talkLine.textContent = talk.text.slice(0, k);
  if ((keys.a && !aWas) || aTap) { aWas = true; aTap = false; if (k < talk.text.length) talk.t = 99; else convoNext(); }
  return true;
}
// ---- things to press Enter on, per scene ----------------------------------------------------------------------------------
// {x, y (feet line), r, label, badge [x, y], when(), act()}
const INTERACT = {out: [], house: [], wild: [], circle: [], haven: [], sacral: [], bar: [], curio: [], hear: [], lane: [], cafe: [], store: [], library: [], inn: []};
const lineTo = (who, text) => () => say2([[who, text]]);
function interactNear() {
  const L = INTERACT[scene]; if (!L) return null; let best = null, bd = 1e9;
  for (const q of L) { if (q.when && !q.when()) continue; const qx = typeof q.x === 'function' ? q.x() : q.x, qy = typeof q.y === 'function' ? q.y() : q.y;
    const d = Math.hypot(hero.x - qx, (hero.y - qy) * 1.25); if (d < q.r && d < bd) { bd = d; best = q; } }
  return best;
}
function interactPrompt() {
  if (talk.on || convo || cut) return null; const q = interactNear(); if (!q) return null;
  const b = typeof q.badge === 'function' ? q.badge() : q.badge; return {badge: b, label: typeof q.label === 'function' ? q.label() : q.label, always: true};
}
// the ranch: the dog, the bed, the grave
INTERACT.out.push({x: () => dogS.x, y: () => dogS.y, r: 22, label: 'to call the dog', badge: () => [dogS.x, dogS.y - 22],
  when: () => !story.hasDog && !story.dogGone && !story.dogFire, act() { if (!story.talkedGran) say2([['dog', 'The dog thumps his tail. He looks at you, then at Grandma.']]); else beat('dog'); }});
const GRAVE = [dogS.x + 8, dogS.y + 12];
INTERACT.out.push({x: GRAVE[0], y: GRAVE[1], r: 20, label: 'to stop a while', badge: [GRAVE[0], GRAVE[1] - 22], when: () => story.dogGone,
  act() { say2([['boy', 'A little mound under the tree, by his kennel. His collar is on the stick.'], ['boy', 'Good boy.']]); }});
INTERACT.house.push({x: 262, y: 118, r: 26, label: 'to rest', badge: [276, 70], when: () => story.sawEmpty && !story.called, act: () => dreamBeat()});
INTERACT.house.push({x: 262, y: 118, r: 26, label: 'to sleep', badge: [276, 70], when: () => sleepOK13(), act: () => sleep13()});
INTERACT.house.push({x: 262, y: 118, r: 26, label: 'to look', badge: [276, 70], when: () => (!story.sawEmpty || story.called) && !sleepOK13(),
  act() { say2([['boy', story.called ? 'The bed is still unmade. You leave it that way.' : 'Your bed. The quilt Grandma made, a bit too short now.']]); }});
// the crossroads
const FK = {sign: [2336, 2966], mailbox: [1356, 2222], cabin: [1300, 2190], gate: OLDGATE, local: [1372, 2246]};
INTERACT.wild.push({x: FK.sign[0] + 1, y: FK.sign[1] + 2, r: 20, label: 'to read', badge: [FK.sign[0] + 1, FK.sign[1] - 40],
  act: lineTo('sign', 'Up: the haven. Left: the lookout. Right: the old road east. Down: home, by the creek bridge.')});
INTERACT.wild.push({x: FK.mailbox[0], y: FK.mailbox[1] + 2, r: 16, label: 'to look', badge: [FK.mailbox[0], FK.mailbox[1] - 28],
  act: lineTo('mailbox', 'A letter, years old, sun-bleached past reading. The flag is still up.')});
INTERACT.wild.push({x: FK.cabin[0], y: FK.cabin[1] + 6, r: 18, label: 'to peek in', badge: [FK.cabin[0], FK.cabin[1] - 34],
  act() { story.peeked = true; say2([['cabin', 'Dust. A stopped clock. A coat still on its peg.'], ['cabin', 'Two cups on the table, one still full. Someone left in a hurry.']]); }});
INTERACT.wild.push({x: FK.gate[0], y: FK.gate[1] + 10, r: 22, label: () => story.called ? 'to go through' : 'to look', badge: [FK.gate[0], FK.gate[1] - 30], when: () => !story.called,
  act: lineTo('gatep', 'An old gate, wired shut, a sign hung on it with no words left. The wire is newer than the gate.')});
// the violet path: the hidden thing behind the nook's rock
const WD = {nook: [3306, 2834], box: [4140, 1580]};
INTERACT.wild.push({x: WD.nook[0] - 6, y: WD.nook[1] - 2, r: 14, label: 'to look', badge: [WD.nook[0] - 6, WD.nook[1] - 22], when: () => !story.bell,
  act() { story.bell = true; items.add('bell'); say2([['bell', 'Tucked behind the rock: a little brass bell on a frayed ribbon.'], ['bell', 'It rings once, softly, though you never shook it.']], () => saveGame('bell')); }});
INTERACT.wild.push({x: WD.box[0], y: WD.box[1] + 2, r: 16, label: 'to look', badge: [WD.box[0], WD.box[1] - 24],
  act: lineTo('mailbox', 'A bread box on a post. Inside: a heel of very old bread and a note, "back by spring".')});
// the pond: the ruin's spirals, the signpost
INTERACT.wild.push({x: 4471, y: 1076, r: 18, label: 'to read', badge: [4471, 1034], act: lineTo('sign', 'Back: the old gate. On: a town. Someone has painted little lanterns all round the word.')});
INTERACT.wild.push({x: 4318, y: 1012, r: 14, label: 'to listen', badge: [4326, 978], when: () => !story.ranger,
  act: lineTo('boy', 'The spirals by the door hum, very low, like a held note.')});
// the first haven: the grocer takes the eggs; the hall door after
const _talkTo0 = talkTo;
// the stone circle: nothing new to press; the monolith works as before
// ---- the grandmother: the first talk sends him off --------------------------------------------------------------------------
const GRAN_SEND = [['gran', 'There you are, love. Sleep all right?'], ['gran', 'Run these eggs up to the haven for me. The grocer\'s expecting them.'],
  ['gran', 'North at the crossroads, then up the hill. Mind the basket.'], ['gran', 'Say hello to the grocer for me.'],
  ['gran', 'Take the dog with you. He knows the way better than you do.']];
const GRAN_AFTER = ['Go on, the eggs won\'t walk there themselves.', 'Dog\'s by his kennel. Give him a whistle.', 'Back before dark, love.'];
// ---- townsfolk of the lantern town and the outlands' odd locals (generic actors) ---------------------------------------------
// sheet rows (A.folk): 0 barkeep, 1 musician, 2 regular, 3 keeper, 4 grower, 5 lamplighter, 6 cards, 7 dancer, 8 busker, 9 owl
const FOLK = [];
function folk(id, scene_, x, y, row, lines, opt = {}) { const f = {id, scene: scene_, x, y, hx: x, row, lines, line: 0, t: Math.random() * 3, f: 0, hop: 0, bang: 0, r: opt.r || 24, face: opt.face || 1, kind: opt.kind || 'folk', fr: opt.fr || 1.1};
  FOLK.push(f); SPK[id] = () => [f.x, f.y, f.y - (f.kind === 'local' ? 26 : 31)]; return f; }
const TF = TOWN.folk;                                                                        // spots baked with the town
folk('lamplighter', 'sacral', ...TF.lamplighter, 5, ['Every lamp, every night. Somebody has to.', 'The square looks best about now, I reckon.', 'Mind the wick. It bites.']);
folk('cards', 'sacral', ...TF.cards, 6, ['Sit down, sit down. Just a friendly hand.', 'Ha! Read me like a menu, did you?', 'Come back with pockets. Any pockets.']);
folk('dancer', 'sacral', ...TF.dancer, 7, ['The band starts late. The feet start early.', 'Can\'t stand still when the lanterns are up.', 'Shoes off. That\'s the rule.'], {fr: .35});
folk('busker', 'sacral', ...TF.busker, 8, ['One song for free. The second costs a smile.', 'My uncle taught me this one. He had two strings missing.', 'Hums along, doesn\'t he. The whole town does.'], {fr: .5});
folk('owl', 'sacral', ...TF.owl, 9, ['I sleep in the day. Best decision I ever made.', 'The stairs down there? Closed. For now, they say.', 'Lovely night. They\'re all lovely nights here.']);
folk('grower', 'sacral', ...TF.grower, 4, ['Apples are early this year. Have one. Go on.', 'The bees work the orchard, I work the bees.', 'Out past the square, that\'s the quiet end. I like it.']);
folk('barkeep', 'bar', 200, 80, 0, ['What\'ll it be? Lemonade for you, I think.', 'Musician plays till the last chair\'s empty.', 'Glasses go upside down at closing. Nobody remembers why.']);
folk('musician', 'bar', 66, 102, 1, ['(He doesn\'t stop playing. He winks.)', 'This one\'s called "Lantern Light". I wrote it this morning.', 'You\'ve got a listener\'s face, kid.'], {fr: .3});
folk('regular', 'bar', 226, 120, 2, ['Best stool in the house, this. I\'ve warmed it for years.', 'They come for the drink. They stay for the tune.', 'Ever been dancing? You should. Badly, even.']);
folk('keeper', 'curio', 160, 84, 3, ['Look all you like. Touch with your eyes.', 'That clock runs backwards on Tuesdays. Don\'t ask.', 'Everything here was somebody\'s favourite once.'], {r: 38});
folk('local', 'wild', ...FK.local, -1, ['Oh! Don\'t mind me. I\'m just growing.', 'Rain\'s coming from the east. My cap can always tell.', 'The cabin? Nobody\'s been home in a long while.'], {kind: 'local', r: 22});
function folkHere() { const sc = typeof SEAM_SKIP !== 'undefined' && SEAM_SKIP && !SEAM_HOLE ? 'wild' : scene; return FOLK.filter(f => f.scene === sc && (!f.when || f.when())); }   // v0.14: the road's folk stay put while you stand in the haven
function folkBlock(px, py) { for (const f of FOLK) { if (f.scene !== scene || (f.when && !f.when())) continue; const inb = (x, y) => x > f.x - 5 && x < f.x + 5 && y > f.y - 4 && y < f.y + 2; if (inb(hero.x, hero.y)) continue; if (inb(px, py)) return true; } return false; }
for (const f of FOLK) INTERACT[f.scene].push({x: () => f.x, y: () => f.y, r: f.r, label: 'to talk', badge: () => [f.x, f.y - (f.kind === 'local' ? 30 : 34)],
  act() { f.hop = .2; say2([[f.id, f.lines[f.line++ % f.lines.length]]]); }});
// ---- the RANGER (party member; v0.11.1: the approved sheet, take A 'Scavenger': 8 dirs x idle 0-1, walk 2-5, shoot 6) ----
const PARTY_SPRITES = {ranger: {sheet: A.ranger, w: 28, h: 34, ox: 14, oy: 33, rows: 8, cols: 7, shoot: 6}};
const PARTY_IMG = {ranger: {}};
const RANGER_SPOT = [4200, 1080];                                                             // sitting on the log by the pond
const rangerNpc = {x: RANGER_SPOT[0] + 4, y: RANGER_SPOT[1] - 2, dir: 2};
SPK.ranger = () => { const p = party.find(q => q.id === 'ranger'); return p ? [p.x, p.y, p.y - 33] : [rangerNpc.x, rangerNpc.y, rangerNpc.y - 33]; };
INTERACT.wild.push({x: () => rangerNpc.x, y: () => rangerNpc.y + 4, r: 26, label: 'to talk', badge: () => [rangerNpc.x, rangerNpc.y - 36], when: () => !story.ranger && story.called,
  act() { say2([['ranger', 'Easy. I heard you coming a mile off.'], ['ranger', 'You\'re the kid from the ranch. Out here on your own?'],
    ['ranger', '...Yeah. Me too, for a while now. Since the outpost.'], ['ranger', 'That ruin by the water\'s been humming for days. Can\'t stand the sound of it.'],
    ['ranger', 'I\'ll walk with you. Not for you. It\'s just... worse alone.']], () => { beat('ranger'); say('The Ranger joins you.', 3); tip('pass', 'In a fight, press <b>E</b> mid-combo: the Ranger finishes it', 5); }); }});
// ---- the party (v0.11.2 follower rule): about one tile behind him and to one side, never over him or the townsfolk;
// he waits at a doorway and comes through after the boy; walking a line he follows the boy's own heading.
const party = [], trail = [];
const FOLLOW = {back: 16, side: 13, clearX: 17, clearY: 27};
function addParty(id, quiet) { if (party.some(p => p.id === id)) return; const p = {id, x: hero.x, y: hero.y + 2, dir: hero.dir, walk: 0, moving: false, cd: 1.2, shot: 0, aim: null, side: 1, wait: 0, fadeIn: 1}; party.push(p);
  if (!quiet) { trail.length = 0; } const sp = followerSpot(p, 0); if (sp) { p.x = sp[0]; p.y = sp[1]; } }
// sprite boxes (feet at y): the boy ~12 x 28, a party member ~14 x 31, a townsfolk ~16 x 31
const boxHit = (ax, ay, aw, ah, bx, by, bw, bh) => Math.abs(ax - bx) < (aw + bw) / 2 && ay - ah < by && by - bh < ay;
function memberClear(x, y, who) {                                                       // no overlap with the boy, the folk, the other members
  if (boxHit(x, y, 14, 31, hero.x, hero.y, 16, 28)) return false;
  for (const f of FOLK) if (f.scene === scene && boxHit(x, y, 14, 31, f.x, f.y, 18, 31)) return false;
  for (const q of party) if (q !== who && !q.wait && boxHit(x, y, 14, 31, q.x, q.y, 14, 31)) return false;
  if (scene === 'wild' && !story.ranger && boxHit(x, y, 14, 31, rangerNpc.x, rangerNpc.y, 14, 31)) return false;
  return true;
}
let heading = [0, 1];
function followerSpot(p, i) {
  const [ux, uy] = heading, back = FOLLOW.back * (i + 1);
  const bx = hero.x - ux * back, by = hero.y - uy * back * .85;
  // the side: the one that keeps him a little up the screen (behind the boy), else the one he is already on
  const pref = Math.abs(ux) > .3 ? (ux > 0 ? -1 : 1) : p.side || 1;
  const cands = [];
  for (const sd of [pref, -pref]) {
    let x = bx + -uy * FOLLOW.side * sd, y = by + ux * FOLLOW.side * sd * .7;
    if (Math.abs(x - hero.x) < FOLLOW.clearX && Math.abs(y - hero.y) < FOLLOW.clearY) x = hero.x + (Math.sign(x - hero.x) || sd) * FOLLOW.clearX;
    cands.push([x, y, sd]); }
  cands.push([hero.x - ux * 30, hero.y - uy * 30, p.side]);                                    // a narrow way: straight behind, further back
  cands.push([hero.x + FOLLOW.clearX, hero.y - 4, 1], [hero.x - FOLLOW.clearX, hero.y - 4, -1], [hero.x, hero.y - FOLLOW.clearY - 2, p.side], [hero.x, hero.y + FOLLOW.clearY + 2, p.side]);
  for (const [x, y, sd] of cands) if (free(x, y) && memberClear(x, y, p)) { p.side = sd; return [x, y]; }
  for (const r of [18, 24, 32, 42]) for (let k = 0; k < 16; k++) { const an = k / 16 * Math.PI * 2, x = hero.x + Math.cos(an) * r, y = hero.y + Math.sin(an) * r * .8;   // crowded: the nearest clear spot round him
    if (free(x, y) && memberClear(x, y, p)) return [x, y]; }
  return null;
}
function partyStep(dt) {
  if (hero.moving) { const [dx, dy] = DIRV[hero.dir], d = Math.hypot(dx, dy) || 1; heading = [dx / d, dy / d]; }
  party.forEach((p, i) => {
    if (p.wait > 0) {                                                                       // at the doorway: he comes through once the boy is clear of it
      p.wait += dt; const gone = Math.hypot(hero.x - p.x, hero.y - p.y);
      if ((gone > 24 && memberClear(p.x, p.y, p)) || p.wait > 1.4) { p.wait = 0; p.fadeIn = 0; if (!memberClear(p.x, p.y, p)) { const sp = followerSpot(p, i); if (sp) { p.x = sp[0]; p.y = sp[1]; } } }
      else { p.moving = false; return; } }
    p.fadeIn = Math.min(1, p.fadeIn + dt * 5);
    if (p.flinch > 0) { p.flinch -= dt; p.moving = false; return; }                            // v0.13: a sound stops him dead for a moment
    if (SCENES[scene].fight) return fightStep(p, dt);
    if (pending) { p.moving = false; return; }                                              // he waits while the boy goes through a door
    return fol14Member(p, i, dt);   // v0.14 (follow14.js)
    let sp = followerSpot(p, i);
    if (!sp) { p.moving = false; keepClear(p, i); return; }
    // his spot flipped to the boy's other side: round behind him (straight up the screen first, then across), never through him
    if ((sp[0] - hero.x) * (p.x - hero.x) < 0 || (Math.abs(p.x - hero.x) < FOLLOW.clearX && Math.abs(sp[0] - p.x) > 2 && Math.abs(p.y - hero.y) >= FOLLOW.clearY)) {
      if (Math.abs(p.y - hero.y) < FOLLOW.clearY + 1) { const wy = free(p.x, hero.y - FOLLOW.clearY - 3) ? hero.y - FOLLOW.clearY - 3 : hero.y + FOLLOW.clearY + 3; sp = [p.x, wy]; }
      else sp = [sp[0], p.y];                                                                 // already clear above / below him: across at this height first
      p.round = .3; }
    else if (p.round > 0) p.round -= dt;
    const dx = sp[0] - p.x, dy = sp[1] - p.y, d = Math.hypot(dx, dy);
    if (d > 90) { p.x = sp[0]; p.y = sp[1]; p.moving = false; return; }                     // fell far behind (a cliff, a corner): catches up off the beat
    if (d > 1) { const v = (keys.run && hero.moving ? 76 : 50) * (p.round > 0 ? 2.2 : d > 8 ? 1.5 : 1), st = Math.min(d, v * dt);
      let nx = p.x + dx / d * st, ny = p.y + dy / d * st;
      if (!free(nx, ny)) { if (free(nx, p.y)) ny = p.y; else if (free(p.x, ny)) nx = p.x; else { nx = p.x + dx / d * st; ny = p.y + dy / d * st; } }
      p.x = nx; p.y = ny; p.dir = dir8(dx, dy); p.moving = d > 2; p.walk += dt * (keys.run ? 12 : 8); }
    else { p.moving = false; p.dir = hero.moving ? hero.dir : dir8(hero.x - p.x, hero.y - p.y); }
    keepClear(p, i);
  });
}
// the hard rule, every frame: if the boy walks into him, he steps aside (never one stacked sprite)
function keepClear(p, i) {
  if (memberClear(p.x, p.y, p) || p.wait > 0) return;
  const sd = p.x >= hero.x ? 1 : -1;
  for (const [x, y] of [[hero.x + sd * FOLLOW.clearX, p.y], [hero.x - sd * FOLLOW.clearX, p.y], [p.x, hero.y - FOLLOW.clearY], [p.x, hero.y + FOLLOW.clearY]])
    if ((SCENES[scene].fight ? fightFree(x, y) : free(x, y)) && memberClear(x, y, p)) { p.x = x; p.y = y; return; }
  const s2 = followerSpot(p, i); if (s2) { p.x = s2[0]; p.y = s2[1]; }
}
function placeCompanions(snap) {
  trail.length = 0; trail.push([hero.x, hero.y, hero.dir]);
  const [dx, dy] = DIRV[hero.dir], dd = Math.hypot(dx, dy) || 1; heading = [dx / dd, dy / dd];
  // a new scene: they come through the doorway after him (they wait on the spot he arrived on until he has walked clear)
  party.forEach((p, i) => { p.x = hero.x; p.y = hero.y; p.dir = hero.dir; p.moving = false; p.wait = .001; p.fadeIn = 0; });
  if (dogC.on) { dogC.wait = .001; dogC.x = hero.x; dogC.y = hero.y; dogC.st = 'heel'; dogC.t = 0; if (SCENES[scene].fight) dogC.cd = Math.min(dogC.cd, 1.6); }
}
// the Ranger in a fight: hangs back, picks the boy's target (else the nearest awake spirit), looses an arrow every so often
const arrows = [];
let lastTarget = null, lastTargetT = 0;
function fightStep(p, dt) {
  const live = spirits.filter(s => s.state !== 'calm');
  const tgt = lastTarget && lastTarget.state !== 'calm' && lastTargetT > 0 ? lastTarget : live.sort((a, b) => Math.hypot(a.x - hero.x, a.y - hero.y) - Math.hypot(b.x - hero.x, b.y - hero.y))[0];
  // keep ~38 px behind the boy, away from the target
  let hx = hero.x, hy = hero.y + 20; if (tgt) { const ax = hero.x - tgt.x, ay = hero.y - tgt.y, ad = Math.hypot(ax, ay) || 1; hx = hero.x + ax / ad * 34; hy = hero.y + ay / ad * 26; }
  const dx = hx - p.x, dy = hy - p.y, d = Math.hypot(dx, dy);
  if (d > 4) { const sp = Math.min(d, 52 * dt), nx = p.x + dx / d * sp, ny = p.y + dy / d * sp; if (fightFree(nx, ny)) { p.x = nx; p.y = ny; } p.moving = true; p.walk += dt * 8; } else p.moving = false;
  keepClear(p, 0);
  if (tgt) p.dir = dir8(tgt.x - p.x, tgt.y - p.y);
  p.cd -= dt; p.shot = Math.max(0, p.shot - dt);
  if (tgt && p.cd <= 0 && !hero.down && Math.hypot(tgt.x - p.x, tgt.y - p.y) < 170) { p.cd = 1.5 + Math.random() * .5; p.shot = .25; fireArrow(p, tgt, false); }
}
function fightFree(x, y) { return scene === 'hear' ? hearWalk(x, y) : scene === 'hear2' ? h2Walk(x, y) : inClearing(x, y) || Math.hypot(x - hero.x, y - hero.y) < 30; }
function fireArrow(p, s, power) {
  const sx = p.x, sy = p.y - 16, tx = s.x, ty = s.y - s.z - 6, d = Math.hypot(tx - sx, ty - sy) || 1, sp = power ? 260 : 190;
  stats.arrows = (stats.arrows || 0) + 1; arrows.push({x: sx, y: sy, vx: (tx - sx) / d * sp, vy: (ty - sy) / d * sp, life: d / sp + .05, s, power});
}
function arrowsStep(dt) {
  for (let i = arrows.length - 1; i >= 0; i--) { const o = arrows[i]; o.life -= dt; o.x += o.vx * dt; o.y += o.vy * dt;
    if (o.life > 0) continue; arrows.splice(i, 1); const s = o.s; if (!s || s.state === 'calm') continue;
    const [E, C] = calmCfg(s), cy_ = s.y - s.z - 6, open = C && (s.openK > .4 || s.state === 'dazed' || slipOpen());
    if (o.power) {                                                                           // the passed swing: the kick's worth, whatever its guard
      s.steps = Math.max(0, s.steps - E.calm.kick); s.soft = .7; s.lastDrop = E.calm.kick; chime(s.x, cy_, s.K.glow, 9); shakeT = Math.max(shakeT, .14); hitstop = Math.max(hitstop, .07);
      fx.push({k: 'ring', x: s.x, y: cy_, r0: 3, r1: 22, t: 0, max: .35, col: '220,255,200', w: 1}); s.vx += o.vx * .3; s.vy += o.vy * .3; stats.calmHits++; gainSlip();
      if (s.state !== 'dazed') { s.state = 'hurt'; s.t = .45; s.backAfter = .7; } }
    else if (open) { s.steps = Math.max(0, s.steps - 1); s.soft = .5; s.lastDrop = 1; chime(s.x, cy_, s.K.glow, 4); stats.calmHits++; }
    else { sparks(s, s.x, cy_, 4); }
    if (s.steps <= 0) { s.state = 'calm'; s.calmT = .7; stats.calmed++; if (atkTok === s) atkTok = null; hint('calm_' + s.kind, `${s.K.name} is calm.`, 2.4);
      for (let k = 0; k < 20; k++) { const a = k / 20 * Math.PI * 2; puff(s.x, cy_, Math.cos(a) * 70, Math.sin(a) * 40, k % 2 ? 'rgba(255,236,200,A)' : 'rgba(255,190,210,A)', 0, 0, .9, 1); } } }
}
// PASS THE SWING: after jab, jab lands, E hands the finisher to the Ranger (a charged arrow worth the kick)
function passSwing() {
  if (!SCENES[scene].fight || !party.length || hero.down) return false;
  const p = party[0], s = lastTarget; if (!s || s.state === 'calm' || lastTargetT <= 0 || hero.combo !== 2) return false;
  hero.combo = 0; hero.comboT = 0; fireArrow(p, s, true); p.shot = .35; p.dir = dir8(s.x - p.x, s.y - p.y); stats.passes = (stats.passes || 0) + 1;
  fx.push({k: 'ring', x: p.x, y: p.y - 16, r0: 2, r1: 10, t: 0, max: .25, col: '220,255,200', w: 1}); return true;
}
addEventListener('keydown', e => { if (e.code === 'KeyE' && !e.repeat && !TITLE) passSwing(); });
// ---- the DOG: a companion (never in the line). Beside him, ahead of him, off sniffing; helps in a fight on its own -------
const dogC = {on: false, x: 0, y: 0, st: 'heel', t: 0, face: -1, f: 0, ft: 0, tx: 0, ty: 0, bark: 0, dead: false, tgt: null, cd: 2.5, ahead: 0, side: 1};
const DOGIMG = {};
function dogStep(dt) {
  if (!dogC.on && !dogC.dead) return;
  dogC.t += dt; dogC.bark = Math.max(0, dogC.bark - dt);
  if (dogC.dead || dogC.st === 'cut') return;
  if (dogC.wait > 0) { dogC.wait += dt; if (Math.hypot(hero.x - dogC.x, hero.y - dogC.y) > 22 || dogC.wait > .6) { dogC.wait = 0; if (dogLegs(dogC.x, dogC.y)) { const sp = dogSpot(); dogC.x = sp[0]; dogC.y = sp[1]; } } else return; }
  if (pending) { dogC.moving = false; return; }
  const fight = SCENES[scene].fight, hd = Math.hypot(hero.x - dogC.x, hero.y - dogC.y);
  if (dogOwn13(dt, hd)) return;
  if (hd > (dogLeading() ? 320 : 140) && (SCENES[scene].fight || !f14OnScreen(dogC.x, dogC.y))) { const sp = dogSpot(); dogC.x = sp[0]; dogC.y = sp[1]; return; }                                       // fell far behind (a door, a cliff): he catches up off-screen
  const [hdx, hdy] = DIRV[hero.dir];
  if (fight) {
    dogC.cd -= dt;
    const live = spirits.filter(s => s.state !== 'calm');
    if (dogC.st !== 'harry' && dogC.cd <= 0 && live.length) {                              // pick one the boy is NOT fighting, if there is one
      const others = live.filter(s => s !== lastTarget); const pool = others.length ? others : live;
      dogC.tgt = pool[Math.floor(Math.random() * pool.length)]; dogC.st = 'harry'; dogC.t = 0; }
    if (dogC.st === 'harry') { const s = dogC.tgt;
      if (!s || s.state === 'calm' || dogC.t > 4) { dogC.st = 'heel'; dogC.cd = 3 + Math.random() * 2; }
      else { dogC.tx = s.x + (dogC.x < s.x ? -12 : 12); dogC.ty = s.y + 3;
        if (Math.hypot(dogC.tx - dogC.x, dogC.ty - dogC.y) < 7 || Math.hypot(s.x - dogC.x, s.y - dogC.y) < 15) { dogNip(s); dogC.st = 'heel'; dogC.cd = 3.2 + Math.random() * 2.2; } } }
    if (dogC.st !== 'harry') { dogC.tx = hero.x + 20 * dogC.side; dogC.ty = hero.y + 6; }
  } else {
    // in the world: beside him (his right or left), out ahead when he walks a straight line, off sniffing when he stops
    // v0.12: on the errand to the haven he LEADS instead (world.js dogLead: ahead on the road, waits at gates and forks)
    if ((() => { const f0 = dogC.face, r = dogLead(dt, hd); if (r) { dogC.wantF = dogC.face; dogC.face = f0; } return r; })()) {} else if (fol14DogHeel(dt, hd)) {} else {
    dogC.ahead = hero.moving ? dogC.ahead + dt : Math.max(0, dogC.ahead - dt * 2);
    if (dogC.st === 'sniff') { if (dogC.t > dogC.dur || hd > 70) { dogC.st = 'heel'; dogC.t = 0; } }
    else if (!hero.moving && dogC.t > 3 && Math.random() < dt * .35 && hd < 40) {
      for (let k = 0; k < 6; k++) { const a = Math.random() * Math.PI * 2, r = 18 + Math.random() * 22, x = hero.x + Math.cos(a) * r, y = hero.y + Math.sin(a) * r * .6;
        if (free(x, y) && !dogLegs(x, y)) { dogC.st = 'sniffGo'; dogC.sx = x; dogC.sy = y; dogC.t = 0; break; } } }
    if (dogC.st === 'sniffGo') { dogC.tx = dogC.sx; dogC.ty = dogC.sy; if (Math.hypot(dogC.tx - dogC.x, dogC.ty - dogC.y) < 2) { dogC.st = 'sniff'; dogC.t = 0; dogC.dur = 1.4 + Math.random() * 1.8; } if (hero.moving && hd > 30) dogC.st = 'heel'; }
    else if (dogC.st === 'sniff') { dogC.tx = dogC.x; dogC.ty = dogC.y; }
    else if (dogC.ahead > 1.6 && (hdx || hdy)) { dogC.st = 'ahead'; dogC.tx = hero.x + hdx * 34 + (hdx ? 0 : 10 * dogC.side); dogC.ty = hero.y + hdy * 24 + 2; }
    else { dogC.st = 'heel'; if (Math.random() < dt * .1) dogC.side = -dogC.side;
      dogC.tx = hero.x + (hdx ? -hdx * 20 : 18 * dogC.side); dogC.ty = hero.y + (hdx ? 4 : -hdy * 4 + 2); }
    }
  }
  if (!fight) return fol14DogMove(dt);   // v0.14: the smooth mover (follow14.js)
  // crossing to his other side: round his front (below his feet), never through his legs
  if ((dogC.tx - hero.x) * (dogC.x - hero.x) < 0 && Math.abs(dogC.x - hero.x) < 24 && dogC.y > hero.y - 12 && dogC.y < hero.y + 16) {
    const okW = fight ? fightFree : free, wx = hero.x + (dogC.tx > hero.x ? 6 : -6);
    for (const wy of [hero.y + 18, hero.y - 13]) if (okW(wx, wy) && okW(dogC.x, wy)) { dogC.tx = wx; dogC.ty = wy; break; } }
  const dx = dogC.tx - dogC.x, dy = dogC.ty - dogC.y, d = Math.hypot(dx, dy);
  const run = d > 26 || dogC.st === 'harry' || (keys.run && hero.moving);
  dogC.moving = d > 1.5;
  if (dogC.moving) { const sp = Math.min(d, (run ? 92 : 50) * dt), nx = dogC.x + dx / d * sp, ny = dogC.y + dy / d * sp;
    const ok = fight ? fightFree(nx, ny) : free(nx, ny);
    const ox_ = dogC.x, oy_ = dogC.y;
    if (ok) { dogC.x = nx; dogC.y = ny; } else if (fight ? fightFree(nx, dogC.y) : free(nx, dogC.y)) dogC.x = nx; else if (fight ? fightFree(dogC.x, ny) : free(dogC.x, ny)) dogC.y = ny;
    dogC.stuck = dogC.x === ox_ && dogC.y === oy_ ? (dogC.stuck || 0) + dt : 0;
    if (dogC.stuck === 0) {}
    else if (d > 60 || dogC.st === 'harry' || dogC.stuck > .4) { dogC.x += dx / d * sp; dogC.y += dy / d * sp; }   // squeeze past (never stuck; in a fight he gets to his spirit)
    if (Math.abs(dx) > .4) dogC.face = dx > 0 ? 1 : -1; dogC.ft += dt * (run ? 13 : 8); dogC.run = run; }
  else if (!fight && dogC.st !== 'sniff') dogC.face = hero.x > dogC.x ? 1 : -1;
  if (dogLegs(dogC.x, dogC.y)) {                                                            // never over his legs: the dog steps aside
    const sd = dogC.x >= hero.x ? 1 : -1, ok = fight ? fightFree : free;
    for (const [x, y] of [[hero.x + sd * 19, dogC.y], [hero.x - sd * 19, dogC.y], [dogC.x, hero.y + 17], [dogC.x, hero.y - 12]]) if (ok(x, y) && !dogLegs(x, y)) { dogC.x = x; dogC.y = y; break; } }
}
// the dog's drawn box (22 x 19 sheet, the body ~18 x 15, drawn 2 px toward his face) against the boy's legs (10 x 10 at his feet)
function dogLegs(x, y) { return boxHit(x + (dogC.face > 0 ? 2 : -2), y + 1, 18, 15, hero.x, hero.y, 10, 11); }
function dogSpot() { const [hdx] = DIRV[hero.dir];
  for (const [x, y] of [[hero.x - (hdx || 1) * 20, hero.y + 4], [hero.x + (hdx || 1) * 20, hero.y + 4], [hero.x, hero.y + 18], [hero.x, hero.y - 13]]) if (free(x, y) && !dogLegs(x, y)) return [x, y];
  return [hero.x + 20, hero.y + 4]; }
function dogNip(s) {
  const [E, C] = calmCfg(s), cy_ = s.y - s.z - 6; dogC.bark = .5; stats.dogs = (stats.dogs || 0) + 1;
  fx.push({k: 'ring', x: dogC.x + dogC.face * 8, y: dogC.y - 10, r0: 2, r1: 9, t: 0, max: .3, col: '255,250,230', w: 1});
  if (C && (s.openK > .4 || s.state === 'dazed')) {                                         // a nip: half a pip
    s.steps = Math.max(0, s.steps - 1); s.soft = .5; s.lastDrop = 1; chime(s.x, cy_, s.K.glow, 4); stats.dogNips = (stats.dogNips || 0) + 1;
    if (s.steps <= 0) { s.state = 'calm'; s.calmT = .7; stats.calmed++; if (atkTok === s) atkTok = null; hint('calm_' + s.kind, `${s.K.name} is calm.`, 2.4); } }
  else {                                                                                    // a bark: it loses the thread (an attack winding up fizzles)
    stats.dogDistracts = (stats.dogDistracts || 0) + 1;
    if (s.state === 'windup') { s.state = 'notice'; s.cd = 1.2; s.alert = .3; if (atkTok === s) { atkTok = null; tokCd = Math.max(tokCd, .6); } }
    else { s.alert = Math.max(s.alert || 0, .5); s.cd = Math.max(s.cd, .8); }
    s.vx += (s.x - dogC.x) * 2; s.vy += (s.y - dogC.y) * 1.2; }
}
function drawDogC(a, b, t, x, y, frame, flip) {
  const W_ = 22, H_ = 19, im = DOGIMG; const m = a === 'in' ? (FIGHTSC.has(scene) ? 'night' : 'day') : a;
  g.fillStyle = 'rgba(20,14,40,.3)'; g.beginPath(); g.ellipse(Math.round(x), Math.round(y) + 1, 7, 2, 0, 0, 7); g.fill();
  g.save(); g.translate(Math.round(x), Math.round(y)); if (flip) g.scale(-1, 1);
  const B = a === 'in' ? m : b;
  layer(im, m, B, a === 'in' ? 0 : t, I => g.drawImage(I, frame * W_, 0, W_, H_, -W_ / 2, -H_ + 2, W_, H_)); g.restore();
}
function dogFrame() {
  if (dogC.dead) return 7;
  if (dogC.bark > 0) return 6;
  if (dogC.st === 'sniff') return 5;
  if (dogC.st === 'sit') return 7;   // v0.14: lies down for a bit
  if (dogC.moving) return dogC.run ? 3 + (Math.floor(dogC.ft) % 2) : 1 + (Math.floor(dogC.ft) % 2);
  return 0;
}
// ---- drawing the party and the companion (merged into every scene's depth sort) ----------------------------------------------
const rcv = document.createElement('canvas'); rcv.width = 28; rcv.height = 34; const rcg = rcv.getContext('2d');
function drawMember(p, a, b, t) {
  const S_ = PARTY_SPRITES[p.id], I = PARTY_IMG[p.id], m = a === 'in' ? (FIGHTSC.has(scene) ? 'night' : SCENES[scene].room ? 'in' : 'day') : a;
  const x = Math.round(p.x) + (p.flinch > 0 ? (Math.floor(anim * 24) % 2 ? 1 : -1) : 0), y = Math.round(p.y);
  g.fillStyle = 'rgba(20,14,40,.3)'; g.beginPath(); g.ellipse(x + 2, y + 1, 7, 2, 0, 0, 7); g.fill();
  const col = p.flinch > 0 ? 0 : p.shot > 0 && S_.shoot ? S_.shoot : p.moving ? 2 + (Math.floor(p.walk) % 4) : Math.floor(anim * 1.2) % 2, W_ = S_.w, H_ = S_.h;
  rcg.clearRect(0, 0, W_, H_); rcg.globalAlpha = 1; rcg.drawImage(I[m] || I.day, col * W_, p.dir * H_, W_, H_, 0, 0, W_, H_);
  if (a !== 'in' && t > 0 && I[b]) { rcg.globalAlpha = t; rcg.drawImage(I[b], col * W_, p.dir * H_, W_, H_, 0, 0, W_, H_); rcg.globalAlpha = 1; }
  g.drawImage(rcv, 0, 0, W_, H_, x - S_.ox, y - S_.oy, W_, H_);
}
function drawRangerSitting(a, b, t) {                                                     // on the log, knees up, facing the pond
  const p = {id: 'ranger', x: rangerNpc.x, y: rangerNpc.y, dir: rangerNpc.dir, moving: false, walk: 0, shot: 0}; drawMember(p, a, b, t);
}
function actorItems(a, b, t) {
  const out = [];
  if ((dogC.on || dogC.dead) && !(dogC.wait > 0) && !SCENES[scene].room && scene !== 'house' && scene !== 'barn' && (dogC.dead ? scene === dogC.deadScene : true))
    out.push({x: dogC.x, y: dogC.y, hw: 10, hh: 16, d: () => drawDogC(a, b, t, dogC.x + (dogC.face > 0 ? 2 : -2), dogC.y, dogFrame(), dogC.face > 0)});
  if (scene !== 'house' && scene !== 'barn') for (const p of party) if (!(p.wait > 0)) out.push({x: p.x, y: p.y - (Math.abs(p.y - hero.y) < 1 ? .5 : 0), hw: 8, hh: 31, d: () => { g.globalAlpha = p.fadeIn; drawMember(p, a, b, t); g.globalAlpha = 1; }});
  if (scene === 'out' && story.dogGone) out.push({x: GRAVE[0], y: GRAVE[1], hw: 8, hh: 14, d: () => drawGrave(a, b, t)});
  if (scene === 'wild' && story.called && !story.ranger) out.push({x: rangerNpc.x, y: rangerNpc.y, hw: 8, hh: 31, d: () => drawRangerSitting(a, b, t)});
  for (const f of folkHere()) out.push({x: f.x, y: f.y, hw: 9, hh: 31, d: () => drawFolk(f, a, b, t)});
  items13(out, a, b, t);
  if (big.on && scene === big.scene) out.push({x: big.x, y: big.y, hw: 20, hh: 46, d: () => drawBig()});
  if (scene === 'wild' && Math.abs(hero.x - FK.gate[0]) < 400 && Math.abs(hero.y - FK.gate[1]) < 300) out.push({x: FK.gate[0], y: FK.gate[1] + 4, hw: 18, hh: 22, d: () => drawGate(a, b, t)});
  for (const o of arrows) out.push({x: o.x, y: o.y + 16, hw: 3, hh: 18, d: () => drawArrow(o)});
  if (SCENES[scene].fight) for (const o of out) if (o.y > hero.y && boxHit(o.x, o.y, o.hw * 2, o.hh, hero.x, hero.y, 16, 28)) o.y = hero.y - .05;   // the boy stays on top in a fight
  return out;
}
function drawArrow(o) { const x = Math.round(o.x), y = Math.round(o.y), d = Math.hypot(o.vx, o.vy) || 1, ux = o.vx / d, uy = o.vy / d;
  for (let k = 0; k < 7; k++) { g.fillStyle = k < 2 ? (o.power ? '#eaffd8' : '#f4ecdc') : '#8a5c34'; g.fillRect(Math.round(x - ux * k), Math.round(y - uy * k), 1, 1); }
  if (o.power) { g.fillStyle = 'rgba(200,255,180,.5)'; g.fillRect(x - 1, y - 1, 3, 3); } }
// generic townsfolk sprite (A.folk rows); the mushroom local is drawn from a grid
const FOLKIMG = {};
const MUSH = [['.....oooooo.....', '...ooRRRRRRoo...', '..oRRWWRRRRRRo..', '.oRRWWRRRRWWRRo.', '.oRRRRRRRRWWRRo.', 'oRRWWRRRRRRRRRRo', 'oRRRRRRWWRRRRRRo', '.ooooooooooooooo', '....oGGGGGGo....', '...oGGeGGeGGo...', '...oGGGGGGGGo...', '...oGgmmmmgGo...', '..oGGGGGGGGGGo..', '..oGgGGGGGGgGo..', '..oGGGGGGGGGGo..', '...oGGGGGGGGo...', '....oKo..oKo....', '....ooo..ooo....'],
  ['................', '.....oooooo.....', '...ooRRRRRRoo...', '..oRRWWRRRRRRo..', '.oRRWWRRRRWWRRo.', '.oRRRRRRRRWWRRo.', 'oRRWWRRRRRRRRRRo', 'oRRRRRRWWRRRRRRo', '.ooooooooooooooo', '....oGGGGGGo....', '...oGGeGGeGGo...', '...oGgmmmmgGo...', '..oGGGGGGGGGGo..', '..oGgGGGGGGgGo..', '..oGGGGGGGGGGo..', '...oGGGGGGGGo...', '....oKo..oKo....', '....ooo..ooo....']];
const MUSHC = {o: '#2a1a14', R: '#d84a3a', W: '#fbf2e0', G: '#7aa858', g: '#5a8a42', e: '#1a1418', m: '#f2c84a', K: '#3a2a20'};
const MUSHN = {o: '#0e0c18', R: '#8a3a4e', W: '#b8b6d0', G: '#4a6a62', g: '#3a5452', e: '#0e0c18', m: '#b09a5a', K: '#2a2230'};
function drawFolk(f, a, b, t) {
  const x = Math.round(f.x), y = Math.round(f.y), hop = f.hop > 0 ? -Math.round(Math.sin(f.hop / .2 * Math.PI) * 2) : 0;
  g.fillStyle = 'rgba(20,14,40,.3)'; g.beginPath(); g.ellipse(x + 1, y + 1, 6, 2, 0, 0, 7); g.fill();
  if (f.kind === 'local') { const n = NIGHTNESS[a] * (1 - t) + NIGHTNESS[b] * t, rows = MUSH[f.f], P = n > .5 ? MUSHN : MUSHC;
    rows.forEach((r, j) => [...r].forEach((c, i) => { if (c !== '.') { g.fillStyle = P[c]; g.fillRect(x - 8 + i, y - 17 + j + hop, 1, 1); } })); return; }
  const F = f.sheet2 ? A.folk2 : A.folk, FI = f.sheet2 ? FOLKIMG2 : FOLKIMG, m = a === 'in' ? 'in' : a;
  g.save(); g.translate(x, y + hop); if (f.face < 0) g.scale(-1, 1);
  if (a === 'in') g.drawImage(FI.in, f.f * F.w, f.row * F.h, F.w, F.h, -F.ox, -F.oy, F.w, F.h);
  else layer(FI, a, b, t, I => g.drawImage(I, f.f * F.w, f.row * F.h, F.w, F.h, -F.ox, -F.oy, F.w, F.h));
  g.restore();
}
function folkStep(dt) { for (const f of FOLK) { if (f.scene !== scene) continue; f.t += dt; f.f = Math.floor(f.t / f.fr) % 2; f.hop = Math.max(0, f.hop - dt);
  if (!talk.on && f.kind !== 'local' && !f.still && f.id !== 'musician' && f.id !== 'dancer') f.face = hero.x >= f.x ? 1 : -1; } }
// ---- the old east gate at the crossroads (wired shut until he is called; then it hangs open) ---------------------------------
const GATE_C = {wood: '#6e4a2e', lit: '#9a6e44', dark: '#3e2818', wire: '#8a8e96', o: '#241810', sign: '#d8cfb4'};
const GATE_N = {wood: '#4e4a68', lit: '#a29ec4', dark: '#2c2a40', wire: '#b4b8d4', o: '#100e1a', sign: '#8a86a6'};   // moonlit: rails keep a pale top edge
function drawGate15(a, b, t) {
  const n = NIGHTNESS[a] * (1 - t) + NIGHTNESS[b] * t, [gx, gy] = FK.gate, C = n > .5 ? GATE_N : GATE_C;
  const post = x => { g.fillStyle = C.o; g.fillRect(x - 2, gy - 22, 5, 24); g.fillStyle = C.lit; g.fillRect(x - 1, gy - 21, 1, 22); g.fillStyle = C.wood; g.fillRect(x, gy - 21, 2, 22); g.fillStyle = C.lit; g.fillRect(x - 1, gy - 22, 3, 1); };
  post(gx - 16); post(gx + 16);
  if (!story.called) {                                                                      // shut: three rails, a cross brace, wire round the latch
    for (const ry of [gy - 18, gy - 11, gy - 4]) { g.fillStyle = C.o; g.fillRect(gx - 14, ry - 1, 29, 4); g.fillStyle = C.lit; g.fillRect(gx - 14, ry, 29, 1); g.fillStyle = C.wood; g.fillRect(gx - 14, ry + 1, 29, 1); }
    g.fillStyle = C.dark; for (let k = 0; k < 26; k++) g.fillRect(gx - 13 + k, gy - 4 - Math.round(k * .55), 2, 1);
    g.fillStyle = C.wire; for (let k = 0; k < 5; k++) g.fillRect(gx + 11 + (k % 2), gy - 15 + k * 2, 3, 1);
    g.fillStyle = C.sign; g.fillRect(gx - 5, gy - 16, 10, 7); g.fillStyle = C.o; g.fillRect(gx - 5, gy - 16, 10, 1); g.fillRect(gx - 5, gy - 10, 10, 1);
  } else {                                                                                  // open: the gate swung back toward you off the left post, rails seen at a slant
    for (const ry of [gy - 18, gy - 11, gy - 4]) for (let k = 0; k < 16; k++) { const x = gx - 15 - k, y = ry + Math.round(k * .5);
      g.fillStyle = C.o; g.fillRect(x, y - 1, 1, 4); g.fillStyle = C.lit; g.fillRect(x, y, 1, 1); g.fillStyle = C.wood; g.fillRect(x, y + 1, 1, 1); }
    g.fillStyle = C.o; g.fillRect(gx - 33, gy - 19 + 8, 3, 19); g.fillStyle = C.lit; g.fillRect(gx - 32, gy - 18 + 8, 1, 17);           // the gate's free end
    g.fillStyle = C.wire; g.fillRect(gx - 31, gy - 12, 2, 1); g.fillRect(gx - 30, gy - 11, 1, 2);                                         // the cut wire, hanging
  }
}
// ---- the dog's last moment: a big spirit out of the trees, the dog in the way, a fade, a quiet line ------------------------
const big = {on: false, scene: 'wild', x: 0, y: 0, z: 0, k: 0, wind: 0, break: 0};
const BIGG = half(['....aa.......', '.....aa......', '......aLLLLLL', '....LLLWWWWWW', '...LWWWWWWWWW', '..LWWWWWWWWWW', '..LWWeeWWWWWW', '..LWWeeWWWWWW', '..LWWWWWWWWWW', '..LWWWWWWWWWW', '.LWWWWWWWWWWW', 'LWWWWWWWWWWWW', 'LWWWWWWWWWWWW', 'LWWWWWWWWWWWW', '.LWWWWWWWWWWW', '.LWWWWWWWWWWW', '..LWWWWLWWWLW', '..LWWL.LWL.LW', '..MLL..ML..ML', '...M....M...M']);
const BIGC = {W: '#2c2440', L: '#4a3e6a', M: '#1a1428', e: '#f0d0ff', a: '#6a5a94'};
function drawBig() {
  if (big.k <= 0) return;
  const s = 2, w = BIGG[0].length, h = BIGG.length, x0 = Math.round(big.x - w * s / 2), y0 = Math.round(big.y - big.z - h * s), al = Math.min(1, big.k);
  g.fillStyle = `rgba(10,6,20,${(.35 * al).toFixed(2)})`; g.beginPath(); g.ellipse(Math.round(big.x), Math.round(big.y) + 1, 18, 4, 0, 0, 7); g.fill();
  g.globalAlpha = al * (big.break > 0 ? Math.max(0, 1 - big.break) : 1);
  BIGG.forEach((r, j) => [...r].forEach((c, i) => { if (c === '.' || !BIGC[c]) return; g.fillStyle = c === 'e' && big.wind > 0 ? '#ffffff' : BIGC[c]; g.fillRect(x0 + i * s, y0 + j * s + Math.round(Math.sin(anim * 3 + i * .3) * (j > h - 4 ? 1 : 0)), s, s); }));
  if (big.wind > 0) stepGlow(big.x, big.y - big.z - h, 14 + big.wind * 10, 12 + big.wind * 8, '200,170,255', .1 + big.wind * .12);
  g.globalAlpha = 1;
}
// a tiny cutscene runner: timed steps; the boy's input is off while it plays
let cut = null;
function runCut(steps) { cut = {t: 0, steps: steps.map(s => ({...s, done: false}))}; }
function cutStep(dt) {
  if (!cut) return false; cut.t += dt;
  for (const s of cut.steps) if (!s.done && cut.t >= s.at) { s.done = true; s.fn && s.fn(); }
  for (const s of cut.steps) if (s.during && cut.t >= s.at && cut.t < s.at + s.dur) s.during((cut.t - s.at) / s.dur, dt);
  if (cut.steps.every(s => s.done && (!s.during || cut.t >= s.at + s.dur))) cut = null;
  return true;
}
let vignette = 0, blackout = 0, cardText = '', cardDim = 0;   // cardDim: a card over the scene, dimmed, lit in the middle (never a black screen)
function dogDeathBeat() {
  // where: the crossroads, on the way home, once the haven and the stones are both done
  const hx = hero.x, hy = hero.y; big.on = true; big.scene = 'wild'; big.k = 0; big.break = 0; big.wind = 0;
  const side = free(hx + 90, hy - 30) ? 1 : -1; big.x = hx + side * 90; big.y = hy - 30; big.z = 6;
  hero.moving = false; dogC.st = 'cut';
  runCut([
    {at: 0, dur: 1.4, during: k => { vignette = k * .55; }},
    {at: .6, fn: () => { say('The air goes cold.', 2.4); dogC.bark = 1.2; dogC.face = side; }},
    {at: 1.2, dur: 1.6, during: (k, dt) => { big.k = k; big.z = 6 + k * 4; }},
    {at: 2.8, dur: 1.6, during: (k, dt) => { big.x += (hx + side * 34 - big.x) * Math.min(1, dt * 2.2); big.y += (hy - 4 - big.y) * Math.min(1, dt * 2.2); hero.dir = dir8(big.x - hero.x, big.y - hero.y); }},
    {at: 4.4, dur: .9, during: k => { big.wind = k; shakeT = Math.max(shakeT, .04); }},
    {at: 4.5, dur: .7, during: (k, dt) => { dogC.x += (hx + side * 20 - dogC.x) * Math.min(1, dt * 9); dogC.y += (hy + 1 - dogC.y) * Math.min(1, dt * 9); dogC.face = side; dogC.moving = true; dogC.run = true; dogC.ft += dt * 14; }},
    {at: 5.25, fn: () => { dogC.moving = false; dogC.bark = .6; }},
    {at: 5.35, fn: () => { big.wind = 0; flashT = .35; shakeT = .45; hitstop = .12; dogC.x = hx + side * 19; dogC.y = hy + 2;
      for (let i = 0; i < 30; i++) { const a = i / 30 * Math.PI * 2; puff(big.x - side * 10, big.y - 18, Math.cos(a) * 80, Math.sin(a) * 50, i % 2 ? 'rgba(200,170,255,A)' : 'rgba(255,255,255,A)', 0, 0, 1.1, 1); } }},
    {at: 5.5, dur: 1.6, during: k => { big.break = k; }},
    {at: 6.1, fn: () => { dogC.dead = true; dogC.deadScene = 'wild'; dogC.on = false; }},
    {at: 7.2, fn: () => { big.on = false; }},
    {at: 7.8, fn: () => say2([['boy', 'He stood in front of you.'], ['boy', 'He doesn\'t get up.']])},
    {at: 8.0, dur: .1, during: () => { if (convo) cut.t = 8.0; }},                        // wait for the lines
    {at: 8.4, fn: () => { talkClose(); sayEl && sayEl.classList.remove('on'); document.body.classList.add('carding'); }},
    {at: 8.4, dur: 2.2, during: k => { blackout = k; vignette = .55 * (1 - k); }},
    {at: 10.6, fn: () => { dogC.dead = false; beat('dogGone'); hour = 18.9; scene = 'out'; hero.x = GRAVE[0] - 20; hero.y = GRAVE[1] + 4; hero.dir = 3; unstick(); pending = null; parts.length = 0; uiSync(); fit(); snapCam(); cardDim = 1; vignette = 0; }},
    {at: 10.7, dur: 1.2, during: k => { blackout = 1 - k; }},
    {at: 11.2, fn: () => { cardText = 'You carried him home.'; }},
    {at: 14.4, fn: () => { cardText = ''; }},
    {at: 14.8, dur: 2.2, during: k => { cardDim = 1 - k; blackout = 0; }},
    {at: 17.1, fn: () => { blackout = 0; vignette = 0; cardDim = 0; document.body.classList.remove('carding'); say('The yard is very quiet.', 3.6); }},
  ]);
}
// the empty house, the dream, the call
function emptyBeat() {
  say2([['boy', 'Grandma?'], ['boy', 'Her shawl is on the hook. Her boots are by the door. The kettle is cold.'], ['boy', 'She isn\'t here.']], () => beat('empty'));
}
function dreamBeat() {
  runCut([
    {at: 0, fn: () => { talkClose(); sayEl && sayEl.classList.remove('on'); document.body.classList.add('carding'); }},
    {at: 0, dur: 1.6, during: k => { cardDim = k; }},
    {at: .9, fn: () => { hour = 23.2; }},
    {at: 2.2, fn: () => { cardText = '...still awake?'; }},
    {at: 5.6, fn: () => { cardText = ''; }},
    {at: 6.9, fn: () => { cardText = 'Past the old gate, the water is very still.'; }},
    {at: 10.6, fn: () => { cardText = ''; }},
    {at: 11.9, fn: () => { hour = 6.9; beat('called'); }},
    {at: 11.5, dur: .4, during: k => { blackout = k; }},
    {at: 12.0, dur: 1.8, during: k => { blackout = 1 - k; cardDim = 1 - k; if (k > .5) document.body.classList.remove('carding'); }},
    {at: 13.9, fn: () => { blackout = 0; cardDim = 0; document.body.classList.remove('carding'); say('Morning. The house is still empty.', 3.4); }}]);
}
// ---- beats fired by entering scenes, and by flags changing --------------------------------------------------------------------
function sceneEntered(from) {
  questSync();
  if (scene === 'out' && story.granGone && !story.sawEmpty && from === 'wild') say('The porch lamp is lit, the way she always leaves it.', 3.4);
  if (scene === 'house' && story.granGone && !story.sawEmpty) setTimeout(() => { if (scene === 'house') emptyBeat(); }, 500);
  // v0.14: no arrival plate for the haven (it is just more of the same world); the quest line says where the grocer is
  if (scene === 'sacral' && !story.sacral) { beat('sacral'); setTimeout(() => say('The Old Square. Lanterns on every string, music from somewhere.', 3.4), 500); }
  sceneEntered13(from);
  if (scene === 'hear') setHearSpirits();
  if (scene === 'dungeon' && from !== 'dungeon') setD1Spirits();
  if (scene !== 'title') saveGame('scene');
}
// ---- the haven: the grocer takes the eggs; the townsfolk point at the stones ---------------------------------------------------
NPC_LINES.vendorEggs = [['vendor', 'Ah, Grandma\'s eggs! Lovely. Tell her ta from me.'], ['vendor', 'Tell her the plums are in, and I\'ve put a jar aside.']];
// ---- the hearing ruin's first room: spirits you hear before you see -----------------------------------------------------------
Object.assign(SPIRIT_KINDS, {
  hush: {name: 'Hush', hp: 4, r: 6, speed: 34, notice: 120, range: 44, keep: 24, wind: .6, recover: .8, cool: 1.2, attack: 'lunge', lunge: 170, float: 6,
    grid: half(['.....L', '...LLW', '..LWWW', '.LWWWW', '.LWeWW', 'LWWeWW', 'LWWWWW', 'LWcWWW', '.LWWWW', '.LWWWW', '..LWLW', '..L.LW', '...M.M']),
    col: {W: '#f6eefc', L: '#d0b4f0', M: '#9a78d0', O: '#3a2460', e: '#241840', m: '#6a4a9a', a: '#e0c8ff'}, glow: [214, 180, 255]},
  echo: {name: 'Echo', hp: 4, r: 7, speed: 24, notice: 130, range: 110, keep: 66, wind: .6, recover: .8, cool: 1.8, attack: 'orb', float: 8,
    grid: half(['..aa...', '...aLLL', '..LWWWW', '.LWWWWW', '.LWeWWW', '.LWeWWW', '.LWWWWm', '..LWWWW', 'LLLWWWW', '..LWWWW', '..LWWWW', '..MLWWW', '...M.LW', '......M']),
    col: {W: '#fff0f6', L: '#f8b4d4', M: '#d06a9a', O: '#5a1c3c', e: '#3a1028', m: '#9a3a66', a: '#ffd0e4'}, glow: [255, 170, 210]}});
ENCOUNTERS.hearing = {...ENCOUNTERS.spiritWood, kinds: {hush: {steps: 6, open: 2.6, guard: 1.1, guardRule: 'bounce'}, echo: {steps: 7, open: 2.9, guard: 1.2, guardRule: 'bounce'}}};
const HEAR_HOMES = HEAR.homes;                                                                // [['hush', x, y], ['echo', x, y]]
let spiritsD1 = spirits, spiritsHear = null;
function makeHear() { return HEAR_HOMES.map(([k, x, y], i) => ({kind: k, K: SPIRIT_KINDS[k], i, x, y, hx: x, hy: y, z: SPIRIT_KINDS[k].float, vx: 0, vy: 0,
  state: 'idle', t: Math.random() * 2, hp: 4, mood: .35, calmK: 0, flash: 0, face: 1, tx: x, ty: y, cd: 1, shot: 0, bob: i * 2, orbOut: false, alt: 0, enc: 'hearing', steps_: [], seen: 0})).map(calmInit); }
function setHearSpirits() { if (!spiritsHear || (story.d2room1 && spiritsHear.some(s => s.state !== 'calm'))) { spiritsHear = makeHear(); if (story.d2room1) spiritsHear.forEach(s => { s.state = 'calm'; s.calmK = 1; s.orbOut = true; }); }
  spirits = spiritsHear; FIRE_ = [HEAR.c[0], HEAR.c[1]]; orbs.length = 0; shots.length = 0; arrows.length = 0; hearts = HMAX; atkTok = null; placeCompanions(true); }
function setD1Spirits() { if (spirits === spiritsHear) spirits = spiritsD1; FIRE_ = DG_.fire; arrows.length = 0; }
const hearWalk = (x, y) => { if (!(x > 6 && x < HEAR.w - 6 && y > 12 && y < HEAR.h - 2)) return false; return !HEAR.block.some(p => inPoly(x, y, p)); };
const inPondH = (x, y) => ((x - HEAR.pond[0]) / HEAR.pond[2]) ** 2 + ((y - HEAR.pond[1]) / HEAR.pond[3]) ** 2 < 1;
function hearClear(x, y) { return ((x - HEAR.c[0]) / HEAR.c[2]) ** 2 + ((y - HEAR.c[1]) / HEAR.c[3]) ** 2 < 1; }   // where spirits may float (over the pond too)
const ripples = [], steps = [];
let hearDone = false;
function hearStep(dt) {
  // where each unseen spirit is: rings on the still pond under it, little pale footfalls on the stone, a soft panned patter
  for (const s of spirits) { if (s.state === 'calm') continue;
    s.rt = (s.rt || 0) - dt; s.ft = (s.ft || 0) - dt;
    if (inPondH(s.x, s.y) && s.rt <= 0) { s.rt = .55; ripples.push({x: s.x, y: s.y + 1, t: 0, max: 1.6}); }
    if (!inPondH(s.x, s.y) && s.ft <= 0 && Math.hypot(s.vx, s.vy) + (s.state === 'notice' ? 20 : 0) > 4) { s.ft = .32; s.side = !s.side; steps.push({x: s.x + (s.side ? -2 : 2), y: s.y + 1, t: 0, max: 1.4, c: s.K.glow});
      sfx.patter && sfx.patter((s.x - hero.x) / 160, Math.max(0, 1 - Math.hypot(s.x - hero.x, s.y - hero.y) / 200)); }
    const d = Math.hypot(s.x - hero.x, s.y - hero.y), vis = d < 30 || s.state === 'windup' || s.state === 'attack' || s.state === 'dazed' || s.flash > 0 || s.soft > 0 || slip.k > .3 ? 1 : 0;
    s.seen += (vis - s.seen) * Math.min(1, dt * (vis ? 8 : 2.5)); }
  for (const s of spirits) if (s.state === 'calm') s.seen = Math.min(1, (s.seen || 0) + dt * 2);
  for (const L of [ripples, steps]) for (let i = L.length - 1; i >= 0; i--) { L[i].t += dt; if (L[i].t > L[i].max) L.splice(i, 1); }
  if (!story.d2room1 && spirits.every(s => s.state === 'calm')) { beat('d2room1'); setTimeout(() => say2([['boy', 'The ruin goes quiet. Somewhere further down, water drips.'], ['boy', 'Behind the falls of roots at the back, a stair goes on down.']]), 1200); }
}
// the patter: a tiny panned tick (WebAudio), quieter with distance; the volume setting scales it
// v0.14: no sound effects: the patter is the sound ring only
function drawHear(cx, cy) {
  const R = img.hear;
  g.fillStyle = '#07060c'; g.fillRect(0, 0, W, H); g.setTransform(1, 0, 0, 1, -cx, -cy);
  g.drawImage(R.bg, 0, 0);
  // the pond: a slow shimmer row, then the rings
  const [px, py, rx, ry] = HEAR.pond;
  for (let k = 0; k < 3; k++) { const yy = Math.round(py - ry * .5 + k * ry * .5 + Math.sin(anim * .7 + k) * 2); g.fillStyle = 'rgba(190,160,255,.09)'; g.fillRect(Math.round(px - rx * .6 + Math.sin(anim * .4 + k * 2) * 6), yy, Math.round(rx * .5), 1); }
  for (const r of ripples) { const k = r.t / r.max; g.strokeStyle = `rgba(214,190,255,${(.55 * (1 - k)).toFixed(2)})`; g.lineWidth = 1;
    for (const m of [1, .55]) { g.beginPath(); g.ellipse(Math.round(r.x) + .5, Math.round(r.y) + .5, 2 + k * 16 * m, 1 + k * 6 * m, 0, 0, 7); g.stroke(); } }
  for (const s of steps) { const k = 1 - s.t / s.max; g.fillStyle = `rgba(${s.c.join(',')},${(.6 * k).toFixed(2)})`; g.fillRect(Math.round(s.x), Math.round(s.y), 2, 1); g.fillRect(Math.round(s.x), Math.round(s.y) - 1, 1, 1); }
  // glowing mushrooms: teal and pink, stepped pulse
  HEAR.mush.forEach(([x, y, c], i) => { const p = Math.sin(anim * 1.6 + i * 1.3) > .4 ? 1 : 0; stepGlow(x, y - 3, 9, 7, c ? '255,120,200' : '90,255,220', .09 + .04 * p); });
  HEAR.glyph.forEach(([x, y], i) => { if ((i + Math.floor(anim * 3)) % 9 === 0) { g.fillStyle = 'rgba(170,160,255,.5)'; g.fillRect(x, y, 1, 1); } });
  const items = [heroItem({night: sheet.night}, 'night', 'night', 0, [])];
  for (const s of spirits) items.push({x: s.x, y: s.y, hw: 11, hh: 24 + s.z, d: () => { const a0 = g.globalAlpha, q0 = pipQ.length; g.globalAlpha = Math.max(0, Math.min(1, s.seen)); if (s.seen > .02) drawSpirit(s); g.globalAlpha = a0; if (s.seen < .7) pipQ.length = q0; }});   // unseen: no mood pips either
  for (const o of orbs) if (!o.taken) items.push({x: o.x, y: o.y, hw: 4, hh: 10, d: () => drawOrb(o)});
  for (const o of shots) items.push({x: o.x, y: o.y, hw: 4, hh: 14, d: () => drawShot(o)});
  drawSorted(items, HEAR.occl, {in: R.atlas}, 'in', 'in', 0);
  drawParts(); drawFx();
  wisps.forEach(f => { const k = Math.max(0, Math.sin(anim * 1.2 + f.p * 3)); if (k > .2) { g.fillStyle = f.c ? `rgba(200,170,255,${(k * .6).toFixed(2)})` : `rgba(110,255,220,${(k * .5).toFixed(2)})`; g.fillRect(Math.floor((f.x * 1.3) % HEAR.w), Math.floor((f.y * 1.1) % HEAR.h), 1, 1); } });
  g.setTransform(1, 0, 0, 1, 0, 0);
}
// ---- the outland zones and the lantern town: one drawer --------------------------------------------------------------------
const RAIN = Array.from({length: 120}, () => ({x: Math.random() * 640, y: Math.random() * 480, v: 160 + Math.random() * 60, l: 4 + Math.floor(Math.random() * 4)}));
const CRIT = {wood: [{x: 150, y: 250, k: 'hop', t: 0, hx: 150, hy: 250}, {x: 420, y: 210, k: 'hop', t: 1, hx: 420, hy: 210}, {x: 560, y: 198, k: 'bug', t: 0, hx: 560, hy: 198}],
  fork: [{x: 420, y: 300, k: 'hop', t: 0, hx: 420, hy: 300}], pond: [{x: 300, y: 330, k: 'frog', t: 0, hx: 300, hy: 330}, {x: 500, y: 380, k: 'frog', t: 2, hx: 500, hy: 380}]};
const HOP = [['.o..o.', 'oWooWo', 'oWWWWo', 'oWeWeo', '.oWWo.', 'oWWWWo', '.oooo.'], ['......', '.o..o.', 'oWooWo', 'oWWWWo', 'oWeWeo', 'oWWWWWo', '.ooooo.']];
const FROG = [['.oo.oo.', 'oGeoGeo', 'oGGGGGo', 'oLLLLLo', '.ooooo.'], ['.oo.oo.', 'oGeoGeo', 'oGGGGGo', 'oLLLLLLo', 'o.ooo.o']];
function critStep(dt) { for (const c of CRIT[scene] || []) { c.t += dt;
  const d = Math.hypot(hero.x - c.x, hero.y - c.y);
  if (d < 28 || (dogC.on && Math.hypot(dogC.x - c.x, dogC.y - c.y) < 22)) { const a = Math.atan2(c.y - hero.y, c.x - hero.x); c.vx = Math.cos(a) * 60; c.vy = Math.sin(a) * 30; c.jump = .3; }
  if (c.jump > 0) { c.jump -= dt; const nx = c.x + c.vx * dt, ny = c.y + c.vy * dt; if (free(nx, ny)) { c.x = nx; c.y = ny; } }
  else if (Math.hypot(c.hx - c.x, c.hy - c.y) > 50 && Math.random() < dt) { c.jump = .3; c.vx = (c.hx - c.x) * .8; c.vy = (c.hy - c.y) * .8; }
  else if (Math.random() < dt * .4) { c.jump = .25; c.vx = (Math.random() - .5) * 60; c.vy = (Math.random() - .5) * 30; } } }
function drawCrit(c, n) {
  const x = Math.round(c.x), y = Math.round(c.y), z = c.jump > 0 ? Math.round(Math.sin(c.jump / .3 * Math.PI) * 4) : 0;
  if (c.k === 'bug') { const k = Math.sin(anim * 10 + c.t) > 0; g.fillStyle = n > .5 ? '#c0ff90' : '#2a2030'; g.fillRect(x + Math.round(Math.sin(anim + c.t) * 10), y - 12 + Math.round(Math.sin(anim * 2.3) * 3), k ? 2 : 1, 1); return; }
  g.fillStyle = 'rgba(20,14,40,.28)'; g.fillRect(x - 3, y, 6, 1);
  const rows = c.k === 'frog' ? FROG[z ? 1 : 0] : HOP[z ? 1 : 0], P = c.k === 'frog' ? {o: '#1a2a14', G: n > .5 ? '#4a7a5a' : '#6aae3a', L: n > .5 ? '#8aa088' : '#c8e08a', e: '#0e0c10'} : {o: '#2a1a24', W: n > .5 ? '#9a94c0' : '#e8dcc8', e: '#1a1018'};
  rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== '.') { g.fillStyle = P[ch]; g.fillRect(x - 3 + i, y - rows.length - z + j, 1, 1); } }));
}
function zoneStep(dt) { critStep(dt); if (scene === 'pond') for (const r of RAIN) { r.y += r.v * dt; r.x -= r.v * .12 * dt; if (r.y > 480) { r.y = -8; r.x = Math.random() * 680; } } }
function drawZone(a, b, t, n, cx, cy) {
  const Z = A[scene], I = img[scene];
  layer(I.bg, a, b, t, im => g.drawImage(im, cx, cy, W, H, 0, 0, W, H));
  g.setTransform(1, 0, 0, 1, -cx, -cy);
  if (false) { const [lx, ly] = RANGER_SPOT; g.fillStyle = '#5a4a30'; g.fillRect(lx + 22, ly - 5, 6, 5); g.fillStyle = '#7a6440'; g.fillRect(lx + 22, ly - 5, 6, 1); }
  if (scene === 'out') {}
  const lights = Z.lights ? Z.lights.map(([lx, ly, r, amt]) => [lx, ly, n * amt * .6 * Math.max(0, 1 - Math.hypot(hero.x - lx, hero.y - 12 - ly) / (r * 1.1))]).filter(l => l[2] > .02) : [];
  const items = [heroItem(sheet, a, b, t, lights)];
  for (const c of CRIT[scene] || []) items.push({x: c.x, y: c.y, hw: 4, hh: 8, d: () => drawCrit(c, n)});
  if (scene === 'pond' && !story.ranger && !story.called) {}                                // he is not there yet
  coolK = SCENES[scene].town && n > .3 ? .3 * Math.min(1, (n - .3) / .7) + .06 : 0; hvN = n;
  drawSorted(items, Z.occl, I.atlas, a, b, t); coolK = 0;
  drawParts(); drawFx();
  if (scene === 'wood' && !story.bell) { const [x, y] = A.wood.nook; if (Math.hypot(hero.x - x, hero.y - y) < 46 && Math.sin(anim * 3) > .6) { g.fillStyle = '#fff4c0'; g.fillRect(x - 8, y - 6, 1, 1); g.fillRect(x - 9, y - 6, 3, 1); g.fillRect(x - 8, y - 7, 1, 3); } }
  if (SCENES[scene].town) townOver(a, b, t, n);
  if (n > .45) { const ff = scene === 'wood' ? 1 : .6; flies.forEach((f, i) => { if (i % 3 && ff < 1) return; const fx_ = (f.x * 1.33 + (scene === 'pond' ? 80 : 0)) % Z.w, fy_ = (f.y * 1.4) % Z.h;
      const k = Math.max(0, Math.sin(anim * 2 + f.p * 3)) * (n - .45) * 1.8; if (k > .05) { g.fillStyle = `rgba(214,255,140,${k.toFixed(2)})`; g.fillRect(Math.floor(fx_ + Math.sin(anim * .5 + f.v) * 6), Math.floor(fy_), 1, 1); glow(fx_ + .5, fy_ + .5, 4, 'rgba(190,255,120,A)', k * .3); } }); }
  if (scene === 'wood' && n > .3) [[120, 150], [124, 152], [360, 170], [520, 226], [300, 254]].forEach(([x, y], i) => stepGlow(x + 1, y - 2, 5, 3, '200,160,255', (.06 + .03 * (Math.sin(anim * 2 + i) > .5)) * n));
  if (scene === 'pond') { HEAR && A.pond.glyph.forEach(([x, y], i) => { if (!story.d2room1 && (i + Math.floor(anim * 4)) % 7 === 0) { g.fillStyle = 'rgba(200,190,255,.75)'; g.fillRect(x, y, 1, 1); } });
    g.fillStyle = n > .5 ? 'rgba(170,190,230,.35)' : 'rgba(220,240,255,.45)'; for (const r of RAIN) { if (r.x < cx - 4 || r.x > cx + W + 4 || r.y < cy - 8 || r.y > cy + H) continue; g.fillRect(Math.round(r.x), Math.round(r.y), 1, r.l); }
    for (let i = 0; i < 6; i++) { const rx = (i * 97 + Math.floor(anim * 3) * 53) % 640, ry = (i * 61 + Math.floor(anim * 3) * 37) % 480; if (A.pond.water && A.pond.water[(ry >> 2) * (640 >> 2) + (rx >> 2)] === '1') { const k = (anim * 3) % 1; g.strokeStyle = `rgba(230,255,250,${(.5 * (1 - k)).toFixed(2)})`; g.beginPath(); g.ellipse(rx + .5, ry + .5, 1 + k * 4, .5 + k * 1.6, 0, 0, 7); g.stroke(); } } }
  placeTalk(cx, cy);
  for (const f of folkHere()) if (f.bang > 0) drawBang(Math.round(f.x), Math.round(f.y) - 40, f.bang);
  g.setTransform(1, 0, 0, 1, 0, 0);
  if (scene === 'pond') { g.fillStyle = `rgba(40,70,110,${(.08 + .06 * n).toFixed(2)})`; g.fillRect(0, 0, W, H); }
  motes.forEach(m => { m.x = (m.x + m.s * .12) % W; const y = m.y + Math.sin(anim * .7 + m.p) * 3; const al = .25 + .2 * Math.sin(anim * 1.3 + m.p);
    g.fillStyle = n > .5 ? `rgba(200,215,255,${(al * .6).toFixed(2)})` : `rgba(255,232,180,${al.toFixed(2)})`; if (scene !== 'pond') g.fillRect(Math.floor(m.x), Math.floor(y), 1, 1); });
}
// the town's night life: string lights over the square, window glows, lantern flicker, the bar's neon sign
function townOver(a, b, t, n) {
  const T = TOWN, on = Math.max(.35, n);
  (T.strings || []).forEach(([x0, y0, x1, y1, sag], si) => { const len = Math.hypot(x1 - x0, y1 - y0), N = Math.floor(len / 7);
    for (let i = 1; i < N; i++) { const k = i / N, x = Math.round(x0 + (x1 - x0) * k), y = Math.round(y0 + (y1 - y0) * k + Math.sin(k * Math.PI) * sag);
      const c = ['255,214,120', '255,140,170', '160,220,255', '200,255,160'][(i + si) % 4], fk = .65 + .35 * Math.sin(anim * 2 + i * 1.3 + si);
      g.fillStyle = `rgba(${c},${(on * fk).toFixed(2)})`; g.fillRect(x, y, 1, 2); if (n > .3) stepGlow(x, y + 1, 4, 3, c, .1 * on * fk); } });
  if (n > .3) (T.emit || []).forEach(([x, y], i) => { const fk = Math.sin(anim * (3 + i % 3) + i * 1.7) > .6 ? 1 : 0; stepGlow(x, y, 6, 5, '255,196,120', (.07 + .04 * fk) * n); });
  const [nx, ny] = T.neon, blink = Math.sin(anim * 1.3) > -.85 ? 1 : .3; stepGlow(nx, ny, 22, 9, '255,90,200', (.08 + .1 * n) * blink); stepGlow(nx, ny, 12, 5, '120,230,255', (.05 + .07 * n) * blink);
}
// ---- the bar and the curio shop: lit rooms (one 'in' light, a few live glows) ------------------------------------------------
function drawRoom2(cx, cy) {
  const R = img[scene], D_ = A[scene];
  g.fillStyle = '#06050a'; g.fillRect(0, 0, W, H); g.setTransform(1, 0, 0, 1, -cx, -cy);
  g.drawImage(R.bg, 0, 0);
  const fl = .82 + .18 * Math.sin(anim * 9.1) * Math.sin(anim * 5.3 + 1);
  (D_.lights || []).forEach(([x, y, r, k]) => glow(x, y, r, 'rgba(255,190,110,A)', k * .3 * fl));
  if (scene === 'bar') { (D_.fairy || []).forEach(([x, y], i) => { const c = ['255,214,120', '255,120,170', '140,220,255', '190,255,150'][i % 4], k = .6 + .4 * Math.sin(anim * 2.4 + i * 1.7);
      g.fillStyle = `rgba(${c},${k.toFixed(2)})`; g.fillRect(x, y, 1, 1); glow(x + .5, y + .5, 4, `rgba(${c},A)`, .25 * k); });
    const [sx, sy] = D_.spot; glow(sx, sy - 14, 34, 'rgba(255,220,150,A)', .16); glow(D_.neon[0], D_.neon[1], 26, 'rgba(255,80,190,A)', .22 * (Math.sin(anim * 1.3) > -.85 ? 1 : .4));
    if (Math.floor(anim * 2) % 2) { const m = FOLK.find(f => f.id === 'musician'); const nx = m.x + 8 + Math.round(Math.sin(anim * 3) * 2), ny = m.y - 36 - Math.round((anim * 12) % 12);
      g.fillStyle = 'rgba(255,240,210,.85)'; g.fillRect(nx, ny, 1, 3); g.fillRect(nx + 1, ny, 2, 1); g.fillRect(nx - 1, ny + 3, 2, 1); } }
  const near = (D_.lights || []).map(([x, y, r, k]) => [x, y, k * .5 * fl * Math.max(0, 1 - Math.hypot(hero.x - x, hero.y - 16 - y) / (r * 1.2))]);
  const items = [heroItem({in: sheet.in}, 'in', 'in', 0, near)];
  drawSorted(items, D_.occl, {in: R.atlas}, 'in', 'in', 0);
  drawParts(); placeTalk(cx, cy);
  g.setTransform(1, 0, 0, 1, 0, 0);
}
// ---- one update for everything new; returns true when the boy must stand still (a talk or a scripted moment) -------------
function storyUpdate(rdt, dt) {
  savedFlash = Math.max(0, savedFlash - rdt);
  if (uiOpen()) return true;
  if (cutStep(dt)) { convoStep(rdt); return true; }
  if (convoStep(rdt)) return true;
  // Enter: whatever is nearest (a door under his feet wins; the haven and the ranch keep their own talkers)
  if (((keys.a && !aWas) || aTap) && !pending && !talk.on) {
    const d = doorAt(); const q = interactNear();
    if (q && !(d && d.kind === 'press')) { q.act(); aTap = false; aWas = true; return true; }
  }
  return false;
}
function storyAfter(dt) {
  talkMoveStep(dt);
  if (!talk.on && !convo && sayQ && !cut) { const q = sayQ; sayQ = null; say(q[0], q[1]); }
  if (dogC.on || dogC.dead) dogStep(dt);
  folkStep(dt); partyStep(dt); arrowsStep(dt);
  if (lastTargetT > 0) lastTargetT -= dt;
  if (isZone(scene) || scene === 'sacral') zoneStep(dt);
  if (scene === 'wild') wlStep(dt);
  if (scene === 'ambush') ambStep(dt);
  if (scene === 'hear2') h2Step(dt);
  if (scene === 'hear') hearStep(dt);
  story13After(dt);
  if (scene === 'dungeon' && story.dungeon1Done && !story.d1beat) { story.d1beat = true; beat('d1'); }
  // the hall line in the haven, once (so the quest can point at the stones)
  if (scene === 'haven' && story.haven1) story.saidHall = true;
}
function storyOverlay() {
  if (vignette > 0) { const gr = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .25, W / 2, H / 2, Math.max(W, H) * .7);
    gr.addColorStop(0, 'rgba(8,4,20,0)'); gr.addColorStop(1, `rgba(8,4,20,${vignette.toFixed(3)})`); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
  if (cardDim > 0) {                                                                        // a dim lit scene behind the card: dark edges, a soft pool of light in the middle
    const k = Math.min(1, cardDim), gr = g.createRadialGradient(W / 2, H * .5, Math.min(W, H) * .08, W / 2, H * .5, Math.max(W, H) * .62);
    gr.addColorStop(0, `rgba(10,8,22,${(.42 * k).toFixed(3)})`); gr.addColorStop(.55, `rgba(8,6,18,${(.7 * k).toFixed(3)})`); gr.addColorStop(1, `rgba(4,3,8,${(.94 * k).toFixed(3)})`);
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
  if (blackout > 0) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = `rgba(4,3,8,${Math.min(1, blackout).toFixed(3)})`; g.fillRect(0, 0, W, H); }
  if (cardText && cardEl.textContent !== cardText) cardEl.textContent = cardText; cardEl.classList.toggle('on', !!cardText);   // the old line stays while it fades out
  savedEl.classList.toggle('on', savedFlash > 0);
}
const cardEl = document.getElementById('card'), savedEl = document.getElementById('saved');

// the little grave by the kennel (after the dog's beat): a mound, a stick, his collar
function drawGrave(a, b, t) {
  const n = NIGHTNESS[a] * (1 - t) + NIGHTNESS[b] * t, [x, y] = GRAVE, dk = n > .5;
  const C = dk ? {m: '#3a3448', l: '#4e4660', s: '#4a3a3a', c: '#7a3a4a', o: '#1a1420'} : {m: '#6a4a2e', l: '#8a643c', s: '#7a5434', c: '#c8443a', o: '#2a1a12'};
  g.fillStyle = C.o; g.fillRect(x - 8, y - 3, 17, 4); g.fillStyle = C.m; g.fillRect(x - 7, y - 3, 15, 3); g.fillStyle = C.l; g.fillRect(x - 5, y - 4, 10, 1);
  g.fillStyle = C.o; g.fillRect(x + 4, y - 15, 3, 12); g.fillStyle = C.s; g.fillRect(x + 5, y - 14, 1, 11);
  g.fillStyle = C.c; g.fillRect(x + 3, y - 11, 5, 2); g.fillStyle = dk ? '#b8a060' : '#f2c848'; g.fillRect(x + 7, y - 10, 1, 1);
  g.fillStyle = dk ? '#8a7aa0' : '#f6f2e2'; g.fillRect(x - 5, y - 4, 1, 1); g.fillRect(x - 2, y - 5, 1, 1); g.fillStyle = dk ? '#a08ab0' : '#f2c848'; g.fillRect(x - 3, y - 4, 1, 1);
}
// hooks for the playtest bot (merged into window.__scape once the assets load)
function storyHooks() {
  return {get story() { return story; }, beat, BEATS, flags: () => ({...story}), SCENES, get convo() { return convo; }, convoNext, get cut() { return cut; }, get cardDim() { return cardDim; }, get talkMove() { return talkMove; }, memberClear, dogLegs, boxHit, HEAR, dir8, get talkOn() { return talk.on; }, dogC, party, newGame, loadGame, saveGame, hasSave,
    interactNear, INTERACT, FOLK, rangerNpc, get scene() { return scene; }, get TITLE() { return TITLE; }, questText, menuGo, passSwing, arrows, get lastTarget() { return lastTarget; },
    spiritsHear: () => spiritsHear, setHour(h) { hour = h; }, get hour() { return hour; }, doorAt, go, get pending() { return pending; }, ZN, A_: A, items, get blackout() { return blackout; }, get cardText() { return cardText; }};
}
titleEl.classList.add('on'); document.body.classList.add('titling'); menuSync();

// =====================================================================================================================
// v0.12 · SYSTEMS (systems.js, spliced after story.js): coins and the satchel (I), pick-ups, the outland folk and their
// small jobs, the general store, the outlands' live step (region name, the dog's beat on the way home, the pond line).
// Placeholder lines: quiet, specific, Australian spelling, role tags only, never naming the theme.
// =====================================================================================================================
// FULL_CIRCLE_SEEDS: small things that mean nothing yet, kept so a later act can pay them off.
//   button  · a brass button with an anchor on it, in the dirt at the old gate's foot (whose coat? the shack keeper's late husband?)
//   photo   · the corner of an old photo at the empty cabin's step: two cups on a table, a hand, part of a dog's ear
//   soldier · a tin toy soldier, paint worn off one arm, pushed into the hedge by the home paddock (Grandma's boy's? the boy's own?)
//   marble  · a blue glass marble at the lookout, with a white swirl that looks like the creek from up there
//   letter  · the post rider's year-old letter for the empty cabin (who wrote it; who never collected it)
const FULL_CIRCLE_SEEDS = ['button', 'photo', 'soldier', 'marble', 'letter'];
const ITEMS = {
  eggs: {name: 'Grandma\'s eggs', key: true, d: 'A dozen, in her good basket. Mind the basket.'},
  bell: {name: 'Little brass bell', key: true, d: 'It rang once on its own. It hasn\'t since.'},
  hen: {name: 'A runaway hen', key: true, d: 'Warm, cross, and heavier than she looks.'},
  letter: {name: 'Letter for the cabin', key: true, d: 'Addressed in pencil. The stamp is older than you are.'},
  smoker: {name: 'Bee smoker', key: true, d: 'Still smells of smoke and wax.'},
  button: {name: 'Brass button', key: true, d: 'An anchor on it. Off a good coat, once.'},
  photo: {name: 'Photo corner', key: true, d: 'Two cups on a table, a hand, the tip of a dog\'s ear.'},
  soldier: {name: 'Toy soldier', key: true, d: 'Tin. The paint is worn off one arm, like someone held it there.'},
  marble: {name: 'Blue marble', key: true, d: 'A white swirl inside, like the creek from up high.'},
  shroom: {name: 'Field mushroom', v: 2, d: 'Brown cap, pink gills. The store will take them.'},
  berry: {name: 'Blackberries', v: 2, d: 'From the hedge. Your fingers are purple now.'},
  bloom: {name: 'Wildflowers', v: 1, d: 'A little bunch. They\'ll last a day in a jar.'},
  feather: {name: 'Magpie feather', v: 1, d: 'Black and white, with a blue shine.'},
  apple: {name: 'Windfall apple', v: 1, d: 'One bruise. Still good.'},
  honey: {name: 'Jar of honey', v: 6, d: 'Dark, from the orchard hives.'},
  biscuit: {name: 'Ginger biscuit', v: 2, buy: 3, d: 'Wrapped in paper. A bit soft.'},
  treat: {name: 'Dog biscuit', v: 1, buy: 2, d: 'Shaped like a bone, because of course it is.'},
  twine: {name: 'Ball of twine', v: 1, buy: 3, d: 'Useful for everything, eventually.'},
  oil: {name: 'Lamp oil', v: 3, buy: 5, d: 'A small tin. Smells like Grandma\'s porch.'},
  pencil: {name: 'Stub of pencil', v: 1, buy: 1, d: 'Sharpened with a knife.'},
};
// 10 x 10 icons: '.' clear
const ICONS = {
  coin: [{o: '5a3c10', y: 'f2c848', l: 'fff0a0', d: 'c8902a'}, ['...oooo...', '..oyyyyo..', '.oyllyydo.', 'oylyyyyydo', 'oyyyddyydo', 'oyyyddyydo', 'oyyyyyyddo', '.oyyyyddo.', '..oddddo..', '...oooo...']],
  eggs: [{o: '3a2418', b: 'ab7644', d: '8e5c34', w: 'f6f2e2', s: 'd8ccb8'}, ['..........', '...ww.ww..', '..wwswwsw.', '.oooooooo.', '.obdbdbdbo', '.odbdbdbdo', '.obdbdbdbo', '..odbdbdo.', '...oooooo.', '..........']],
  bell: [{o: '5a3c10', y: 'f2c848', l: 'fff0a0', r: 'd84a3a'}, ['....rr....', '...r..r...', '....oo....', '...oyyo...', '..oylyyo..', '..oylyyo..', '.oylyyyyo.', 'oooooooooo', '....oo....', '..........']],
  hen: [{o: '2a1a14', w: 'f6f2e2', s: 'c8c0a8', r: 'd84a3a', y: 'f2c848'}, ['..r.......', '.rr.......', '.owo......', 'yowwo.....', '.owwwwwoo.', '.owswwwwwo', '.owwsswwo.', '..owwwwo..', '...y..y...', '..yy.yy...']],
  letter: [{o: '3a2a20', w: 'f4ecdc', s: 'd8ccb8', r: 'c8443a'}, ['..........', 'oooooooooo', 'owswwwwsro', 'owwswwswro', 'owwwsswwwo', 'owwwwwwwwo', 'owsswwwwwo', 'oooooooooo', '..........', '..........']],
  smoker: [{o: '2a2226', m: '8a8e96', l: 'c8ccd8', b: '8a5c34', s: 'b8b6c0'}, ['.....s.s..', '......s...', '....omo...', '...omlmo..', '..omlmmo..', '..omlmmobb', '..ommmmobb', '..omlmmo..', '...oooo...', '..........']],
  button: [{o: '5a3c10', y: 'c8902a', l: 'f2c848', d: '7a5420'}, ['..........', '...oooo...', '..olllyo..', '.olyldyyo.', '.olddddyo.', '.oyydyyyo.', '.oyddddyo.', '..oyyyyo..', '...oooo...', '..........']],
  photo: [{o: '2a2226', w: 'e8dcc0', p: '8a7a68', d: '5a4a40', b: 'b8a888'}, ['oooooooo..', 'owwwwwwo..', 'owpbppo...', 'owbdpo....', 'owpdo.....', 'owpo......', 'owo.......', 'oo........', '..........', '..........']],
  soldier: [{o: '1a1418', r: 'c8443a', b: '3a4a8a', s: 'e8c8a0', k: '2a2a2a', g: 'a8a8b0'}, ['...ooo....', '...oko....', '...oso....', '..orrro...', '.gorrrro..', '.g.orbo...', '...obbo...', '...ob.bo..', '...ok.ko..', '...oo.oo..']],
  marble: [{o: '1a2a4a', b: '3a6ad0', l: '8ab8f8', w: 'f4f8ff'}, ['..........', '...oooo...', '..obbbbo..', '.obwlbbbo.', '.obbwwbbo.', '.obbblwbo.', '.obbbbbbo.', '..obbbbo..', '...oooo...', '..........']],
  shroom: [{o: '2a1a14', r: 'c87a3a', l: 'e8a860', w: 'f4ecdc'}, ['..........', '...oooo...', '..orrlro..', '.orllrrro.', 'oooooooooo', '....ww....', '....ww....', '...owwo...', '...oooo...', '..........']],
  berry: [{o: '1a1428', g: '3b7c3a', b: '4a2a6a', l: '8a6ac0'}, ['....gg....', '...gg.....', '..oooo....', '.oblbbo...', '.obbbbo...', '.obbblboo.', '..oobbblo.', '...obbbbo.', '....oooo..', '..........']],
  bloom: [{o: '2a3a1a', g: '58994a', p: 'c6a2ea', w: 'f6eefc', y: 'f2c848'}, ['.p...w....', 'pyp.wyw...', '.p.g.w.p..', '..g.g.pyp.', '...ggg.p..', '....g.g...', '....gg....', '....g.....', '...ooo....', '..........']],
  feather: [{o: '1a1a22', w: 'f4ecdc', k: '2a2a34', b: '4a6ac8'}, ['.......kk.', '......kkb.', '.....kkb..', '....wkb...', '...wwk....', '..wwk.....', '..wk......', '.ok.......', 'o.........', '..........']],
  apple: [{o: '3a1410', r: 'd8402e', d: 'a82a22', l: 'ff8a6a', g: '58994a', b: '6c4026'}, ['.....b....', '....bgg...', '..oooooo..', '.orlrrrdo.', '.orlrrrdo.', '.orrrrrdo.', '.orrrrddo.', '..orrddo..', '...oooo...', '..........']],
  honey: [{o: '3a2418', y: 'e8a830', l: 'f8d070', w: 'f4ecdc', c: 'c8a06a'}, ['..oooooo..', '..occcco..', '.oooooooo.', '.olyyyyyo.', '.olywwyyo.', '.olywwyyo.', '.olyyyyyo.', '.oyyyyyyo.', '..oooooo..', '..........']],
  biscuit: [{o: '5a3418', b: 'c88a4a', l: 'e8b070', d: 'a06a34'}, ['..........', '..oooooo..', '.oblbblbo.', '.obbdbbbo.', '.olbbbdbo.', '.obbdbblo.', '.obbbbbbo.', '..oooooo..', '..........', '..........']],
  treat: [{o: '5a3418', b: 'e8c890', d: 'c8a070'}, ['..........', '.oo....oo.', 'obbo..obbo', 'obbboobbbo', '.obbbbbbo.', '.obbbbbdo.', 'obbdoobbbo', 'obbo..obbo', '.oo....oo.', '..........']],
  twine: [{o: '4a3a20', t: 'c8b070', d: 'a08850', l: 'e8d8a0'}, ['..........', '...oooo...', '..otltdo..', '.otdtltdo.', '.oltdtdlo.', '.otdltdto.', '.odtdtlto.', '..otdtdo..', '...oooo..t', '.......ttt']],
  oil: [{o: '2a2226', m: '6a7a8a', l: 'a8b8c8', r: 'c8443a'}, ['....oo....', '....om....', '..oooooo..', '.ommmmmmo.', '.olrrrrmo.', '.olrrrrmo.', '.olmmmmmo.', '.ommmmmmo.', '..oooooo..', '..........']],
  pencil: [{o: '2a1a14', y: 'f2c848', d: 'c8902a', w: 'e8c8a0', k: '2a2a2a'}, ['..........', '........k.', '.......wk.', '......ywo.', '.....yyo..', '....ydo...', '...ydo....', '..ooo.....', '..........', '..........']],
};
function iconURL(id) {
  const I = ICONS[id] || ICONS.coin; const c = document.createElement('canvas'); c.width = c.height = 10; const x = c.getContext('2d');
  I[1].forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== '.' && I[0][ch]) { x.fillStyle = '#' + I[0][ch]; x.fillRect(i, j, 1, 1); } })); return c.toDataURL();
}
const ICON_URL = {}; for (const k in ICONS) ICON_URL[k] = iconURL(k);
// ---- the satchel --------------------------------------------------------------------------------------------------------------
const inv = {coins: 0, bag: {}, picked: {}, quests: {}};
function invReset() { inv.coins = 0; inv.bag = {}; inv.picked = {}; inv.quests = {}; coinSync(); }
function invSave() { return {coins: inv.coins, bag: {...inv.bag}, picked: {...inv.picked}, quests: {...inv.quests}}; }
function invLoad(d) { invReset(); if (!d) return; inv.coins = d.coins || 0; Object.assign(inv.bag, d.bag || {}); Object.assign(inv.picked, d.picked || {}); Object.assign(inv.quests, d.quests || {}); coinSync(); }
function invAdd(id, n = 1) { if (id === 'coin') { inv.coins += n; coinSync(true); return; } inv.bag[id] = (inv.bag[id] || 0) + n; }
function invTake(id, n = 1) { if (!inv.bag[id] || inv.bag[id] < n) return false; inv.bag[id] -= n; if (!inv.bag[id]) delete inv.bag[id]; return true; }
const invHas = id => (inv.bag[id] || 0) > 0 || items.has(id);
// ---- DOM: a coin chip by the clock, the satchel, the store -------------------------------------------------------------------
const UI_CSS = `
#coins{position:fixed;right:18px;top:12px;z-index:4;pointer-events:none;display:none;align-items:center;gap:8px;font:600 clamp(15px,1.3vw,20px)/1 "Pixelify Sans",sans-serif;color:#fff3dc;
  background:#161a30dd;border:2px solid #080a14;border-radius:8px;padding:5px 10px 4px 6px;box-shadow:inset 0 1px 0 #9aa6e0,inset 0 3px 0 #4a5488,0 3px 0 #080a14}
#coins.on{display:flex}#coins img,.sat img{image-rendering:pixelated}#coins img{width:20px;height:20px}#coins.pop{animation:cpop .35s}
@keyframes cpop{0%{transform:scale(1)}40%{transform:scale(1.18)}100%{transform:scale(1)}}
body.titling #coins,body.carding #coins,body.fight #coins{display:none!important}
.sat{position:fixed;inset:0;z-index:15;display:none;align-items:center;justify-content:center;background:#05040ab0}
.sat.on{display:flex}
.sat .box{min-width:min(92vw,640px);max-width:min(94vw,760px);background:#161a30f4;border:3px solid #080a14;border-radius:12px;padding:18px 22px 16px;color:#fff3dc;
  font:600 clamp(15px,1.3vw,19px)/1.35 "Pixelify Sans",sans-serif;box-shadow:inset 0 1px 0 #9aa6e0,inset 0 3px 0 #4a5488,inset 0 -5px 0 #0e1122,0 6px 0 #080a14}
.sat .hd{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:12px}
.sat .hd h2{margin:0;font-size:1.25em;color:#f4ecdc}
.sat .purse{display:flex;align-items:center;gap:8px;background:#0e1122;border:2px solid #2c3254;border-radius:8px;padding:4px 10px}
.sat .purse img{width:22px;height:22px}
.sat .tabs{display:flex;gap:8px;margin-bottom:10px}
.sat .tabs span{padding:4px 12px 3px;border:2px solid #080a14;border-radius:7px;background:#0e1122;color:#9a94b4;cursor:pointer}
.sat .tabs span.sel{background:#f4ecdc;color:#3a2618;box-shadow:inset 0 -3px 0 #c8b490}
.sat .grid{display:grid;grid-template-columns:repeat(6,1fr);gap:8px}
.sat .slot{position:relative;aspect-ratio:1;background:#0e1122;border:2px solid #2c3254;border-radius:8px;display:flex;align-items:center;justify-content:center;cursor:pointer}
.sat .slot img{width:70%;height:70%}
.sat .slot.sel{border-color:#f2b45a;box-shadow:0 0 0 2px #f2b45a55}
.sat .slot b{position:absolute;right:4px;bottom:1px;font-size:.8em;color:#fff3dc;text-shadow:0 2px 0 #000}
.sat .desc{min-height:3.1em;margin-top:12px;padding:8px 12px;background:#0e1122;border-radius:8px;color:#e9e4f2}
.sat .desc i{display:block;font-style:normal;color:#f2b45a}
.sat .foot{margin-top:10px;font-size:.78em;color:#9a94b4}
.sat .foot kbd{font:13px system-ui,sans-serif}
.sat .cols{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.sat .col h3{margin:0 0 6px;font-size:.95em;color:#9a94b4}
.sat .row{display:flex;align-items:center;gap:10px;padding:5px 8px;border:2px solid transparent;border-radius:7px;cursor:pointer}
.sat .row img{width:26px;height:26px}
.sat .row .p{margin-left:auto;display:flex;align-items:center;gap:4px;color:#f2c848}
.sat .row .p img{width:16px;height:16px}
.sat .row.sel{border-color:#f2b45a;background:#0e1122}
.sat .row.off{opacity:.45}
`;
{ const st = document.createElement('style'); st.textContent = UI_CSS; document.head.appendChild(st); }
const coinEl = document.createElement('div'); coinEl.id = 'coins'; coinEl.innerHTML = `<img src="${ICON_URL.coin}" alt=""><span>0</span>`; document.body.appendChild(coinEl);
function coinSync(pop) { coinEl.querySelector('span').textContent = inv.coins; coinEl.classList.toggle('on', inv.coins > 0 || Object.keys(inv.bag).length > 0);
  if (pop) { coinEl.classList.remove('pop'); void coinEl.offsetWidth; coinEl.classList.add('pop'); } }
const satEl = document.createElement('div'); satEl.className = 'sat'; satEl.id = 'satchel'; document.body.appendChild(satEl);
const shopEl = document.createElement('div'); shopEl.className = 'sat'; shopEl.id = 'shop'; document.body.appendChild(shopEl);
const sat = {open: false, tab: 0, i: 0}, shop = {open: false, col: 0, i: 0, msg: ''};
const uiOpen = () => sat.open || shop.open;
function satList() {
  if (sat.tab === 0) return Object.keys(inv.bag).filter(k => ITEMS[k] && !ITEMS[k].key).map(k => [k, inv.bag[k]]);
  const keys = [...items].filter(k => ITEMS[k]).map(k => [k, 1]); for (const k of Object.keys(inv.bag)) if (ITEMS[k] && ITEMS[k].key && !keys.some(q => q[0] === k)) keys.push([k, inv.bag[k]]);
  return keys;
}
function satDraw() {
  const L = satList(); sat.i = Math.max(0, Math.min(sat.i, 17));
  const slots = []; for (let i = 0; i < 18; i++) { const it = L[i]; slots.push(`<div class="slot${i === sat.i ? ' sel' : ''}" data-i="${i}">${it ? `<img src="${ICON_URL[it[0]] || ICON_URL.coin}" alt="">${it[1] > 1 ? `<b>${it[1]}</b>` : ''}` : ''}</div>`); }
  const cur = L[sat.i], I = cur && ITEMS[cur[0]];
  satEl.innerHTML = `<div class="box"><div class="hd"><h2>Satchel</h2><div class="purse"><img src="${ICON_URL.coin}" alt=""><span>${inv.coins} coins</span></div></div>
    <div class="tabs"><span data-t="0" class="${sat.tab === 0 ? 'sel' : ''}">Items</span><span data-t="1" class="${sat.tab === 1 ? 'sel' : ''}">Key items</span></div>
    <div class="grid">${slots.join('')}</div>
    <div class="desc">${I ? `<i>${I.name}${I.v ? ` · worth ${I.v}` : ''}</i>${I.d}` : sat.tab === 0 ? 'Things you find and buy go here. The store in the haven lane buys forage.' : 'Things that matter, or might one day.'}</div>
    <div class="foot"><kbd>←</kbd><kbd>→</kbd><kbd>↑</kbd><kbd>↓</kbd> look · <kbd>Tab</kbd>/<kbd>Q</kbd> switch pocket · <kbd>I</kbd> or <kbd>Esc</kbd> close</div></div>`;
  satEl.querySelectorAll('.slot').forEach(e => e.addEventListener('click', () => { sat.i = +e.dataset.i; satDraw(); }));
  satEl.querySelectorAll('.tabs span').forEach(e => e.addEventListener('click', () => { sat.tab = +e.dataset.t; sat.i = 0; satDraw(); }));
}
function satOpen(on) { if (on && (TITLE || cut || convo || talk.on || shop.open || FIGHTSC.has(scene))) return; sat.open = on; satEl.classList.toggle('on', on); if (on) { cuUse('bag'); for (const k in keys) keys[k] = false; satDraw(); } }
// ---- the store: buys forage and odds, sells a few things -------------------------------------------------------------------------
const STOCK = ['biscuit', 'treat', 'twine', 'oil', 'pencil'];
function shopRows() { const buy = STOCK.map(k => ({k, p: ITEMS[k].buy, ok: inv.coins >= ITEMS[k].buy}));
  const sell = Object.keys(inv.bag).filter(k => ITEMS[k] && !ITEMS[k].key && ITEMS[k].v).map(k => ({k, p: ITEMS[k].v, n: inv.bag[k], ok: true})); return [buy, sell]; }
function shopDraw() {
  const [buy, sell] = shopRows(), cols = [buy, sell]; shop.i = Math.max(0, Math.min(shop.i, Math.max(0, cols[shop.col].length - 1)));
  const row = (r, c, i) => `<div class="row${shop.col === c && shop.i === i ? ' sel' : ''}${r.ok ? '' : ' off'}" data-c="${c}" data-i="${i}"><img src="${ICON_URL[r.k]}" alt=""><span>${ITEMS[r.k].name}${r.n > 1 ? ' ×' + r.n : ''}</span><span class="p"><img src="${ICON_URL.coin}" alt="">${r.p}</span></div>`;
  const cur = cols[shop.col][shop.i];
  shopEl.innerHTML = `<div class="box"><div class="hd"><h2>General store</h2><div class="purse"><img src="${ICON_URL.coin}" alt=""><span>${inv.coins} coins</span></div></div>
    <div class="cols"><div class="col"><h3>Buy</h3>${buy.map((r, i) => row(r, 0, i)).join('')}</div><div class="col"><h3>Sell</h3>${sell.length ? sell.map((r, i) => row(r, 1, i)).join('') : '<div class="row off">Nothing they want, yet. Mushrooms, berries, flowers...</div>'}</div></div>
    <div class="desc">${shop.msg ? `<i>${shop.msg}</i>` : ''}${cur ? ITEMS[cur.k].d : ''}</div>
    <div class="foot"><kbd>↑</kbd><kbd>↓</kbd> choose · <kbd>←</kbd><kbd>→</kbd> buy / sell · <kbd>Enter</kbd> trade · <kbd>Esc</kbd> done</div></div>`;
  shopEl.querySelectorAll('.row[data-c]').forEach(e => e.addEventListener('click', () => { shop.col = +e.dataset.c; shop.i = +e.dataset.i; shopAct(); }));
}
function shopAct() {
  const [buy, sell] = shopRows(), r = (shop.col ? sell : buy)[shop.i]; if (!r) return;
  if (shop.col === 0) { if (inv.coins < r.p) { shop.msg = 'Not enough coins.'; } else { inv.coins -= r.p; invAdd(r.k); shop.msg = 'Bought: ' + ITEMS[r.k].name + '.'; coinSync(true); } }
  else { invTake(r.k); inv.coins += r.p; shop.msg = 'Sold: ' + ITEMS[r.k].name + '. Ta.'; coinSync(true); }
  shopDraw();
}
function shopOpen(on) { shopHook13(on); shop.open = on; shop.msg = ''; shopEl.classList.toggle('on', on); if (on) { for (const k in keys) keys[k] = false; shopDraw(); } else saveGame('shop'); }
addEventListener('keydown', e => {
  if (TITLE) return;
  if (e.code === 'KeyI' && !e.repeat && !shop.open) { satOpen(!sat.open); e.preventDefault(); e.stopImmediatePropagation(); return; }
  if (sat.open) { e.stopImmediatePropagation(); e.preventDefault();
    if (e.code === 'Escape') satOpen(false);
    else if (e.code === 'Tab' || e.code === 'KeyQ') { sat.tab = 1 - sat.tab; sat.i = 0; }
    else if (e.code === 'ArrowRight' || e.code === 'KeyD') sat.i = (sat.i + 1) % 18; else if (e.code === 'ArrowLeft' || e.code === 'KeyA') sat.i = (sat.i + 17) % 18;
    else if (e.code === 'ArrowDown' || e.code === 'KeyS') sat.i = (sat.i + 6) % 18; else if (e.code === 'ArrowUp' || e.code === 'KeyW') { if (sat.i < 6) { sat.tab = 1 - sat.tab; sat.i = 0; } else sat.i -= 6; }
    if (sat.open) satDraw(); return; }
  if (shop.open) { e.stopImmediatePropagation(); e.preventDefault();
    const [buy, sell] = shopRows(), n = (shop.col ? sell : buy).length;
    if (e.code === 'Escape' || e.code === 'Backspace') shopOpen(false);
    else if (e.code === 'ArrowDown' || e.code === 'KeyS') shop.i = n ? (shop.i + 1) % n : 0; else if (e.code === 'ArrowUp' || e.code === 'KeyW') shop.i = n ? (shop.i + n - 1) % n : 0;
    else if (e.code === 'ArrowLeft' || e.code === 'ArrowRight' || e.code === 'KeyA' || e.code === 'KeyD') { shop.col = 1 - shop.col; shop.i = 0; shop.msg = ''; }
    else if ((e.code === 'Enter' || e.code === 'Space') && !e.repeat) shopAct();
    if (shop.open) shopDraw(); }
}, true);
// ---- pick-ups ---------------------------------------------------------------------------------------------------------------
// [id, item, n, scene, x, y]
const PICKS = [
  ['c1', 'coin', 1, 'wild', 2486, 3792], ['c2', 'coin', 1, 'wild', 1884, 3946], ['c3', 'coin', 1, 'wild', 2150, 2946], ['c4', 'coin', 1, 'wild', 3050, 2876], ['c5', 'coin', 1, 'wild', 1340, 2240],
  ['c6', 'coin', 1, 'wild', 2604, 1716], ['c7', 'coin', 1, 'wild', 960, 4720], ['c8', 'coin', 1, 'wild', 4166, 1990], ['c9', 'coin', 1, 'wild', 2210, 1610], ['c10', 'coin', 1, 'wild', 3780, 3226],
  ['p1', 'coin', 3, 'wild', 486, 3448, 'purse'], ['p2', 'coin', 3, 'wild', 1704, 1556, 'purse'], ['p3', 'coin', 2, 'wild', 3330, 2846, 'purse'],
  ['s1', 'shroom', 1, 'wild', 3310, 2960], ['s2', 'shroom', 1, 'wild', 3624, 2850], ['s3', 'shroom', 1, 'wild', 3948, 2604], ['s4', 'shroom', 1, 'wild', 4106, 2096], ['s5', 'shroom', 1, 'wild', 2920, 2800],
  ['b1', 'berry', 1, 'wild', 1700, 3892], ['b2', 'berry', 1, 'wild', 2700, 4040], ['b3', 'berry', 1, 'wild', 2250, 3800], ['b4', 'berry', 1, 'wild', 1630, 4822],
  ['f1', 'bloom', 1, 'wild', 1600, 2800], ['f2', 'bloom', 1, 'wild', 2104, 2220], ['f3', 'bloom', 1, 'wild', 1206, 2630], ['f4', 'bloom', 1, 'wild', 2340, 1250],
  ['e1', 'feather', 1, 'wild', 1060, 2420], ['e2', 'feather', 1, 'wild', 2560, 4310],
  ['a1', 'apple', 1, 'wild', 2762, 1812], ['a2', 'apple', 1, 'wild', 2846, 1846], ['a3', 'apple', 1, 'wild', 2904, 1784],
  ['t1', 'button', 1, 'wild', 4196, 1656], ['t2', 'photo', 1, 'wild', 1290, 2214], ['t3', 'soldier', 1, 'wild', 2244, 3726], ['t4', 'marble', 1, 'wild', 1004, 2468],
  ['k1', 'smoker', 1, 'wild', 926, 2474, null, () => inv.quests.smoker === 'asked'],
].map(([id, item, n, sc, x, y, spr, when]) => ({id, item, n, scene: sc, x, y, spr: spr || ({coin: 'coin', shroom: 'shroom', berry: 'berry', bloom: 'bloom', feather: 'feather', apple: 'berry'})[item] || 'trinket', when}));
const pickLive = p => !inv.picked[p.id] && (!p.when || p.when());
for (const p of PICKS) if (p.item !== 'coin') INTERACT[p.scene].push({x: p.x, y: p.y + 2, r: 16, label: 'to pick up', badge: [p.x, p.y - 20], when: () => pickLive(p),
  act() { inv.picked[p.id] = true; invAdd(p.item, p.n); const I = ITEMS[p.item];
    puff(p.x, p.y - 4, 0, -20, 'rgba(255,240,180,A)', 0, 0, .5, 1);
    say2([['boy', FIRSTS[p.item] || ('You pick up: ' + I.name.toLowerCase() + '.')]], () => { if (!inv.quests.tipI) { inv.quests.tipI = 1; tip('inv', 'Press <b>I</b> to look in your satchel', 4); } saveGame('pick'); }); }});
const FIRSTS = {button: 'A brass button in the dirt by the gatepost. An anchor on it.', photo: 'Under the step: the torn corner of a photo. Two cups, a hand, the tip of an ear.',
  soldier: 'Pushed deep in the hedge: a tin soldier. Someone held his arm so long the paint wore off.', marble: 'A blue marble in a crack in the rock. The swirl inside looks like the creek.',
  smoker: 'The beekeeper\'s smoker, tucked under the bench. Still smells of smoke and wax.', shroom: 'A field mushroom. Brown cap, pink underneath.', berry: 'Blackberries. Most of them make it into the satchel.',
  bloom: 'A little bunch of wildflowers.', feather: 'A magpie feather, blue in the light.', apple: 'A windfall apple. One bruise.'};
function pickStep() {
  for (const p of PICKS) { if (p.scene !== scene || p.item !== 'coin' || !pickLive(p)) continue;
    if (Math.abs(hero.x - p.x) < 9 && hero.y - p.y > -6 && hero.y - p.y < 8) { inv.picked[p.id] = true; invAdd('coin', p.n); sfx.coin && sfx.coin();
      for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; puff(p.x, p.y - 3, Math.cos(a) * 30, Math.sin(a) * 18 - 10, 'rgba(255,230,120,A)', 0, 0, .45, 1); }
      if (!inv.quests.tipC) { inv.quests.tipC = 1; say(p.n > 1 ? 'A little purse with ' + p.n + ' coins in it.' : 'A coin, half in the dirt.', 2.6); } } }
}
function pickItems(items_, a, b, t) {
  for (const p of PICKS) { if (p.scene !== (SEAM_SKIP ? 'wild' : scene) || !pickLive(p)) continue; if (!SEAM_SKIP && (Math.abs(p.x - hero.x) > 340 || Math.abs(p.y - hero.y) > 220)) continue;
    items_.push({x: p.x, y: p.y, hw: 3, hh: 6, d: () => { const bob = p.item === 'coin' ? Math.round(Math.sin(anim * 3 + p.x) * 1) : 0; wlSprAt(p.spr, p.x, p.y + bob, a, b, t);
      if ((Math.floor(anim * 2 + p.x * .01) % 4) === 0) { g.fillStyle = 'rgba(255,250,220,.9)'; g.fillRect(p.x + 2, p.y - 6 + bob, 1, 1); g.fillRect(p.x + 1, p.y - 5 + bob, 3, 1); g.fillRect(p.x + 2, p.y - 4 + bob, 1, 1); } }}); }
}
// ---- the outland folk (role tags; reused townsfolk sheets as placeholders) -------------------------------------------------------
Object.assign(ROLES, {farmer: 'Neighbour', postie: 'Post rider', beekeeper: 'Beekeeper', fisher: 'Fisher', woodcutter: 'Woodcutter', birder: 'Birdwatcher', shack: 'Shack keeper', drover: 'Drover',
  storekeeper: 'Storekeeper', librarian: 'Librarian', innkeeper: 'Innkeeper', barista: 'Cafe owner', reader: 'Reader', traveller: 'Traveller', laner: 'Lane local', child: 'Kid', hen: '', offering: '', mound: ''});
function quester(id, x, y, row, talk_, opt) { const f = folk(id, 'wild', x, y, row, [], opt); INTERACT.wild.push({x: () => f.x, y: () => f.y, r: 24, label: 'to talk', badge: () => [f.x, f.y - 34], act() { f.hop = .2; talk_(f); }}); return f; }
const pay = (n, why) => { invAdd('coin', n); say(`+${n} coins`, 2); saveGame(why); };
quester('farmer', 1206, 4730, 4, f => {
  if (!inv.quests.hen) { inv.quests.hen = 'asked'; say2([['farmer', 'Morning! You\'re Grandma\'s young one, aren\'t you. Look at you, all legs.'], ['farmer', 'One of my hens got out again. She always heads for the old creek bridge, silly thing.'],
    ['farmer', 'Bring her back and there\'s a few coins in it for you.']], () => saveGame('quest')); }
  else if (inv.quests.hen === 'asked' && invHas('hen')) { invTake('hen'); inv.quests.hen = 'done'; say2([['farmer', 'There she is. Look at the state of her. Ta, love.'], ['farmer', 'Here. Don\'t spend it all on biscuits.']], () => pay(8, 'hen')); }
  else if (inv.quests.hen === 'asked') say2([['farmer', 'Down the lane, past the paddock, to where the bridge used to be. She\'ll be fussing about in the reeds.']]);
  else say2([['farmer', ['That bridge went two winters back. Council keeps saying spring.', 'Tell your Gran the ewes are fat as butter this year.', 'Shut the gate behind you. Every gate, every time.'][f.line++ % 3]]]);
});
quester('postie', 2268, 2944, 5, f => {
  if (!inv.quests.letter) { inv.quests.letter = 'asked'; invAdd('letter'); say2([['postie', 'Can\'t get the bike up the cabin trail. Not with this knee.'], ['postie', 'Letter for the old cabin, up past the lookout path. Been carrying it near a year.'],
    ['postie', 'Pop it in their box for me? Nobody\'s home. Never is.'], ['boy', 'You take the letter.']], () => saveGame('quest')); }
  else if (inv.quests.letter === 'posted') { inv.quests.letter = 'done'; say2([['postie', 'Delivered? Good. That\'s off my conscience, anyway.']], () => pay(3, 'letter')); }
  else if (inv.quests.letter === 'asked') say2([['postie', 'West at the crossroads, then up the right fork. The box with the flag up.']]);
  else say2([['postie', ['Every road out here, I\'ve worn a rut in it.', 'Your gran writes to her sister every week. Same joke on every envelope.', 'The haven\'s got a proper post office. Well. A box in the store.'][f.line++ % 3]]]);
}, {r: 26});
quester('beekeeper', 3226, 1626, 3, f => {
  if (!inv.quests.smoker) { inv.quests.smoker = 'asked'; say2([['beekeeper', 'Stand still. They\'re cranky today. So am I.'], ['beekeeper', 'Lost my smoker. Left it up the lookout when I went for a sit, I reckon.'],
    ['beekeeper', 'Fetch it and you can have a jar. Best honey this side of the creek.']], () => saveGame('quest')); }
  else if (inv.quests.smoker === 'asked' && invHas('smoker')) { invTake('smoker'); inv.quests.smoker = 'done'; invAdd('honey'); say2([['beekeeper', 'That\'s the one. Here, a jar for Grandma. And a bit for your pocket.']], () => pay(5, 'smoker')); }
  else if (inv.quests.smoker === 'asked') say2([['beekeeper', 'The lookout. West off the crossroads, up the rocks. Under the bench, probably.']]);
  else say2([['beekeeper', ['Bees are cranky in the wind. Same as me.', 'Apples are early. Take a windfall if you see one.', 'Honey\'s a week off. Come back with a jar and I\'ll fill it.'][f.line++ % 3]]]);
});
folk('fisher', 'wild', 1668, 1496, 2, ['Swimming hole\'s cold till Christmas. After that it\'s only freezing.', 'The old bridge went in the big wet, two winters back. Took the lot.', 'Fish don\'t bite when the wind\'s from the east. Never have.']);
folk('woodcutter', 'wild', 3902, 2872, 6, ['Ironbark. Splits like it\'s got a grudge.', 'Smoko\'s at ten. And eleven. And whenever the billy boils.', 'My dad cut this patch, and his dad. Same axe, three new handles.', 'Tea\'s in the billy if you want it. It\'s stewed, mind.']);
folk('birder', 'wild', 1036, 2474, 9, ['Clear day, you can see the haven roofs from here.', 'Those old stones out past the woods? We used to picnic there when I was little. Ants, mostly.', 'Magpies nest by the creek. They\'ll have a go at you in spring.']);
folk('shack', 'wild', 4040, 1096, 0, ['That mound\'s hummed since my nan\'s day.', 'I trim the lanterns on the mound. Somebody ought to.', 'Someone sat on that log by the water every morning this week. Quiet type.']);
folk('drover', 'wild', 2366, 4036, 8, ['Mind the gates. Leave them how you found them.', 'Your Gran\'s dog\'s a good worker. Better than mine.', 'Road\'s long to the haven, but it\'s a good road.']);
for (const id of ['fisher', 'woodcutter', 'birder', 'shack', 'drover']) { const f = FOLK.find(q => q.id === id); INTERACT.wild.push({x: () => f.x, y: () => f.y, r: f.r, label: 'to talk', badge: () => [f.x, f.y - 34], act() { f.hop = .2; say2([[f.id, f.lines[f.line++ % f.lines.length]]]); }}); }
// the haven's rooms: the cafe, the store (the storekeeper opens the counter), the library, the inn; and the lane's own sign
function roomFolk(id, sc, x, y, row, lines, opt = {}) { const f = folk(id, sc, x, y, row, lines, opt);
  INTERACT[sc].push({x: () => f.x, y: () => f.y + (opt.reach || 0), r: opt.r || 24, label: 'to talk', badge: () => [f.x, f.y - 34], act() { f.hop = .2; if (opt.act) opt.act(f); else say2([[f.id, f.lines[f.line++ % f.lines.length]]]); }}); return f; }
roomFolk('barista', 'cafe', 238, 72, 1, ['Sit anywhere. The window table gets the morning.', 'Lemon slice is yesterday\'s. Still the best thing on the bench.', 'We open when the lanterns go out, and close when they come back on.'], {r: 30, reach: 26});
roomFolk('reader', 'cafe', 120, 168, 7, ['Shh. I\'m at the good part.', 'Third time through this one. It ends different if you read it slow.', 'Chess? I only know how the horse moves.']);
roomFolk('storekeeper', 'store', 206, 76, 3, ['Have a look. If we haven\'t got it, you don\'t need it.', 'Back again? Good. Shelves don\'t dust themselves, but customers help.', 'Letters for the outlands go in the tin by the till.'], {r: 30, reach: 30,
  act(f) { say2([['storekeeper', f.lines[f.line++ % f.lines.length]]], () => shopOpen(true)); }});
roomFolk('child', 'store', 252, 152, 5, ['Mum says I can have one lolly if I don\'t touch the jar.', 'I\'m minding the stove. It\'s a very important job.', 'Have you been past the grey fence? Me neither.']);
roomFolk('librarian', 'library', 262, 84, 4, ['Quiet voices, kind hands. Returns go in the box by the door.', 'The old maps are on the left. The older maps are in my head.', 'Somebody keeps borrowing the bird book and leaving feathers in it.'], {r: 30, reach: 30});
roomFolk('laner', 'library', 58, 120, 9, ['I come in for the warm. The reading\'s a bonus.', 'The window seat\'s mine from two till four. Everyone knows.', 'There\'s a book in here about the road out your way. Nobody\'s ever borrowed it.']);
roomFolk('innkeeper', 'inn', 254, 76, 2, ['Rooms are full of hay-carters till Sunday. The fire\'s free, though.', 'Boots off the hearth, please. Last fella melted his.', 'Kettle\'s always on.'], {r: 30, reach: 30});
roomFolk('traveller', 'inn', 92, 108, 6, ['Walked up from the coast. Took me a fortnight and a pair of soles.', 'Good fire. I\'ve been talking to it all afternoon.', 'Every town\'s got one road in. This one\'s got a few more than it lets on.']);
INTERACT.wild.push({x: 3197, y: 522, r: 18, label: 'to read', badge: [3197, 482], act: lineTo('sign', 'Lantern Lane. Down: the orchard and the hives, the long way round. Back: the market.')});
// the runaway hen by the washed-out bridge; the cabin's mailbox takes the letter; the offerings stay where they are
const HEN = {x: 470, y: 3456, hx: 470, hy: 3456, t: 0, face: 1};
INTERACT.wild.push({x: () => HEN.x, y: () => HEN.y, r: 18, label: 'to pick up', badge: () => [HEN.x, HEN.y - 16], when: () => inv.quests.hen === 'asked' && !invHas('hen'),
  act() { invAdd('hen'); say2([['hen', 'You scoop up the hen. She complains the whole time.']], () => saveGame('hen')); }});
INTERACT.wild.unshift({x: FK.mailbox[0], y: FK.mailbox[1] + 2, r: 16, label: 'to post the letter', badge: [FK.mailbox[0], FK.mailbox[1] - 28], when: () => inv.quests.letter === 'asked' && invHas('letter'),
  act() { invTake('letter'); inv.quests.letter = 'posted'; say2([['mailbox', 'You slip the letter in. The flag was already up. You leave it up.']], () => saveGame('letter')); }});
INTERACT.wild.push({x: 4986, y: 3036, r: 16, label: 'to look', badge: [4986, 3010], act: lineTo('offering', 'A bowl of old coins on a stump, and flowers, some fresh. You leave them where they are.')});
INTERACT.wild.push({x: 4300, y: 1034, r: 16, label: 'to look', badge: [4300, 1006], when: () => !story.ranger, act: lineTo('mound', 'Bowls and flowers at the door. Somebody keeps the lanterns trimmed.')});
INTERACT.wild.push({x: 4340, y: 2979, r: 16, label: 'to read', badge: [4340, 2941], act: lineTo('sign', 'A post with no board left on it. Someone has tied a strip of red cloth round it, faded pink.')});
INTERACT.wild.push({x: 466, y: 3426, r: 16, label: 'to read', badge: [466, 3392], act: lineTo('sign', 'BRIDGE OUT. Go round by the road. (Someone has added: "which road?")')});
INTERACT.wild.push({x: 3366, y: 4060, r: 18, label: 'to read', badge: [3366, 4024], act: lineTo('sign', 'Private. Gate locked. Stock about. (The padlock is newer than the gate.)')});
INTERACT.wild.push({x: 3270, y: 1602, r: 16, label: 'to read', badge: [3270, 1566], act: lineTo('sign', 'HIVES. Walk slow. Talk nice.')});
INTERACT.wild.push({x: 2353, y: 4014, r: 18, label: 'to read', badge: [2353, 3974], act: lineTo('sign', 'Up: the crossroads and the haven. Left: back paddocks, the neighbour\'s. Right: the dam paddock. Down: home.')});
INTERACT.wild.push({x: 2291, y: 1668, r: 18, label: 'to read', badge: [2291, 1628], act: lineTo('sign', 'Up: the haven. Left: the swimming hole. Right: the orchard and the hives.')});
INTERACT.wild.push({x: 3885, y: 2848, r: 18, label: 'to read', badge: [3885, 2808], act: lineTo('sign', 'Back: the crossroads. Up: the old gate. Down: the woodcutter\'s camp. The fourth arm has come off and been propped against the post.')});
INTERACT.wild.push({x: 1181, y: 4748, r: 18, label: 'to read', badge: [1181, 4708], act: lineTo('sign', 'Up: the back paddock track. Left: the creek (bridge out). Right: Grandma\'s.')});
INTERACT.wild.push({x: 2264, y: 2934, r: 14, label: 'to sit', badge: [2264, 2904], when: () => inv.quests.letter, act: lineTo('boy', 'You sit a minute. A lizard on the warm board looks at you, then doesn\'t.')});
INTERACT.wild.push({x: 952, y: 2452, r: 14, label: 'to sit', badge: [952, 2422], act: lineTo('boy', 'From up here the whole country is laid out: the paddocks, the creek like a shoelace, the haven roofs. East, the woods go dark.')});
INTERACT.wild.push({x: 1050, y: 4744, r: 16, label: 'to look', badge: [1050, 4708], act: lineTo('boy', 'The trough is full and green at the edges. A water spider skates across.')});
function wlNpcBlock(px, py) { if (Math.abs(px - HEN.x) < 4 && Math.abs(py - HEN.y) < 3 && inv.quests.hen === 'asked' && !invHas('hen')) return true; return false; }
function wlLiveItems(items_, a, b, t, n) {
  pickItems(items_, a, b, t); v15Items(items_, a, b, t, n);
  if (inv.quests.hen === 'asked' && !invHas('hen')) items_.push({x: HEN.x, y: HEN.y, hw: 4, hh: 7, d: () => wlSprAt('hen', Math.round(HEN.x), Math.round(HEN.y), a, b, t, HEN.face > 0)});
}
// ---- the outlands' live step ----------------------------------------------------------------------------------------------------
let wlRegionNow = '', wlPondSaid = false;
function wlStep(dt) {
  wlCritStep(dt); pickStep(); v15Step(dt);
  HEN.t += dt; if (Math.random() < dt * .5) { const nx = HEN.hx + (Math.random() - .5) * 30, ny = HEN.hy + (Math.random() - .5) * 14; if (!wlBlock(nx | 0, ny | 0)) { HEN.face = nx > HEN.x ? 1 : -1; HEN.x = nx; HEN.y = ny; } }
  const r = wlRegion(hero.x, hero.y); if (r !== wlRegionNow) { wlRegionNow = r; const el = document.getElementById('lookname'); if (el) el.textContent = r; }
  // the dog's beat: on the way home, at the crossroads, once both errands are done
  wlStep13(dt);                                                                            // v0.13: the days, the chase, the dam (story13.js)
  if (story.called && !story.ranger && !wlPondSaid && Math.hypot(hero.x - 4180, hero.y - 1300) < 200) { wlPondSaid = true; say('Someone is sitting by the water.', 3); }
}
// the coin and the bark
// v0.14: no sound effects (his call): the coin and the bark are seen, not heard
// an old save from before the big map: reset with a notice
{ let old = false; try { old = OLD_SAVE_KEYS.some(k => localStorage.getItem(k)) && !localStorage.getItem(SAVE_KEY); if (old) OLD_SAVE_KEYS.forEach(k => localStorage.removeItem(k)); } catch (e) {}
  if (old) { const n_ = document.createElement('div'); n_.id = 'oldsave'; n_.textContent = 'The outlands have been redrawn since your last visit, so your old save was reset. Sorry about that.';
    n_.style.cssText = 'position:fixed;left:50%;top:18px;transform:translateX(-50%);z-index:30;font:600 16px "Pixelify Sans",sans-serif;color:#fff3dc;background:#161a30ee;border:2px solid #080a14;border-radius:8px;padding:8px 14px';
    document.body.appendChild(n_); setTimeout(() => n_.remove(), 9000); } }
// ---- hooks for the playtest bot and the map renderer -------------------------------------------------------------------------
function wlMap(sc) {   // the whole outlands, day, at 1/sc: ground, the three holes, every prop
  const c = document.createElement('canvas'); c.width = Math.ceil(WL.w / sc); c.height = Math.ceil(WL.h / sc); const x = c.getContext('2d'); x.imageSmoothingEnabled = true;
  for (let j = 0; j < WL.h / 256; j++) for (let i = 0; i < WL.w / 256; i++) x.drawImage(wlChunk(i, j, 'day'), Math.floor(i * 256 / sc), Math.floor(j * 256 / sc), Math.ceil(256 / sc) + 1, Math.ceil(256 / sc) + 1);   // v0.14: no hairline gaps between chunks on the map
  const HI = {ranch: img.out[LOOK].bg.day, haven: img.haven.bg.day, circle: img.circle.bg.day};
  for (const k in WL_HOLES) { const H_ = WL_HOLES[k]; x.drawImage(HI[k], H_.x / sc, H_.y / sc, H_.w / sc, H_.h / sc); }
  for (const o of [...WL_OBJ].sort((p, q) => p.y - q.y)) { const [sx, sy, w, h] = o.I.r, [ax, ay] = o.I.a; x.drawImage(WATL.day, sx, sy, w, h, (o.x - ax) / sc, (o.y - ay) / sc, w / sc, h / sc); }
  return c.toDataURL('image/png');
}
function wlHooks() { return {FK, WD, OLDGATE, RANGER_SPOT, LANE, LANE_DOORS, CAFE_DOOR, WL_ENTRY, WL, WL_HOLES, WL_GATES, WL_ROADS, wlBlock, LEAD_W, LEAD_STOPS, lead, inv, PICKS, satOpen, shopOpen, get sat() { return sat; }, get shopS() { return shop; }, wlRegion, J1, J2, J3, J4,
  WL_OBJ, WL_CRIT, FULL_CIRCLE_SEEDS, ITEMS, wlMap, polyPt, invAdd, keys, LEAD_OUT, get wlReady() { return WL_READY; }, dogLeading, HEN, uiOpen, free, unstick}; }

// ==== v0.13 · the first three days ============================================================================================
// Day 1: chores for Grandma, jam next door, the dog's ways, a light at dusk, bed. Day 2: the eggs to the haven (the dog leads),
// the way home (the dog bolts for the stones), the spirit wood as before, home late. Day 3: a swim at
// the dam, the fight that gets away from him, the dog. Then the empty house, the road, the Ranger, the hearing ruin, Kindlewick.
// Placeholder dialogue throughout (his own lines come later). Role tags only, never names.
// v0.15: one order only. On the way home from the haven the dog bolts into the stones after a light and the boy follows. (The old
// variant where Grandma warns him off is deleted: no warnings, his call.)
Object.assign(ROLES, {neighbour: 'Neighbour', guard: 'Gate guard', guard2: 'Gate guard', baker: 'Baker', fiddler: 'Fiddler', orchardist: 'Orchardist', trader: 'Trader',
  traveller2: 'Traveller', traveller3: 'Traveller', wary: 'Farmer', kid: 'Kid', dancer2: 'Dancer', elder: 'Elder', neonkid: 'Kid', porter: 'Night porter', publican: 'Publican',
  recordist: 'Record seller', mum: 'Orchard mum', captain: 'Guard captain', busker2: 'Busker', regular2: 'Regular', sergeant: 'Gate sergeant', drummer: 'Drummer', crier: 'Town crier',
  bakerin: 'Baker', orchardkid: 'Kid', gran2: 'Old neighbour', guardin: 'Guard'});
A.ambush = {w: WL.w, h: WL.h, block: [], occl: []};
LOOK_NAMES.ambush = 'The dam paddock';
const FOLKIMG2 = {};

// ---- new game, load ---------------------------------------------------------------------------------------------------------
function newGame13() { ix13New(); chores14New(); story.day = 1; dogC.st = 'heel'; chase.on = false; wisp.on = false; stick.on = false; dam.n = 0; dam.swim = false; amb.stage = 0; amb.fin = false; glim.t = -1; }
function loadGame13() { ix13Load(); chores14Load(); if (!story.day) story.day = 1; if (story.dogFire) dogC.on = false; chase.on = !!(story.chasing && !story.chased); chase.s = 0; }

// ---- the yard's gates: each day has its own reason to stay a minute --------------------------------------------------------
function outGate13(side) {
  const S = story;
  if (!S.talkedGran) return 'Better see Grandma first. She is out in the yard.';
  if (S.dogGone) return null;
  if (S.day === 1 && choresLeft() > 0) return 'Chores first, or Grandma will have your hide.';
  if (S.day === 1 && !S.jam) return 'Grandma wanted you for something. She is in the yard.';
  if (S.day === 2 && !S.eggs) return 'Grandma is calling you from the yard.';
  if (S.day >= 3 && !S.d3talk) return 'Grandma is calling you from the yard.';
  if (S.dogFire) return 'It\'s nearly dark. Bed, Grandma said.';
  if (side === 'n' && !S.hasDog && S.day >= 2) return 'Grandma said to take the dog.';
  return null;
}

// ---- beats ------------------------------------------------------------------------------------------------------------------
function beat13(id) {
  const S = story;
  if (id === 'chores') S.chores = true;
  if (id === 'jam') { S.jam = true; items.add('jam'); }
  if (id === 'jamDone') { S.jamDone = true; items.delete('jam'); }
  if (id === 'glimmer') S.glimmer = true;
  if (id === 'fire') { S.dogFire = true; S.hasDog = false; dogC.on = false; }
  if (id === 'day2' || id === 'day3') { S.day = id === 'day2' ? 2 : 3; S.dogFire = false; S.talkedGran = true; }
  if (id === 'chase') S.chasing = true;
  if (id === 'chased') { S.chasing = false; S.chased = true; }
  if (id === 'home2') S.home2 = true;
  if (id === 'd3talk') S.d3talk = true;
  if (id === 'ambush') S.ambush = true;
  if (id === 'city') S.city = true;
  if (id === 'h2done') S.h2done = true;
}

// ---- Grandma ------------------------------------------------------------------------------------------------------------------
ITEMS.jam = {name: 'Jar of plum jam', key: true, d: 'Grandma\'s. The lid has a gingham hat and a label in her writing.'};
const GRAN_D1 = [['gran', 'There he is. Sleep all right, love?'], ['gran', 'Hens want their breakfast. Feed\'s in that old crate by the steps. Lid\'s swollen shut again, so give it a good thump.'],
  ['gran', 'There\'s one last round of wood by the block wants splitting, and the trough wants filling.'], ['gran', 'Dog\'s been up since dawn waiting on you. Take him along if you like.']];
const GRAN_JAM = [['gran', 'Good lad. Look at that, done before smoko.'], ['gran', 'Now. Take this jar of plum jam next door for me. The neighbour gave us eggs when the hens went off the lay.'],
  ['gran', 'Out the side gate, west along the back track. Past the scarecrow.'], ['gran', 'Be home before the light goes.']];
const GRAN_D2 = [['gran', 'Morning, love. You were dead to the world.'], ['gran', 'Run these eggs up to the haven for me. The grocer\'s expecting them.'],
  ['gran', 'North at the crossroads, then up the hill. Mind the basket.'],
  ['gran', 'Take the dog. He knows that road better than you do.'], ['gran', 'And tell the grocer her tomatoes beat mine this year. She\'ll know I don\'t mean it.']];
const GRAN_D3 = [['gran', 'No errands today. You\'ve done enough running about.'], ['gran', 'Why don\'t you take him down the dam for a swim? He\'s earned it, the old bugger.'],
  ['gran', 'Back for tea, mind. I\'m doing a roast.']];
const GRAN_HOME2 = [['gran', 'There you are! I was about to send the neighbour out with a lantern.'], ['gran', 'Look at the pair of you. Burrs to the knees.'],
  ['boy', 'Sorry, Grandma.'], ['gran', '...He\'s favouring that back leg. What\'ve you two been into?'], ['boy', 'Nothing.'], ['gran', 'Mm. Nothing, is it.'], ['gran', 'Wash up. Bed. Both of you.']];
function choresLeft() { return (story.hens ? 0 : 1) + (story.wood ? 0 : 1) + (story.water ? 0 : 1); }
function home2() { if (story.home2 || convo) return; say2(GRAN_HOME2, () => { beat('home2'); dogToFire(); }); }
function granTalk13() {
  aWas = true; aTap = false; const S = story, L = arr => talkOpen(arr[gran.line++ % arr.length], 'gran');
  if (S.dogGone) return L(GRAN_LINES);
  if (S.day === 1) {
    if (!S.talkedGran) return say2(GRAN_D1, () => beat('granTalk'));
    if (choresLeft() > 0) return L([`${choresLeft() === 3 ? 'Hens, kindling, trough' : 'Nearly there'}. Go on.`, !story.feedGot ? 'Feed\'s in the crate by the steps. Thump the lid, it sticks.' : 'Mind the rooster. He thinks he runs the place.',
      !story.wood ? 'That round\'s got a knot in it like a fist. Put your whole weight behind it.' : 'The pump\'s by the garden. Lean on it.']);
    if (!S.jam) return say2(GRAN_JAM, () => beat('jam'));
    if (!S.jamDone) return L(['West along the back track, love. Past the scarecrow.', 'Don\'t you eat that jam on the way.']);
    return L(['Supper\'s nearly on. Wash your hands.', 'Did they like the jam? Course they did.', 'Funny light tonight. Bed soon.']);
  }
  if (S.day === 2) {
    if (!S.eggs) return say2(GRAN_D2, () => beat('eggs'));
    if (S.dungeon1Done && !S.home2) return home2();
    if (!S.haven1) return L(['Go on, the eggs won\'t walk there themselves.', 'Dog\'s by his kennel. Give him a whistle.', 'Back before dark, love.']);
    return L(['Bed, love. You\'re asleep on your feet.', 'He\'s already by the fire. Sensible animal.']);
  }
  if (!S.d3talk) return say2(GRAN_D3, () => beat('d3talk'));
  return L(['Go on, before the day gets away.', 'Take a towel. No, you won\'t. Never mind.', 'Roast at six.']);
}

// ---- the yard's chores (day 1) ----------------------------------------------------------------------------------------------
const CHORE = {hens: [272, 166], wood: [176, 160], water: [308, 194]};
function chore(id, label, lines, need = () => true) {
  INTERACT.out.push({x: CHORE[id][0], y: CHORE[id][1], r: 20, label, badge: [CHORE[id][0], CHORE[id][1] - 26], when: () => story.day === 1 && story.talkedGran && !story[id] && need(),
    act() { story[id] = true; if (id === 'hens') items.delete('feed'); for (let i = 0; i < 10; i++) puff(CHORE[id][0], CHORE[id][1] - 6, (Math.random() - .5) * 50, -10 - Math.random() * 20, id === 'water' ? 'rgba(170,220,255,A)' : id === 'hens' ? 'rgba(240,220,150,A)' : 'rgba(200,160,110,A)', 0, 0, .6, 1);
      say2(lines, () => { if (choresLeft() === 0) { beat('chores'); say('That\'s the chores. Grandma will want to know.', 3); } else { questSync(); saveGame('chore'); } }); }});
}
chore('hens', 'to feed the hens', [['boy', 'You scatter the feed. The hens arrive all at once, like gossip. The rooster pretends he isn\'t hungry.']], () => items.has('feed') && !!story.rooster);
chore('water', 'to work the pump', [['boy', 'The pump coughs, sulks, then runs. The trough fills, cold and clear.']]);

// ---- the neighbour takes the jam (day 1) -------------------------------------------------------------------------------------
{ const f = FOLK.find(q => q.id === 'farmer');
  INTERACT.wild.unshift({x: () => f.x, y: () => f.y, r: 24, label: 'to give the jam', badge: () => [f.x, f.y - 34], when: () => items.has('jam'),
    act() { f.hop = .2; say2([['farmer', 'Is that plum? Oh, she shouldn\'t have. She should, actually. Tell her she should.'], ['farmer', 'You\'re Grandma\'s young one, aren\'t you. Look at you, all legs.'],
      ['farmer', 'And there\'s the dog. Hello, mate. Hello. He\'s a good worker, that one. Better than mine.'], ['farmer', 'Sun\'s getting low. Off home with you, before she sends out a search party.']],
      () => { beat('jamDone'); hour = Math.max(hour, 17.4); }); }}); }

// ---- the dog's own moments: fetch, the fire, the chase, the dam -------------------------------------------------------------
const stick = {on: false, st: '', x: 0, y: 0, sx: 0, sy: 0, t: 0, n: 0};          // the stick: flying, lying, in his mouth
function dogMove(tx, ty, sp, dt) {
  const dx = tx - dogC.x, dy = ty - dogC.y, d = Math.hypot(dx, dy); dogC.moving = d > 1.5; dogC.run = sp > 60;
  if (dogC.moving) { const st = Math.min(d, sp * dt), nx = dogC.x + dx / d * st, ny = dogC.y + dy / d * st; const ok = FIGHTSC.has(scene) ? fightFree : free;
    if (ok(nx, ny)) { dogC.x = nx; dogC.y = ny; } else if (ok(nx, dogC.y)) dogC.x = nx; else if (ok(dogC.x, ny)) dogC.y = ny; else { dogC.x = nx; dogC.y = ny; }
    if (Math.abs(dx) > .4) dogC.face = dx > 0 ? 1 : -1; dogC.ft += dt * (dogC.run ? 13 : 8); }
  return d;
}
function throwStick() {
  const [dx, dy] = DIRV[hero.dir]; let tx = hero.x + (dx || (dy ? 0 : 1)) * 80, ty = hero.y + dy * 50 + 4;
  for (let k = 0; k < 10 && !free(tx, ty); k++) { tx = hero.x + (tx - hero.x) * .8; ty = hero.y + (ty - hero.y) * .8; }
  stick.on = true; stick.st = 'fly'; stick.t = 0; stick.sx = hero.x; stick.sy = hero.y - 14; stick.x = tx; stick.y = ty; stick.n++; dogC.bark = .4; sfx.woof && sfx.woof();
}
function dogOwn13(dt, hd) {
  if (chase.on) return chaseStep(dt, hd);
  if (dam.swim && scene === 'wild') return damDogStep(dt, hd);
  if (stick.on && (scene === 'out' || scene === 'wild')) {
    stick.t += dt;
    if (stick.st === 'fly') { if (stick.t > .55) { stick.st = 'lie'; puff(stick.x, stick.y, 0, -10, 'rgba(200,180,140,A)', 0, 0, .4, 1); } dogMove(stick.x, stick.y, 96, dt); return true; }
    if (stick.st === 'lie') { if (dogMove(stick.x, stick.y, 96, dt) < 4 || stick.t > 5) { stick.st = 'mouth'; dogC.bark = .3; } return true; }
    if (stick.st === 'mouth') { const d = dogMove(hero.x + (dogC.x > hero.x ? 18 : -18), hero.y + 3, 70, dt);
      if (d < 4 || stick.t > 9) { stick.on = false; dogC.moving = false; dogC.face = hero.x > dogC.x ? 1 : -1;
        const L = ['He drops it at your feet and sits, quivering. Again. Again. Again.', 'He brings it back, then won\'t let go of it. That\'s the game now.', 'He drops it. Picks it up. Drops it, very pointedly.'];
        say(L[(stick.n - 1) % L.length], 3); } return true; }
  }
  return false;
}
function dogLead(dt, hd) { if (story.day < 2 || !story.eggs || story.haven1) return false; return dogLead0(dt, hd); }
INTERACT.out.push({x: 150, y: 172, r: 18, label: 'to throw a stick', badge: [150, 146], when: () => dogC.on && !stick.on && Math.hypot(dogC.x - hero.x, dogC.y - hero.y) < 90, act: throwStick});
INTERACT.wild.push({x: 2860, y: 4150, r: 20, label: 'to throw a stick', badge: [2860, 4124], when: () => dogC.on && !stick.on && !dam.swim && !amb.stage && Math.hypot(dogC.x - hero.x, dogC.y - hero.y) < 90, act: throwStick});
// the fire: he sleeps by it, nose on his paws
function dogToFire() { beat('fire'); }
INTERACT.out.push({x: 196, y: 186, r: 18, label: 'to pat him', badge: [196, 166], when: () => story.dogFire && !story.dogGone,
  act() { say2([['boy', story.day === 1 ? 'He\'s asleep by the fire, nose on his paws. One ear turns toward you.' : 'He thumps his tail twice without opening his eyes. Burrs in his coat. A sore paw.']]); }});

// ---- dusk, day 1: a light out past the windmill -------------------------------------------------------------------------------
const glim = {t: -1, x: 458, y: 128};
function glimStep(dt) {
  if (scene !== 'out' || !story.jamDone || story.glimmer || cut || convo || pending) return;
  if (glim.t < 0) { glim.t = 0; hour = Math.max(hour, 19.0); }
  glim.t += dt;
  if (glim.t > 1.2 && glim.t - dt <= 1.2) { if (dogC.on) { dogC.bark = 1.4; dogC.face = 1; } say('The dog goes stiff. A low growl, at nothing.', 3); }
  if (glim.t > 4.2) { beat('glimmer'); say2([['boy', 'Out past the windmill: a light, violet, like a struck match in the trees.'], ['boy', 'Then nothing. Just the windmill ticking over.'],
    ['gran', 'Supper, love! And bring that dog in off the cold.']], () => { dogToFire(); say('He goes straight to the fire pit and flops down by the warm stones.', 3.4); }); }
}

// ---- sleep: the bed ends the day ----------------------------------------------------------------------------------------------
function sleepOK13() { const S = story; return !S.dogGone && ((S.day === 1 && S.glimmer) || (S.day === 2 && S.home2)); }
function sleep13() {
  const next = story.day === 1 ? 'day2' : 'day3';
  runCut([
    {at: 0, fn: () => { talkClose(); sayEl && sayEl.classList.remove('on'); document.body.classList.add('carding'); }},
    {at: 0, dur: 1.4, during: k => { cardDim = k; }},
    {at: 1.6, fn: () => { cardText = next === 'day2' ? 'Rain on the tin roof, then none. The windmill, ticking.' : 'You dream of nothing. He snores by the fire.'; }},
    {at: 4.8, fn: () => { cardText = ''; }},
    {at: 5.4, fn: () => { cardText = 'The next morning.'; }},
    {at: 7.6, fn: () => { cardText = ''; hour = 6.9; story.hasDog = false; dogC.on = false; beat(next); }},
    {at: 7.8, dur: 1.6, during: k => { cardDim = 1 - k; if (k > .5) document.body.classList.remove('carding'); }},
    {at: 9.5, fn: () => { cardDim = 0; document.body.classList.remove('carding'); say(next === 'day2' ? 'Morning. Grandma is calling from the yard.' : 'Morning. The kitchen smells of toast.', 3.4); }}]);
}

// ---- day 2: the way home, and the light again (the dog bolts) --------------------------------------------------------------------
const CH_P = (() => { const o = WL_ROADS.find(r => r.id === 'oldroad').pts, s = WL_ROADS.find(r => r.id === 'stones').pts; return polyOf([...o, ...s.slice(1)]); })();
const chase = {on: false, s: 0, t: 0, said: 0};
const wisp = {on: false, x: 0, y: 0, s: 0};
function chaseStart() {
  beat('chase'); chase.on = true; chase.t = 0; chase.s = Math.max(polyProj(CH_P, dogC.x, dogC.y).s, polyProj(CH_P, hero.x, hero.y).s + 46); chase.said = 0;
  { const [px, py] = polyPt(CH_P, chase.s); dogC.x = px; dogC.y = py + 3; dogC.face = 1; }   // he's already gone a few bounds, hackles up
  wisp.on = true; wisp.s = chase.s + 70; [wisp.x, wisp.y] = polyPt(CH_P, wisp.s);
  dogC.bark = 1.2; sfx.woof && sfx.woof();
  say2([['boy', 'Something small and bright, low over the old road. It bobs, like it\'s waiting.'], ['boy', 'The dog sees it too.']], () => { say('He\'s off! Down the old road, east, after the light.', 3.4); });
}
function chaseStep(dt, hd) {
  if (scene === 'circle') { dogC.moving = false; dogC.face = -1; if (Math.random() < dt * .6) dogC.bark = .5; return true; }
  if (scene !== 'wild') return false;
  chase.t += dt; if (convo) { dogC.moving = false; return true; }
  const hp = polyProj(CH_P, hero.x, hero.y), ahead = chase.s - hp.s;
  const sp = Math.hypot(hero.x - dogC.x, hero.y - dogC.y) < 28 ? 130 : ahead > 170 || hp.d > 160 ? 0 : 98;   // never underfoot                                           // he waits (barking back at you) when you lag
  chase.s = Math.min(CH_P.L, chase.s + sp * dt); wisp.s = Math.min(CH_P.L + 40, Math.max(wisp.s, chase.s + 60 + Math.sin(chase.t * 2) * 10));
  [wisp.x, wisp.y] = wisp.s <= CH_P.L ? polyPt(CH_P, wisp.s) : [5580, 2886 - (wisp.s - CH_P.L)];
  const [px, py] = polyPt(CH_P, chase.s); dogMove(px, py + 3, 112, dt);
  if (Math.hypot(dogC.x - px, dogC.y - py) > 60) { dogC.x = px; dogC.y = py + 3; }
  if (!sp) { dogC.face = hero.x > dogC.x ? 1 : -1; if (Math.random() < dt * .8) { dogC.bark = .5; lead.bang = 1; sfx.woof && sfx.woof(); } dogC.moving = false;
    if (chase.said < 1 && chase.t > 4) { chase.said = 1; say('He barks back at you, then at the light. Come ON.', 3); } }
  if (chase.s >= CH_P.L - 2) { dogC.moving = false;
    if (chase.said < 2) { chase.said = 2; wisp.on = false; say('He\'s through the gap in the stones. You can hear him barking in there.', 3.6); }
    dogC.x = 5580; dogC.y = 2900; }
  return true;
}
// in the circle: the dog at the stone, whining; grabbing him is what breaks it
const runeMay = () => !!story.chasing;
let denyT13 = 0;
function runeNo() { if (denyT13 > 0) return; denyT13 = 2.5; say2([['boy', 'Cold stone, all over little marks. Under your hand it hums, like a held breath.']]); }
INTERACT.circle.push({x: () => MONO[0] + 16, y: () => MONO[1] + 12, r: 26, label: 'to grab the dog', badge: () => [MONO[0] + 16, MONO[1] - 14], when: () => !!story.chasing && rune.state === 'intact',
  act() { say2([['boy', 'He\'s up on his hind legs at the big stone, scrabbling, whining at the marks on it.'], ['boy', 'You grab his collar and haul. Your other hand goes flat on the stone.'],
    ['boy', 'It\'s cold as ice. And then it isn\'t.']], () => { breakRune(); chase.on = false; beat('chased'); dogC.on = true; dogC.st = 'heel'; }); }});

// ---- day 3: the dam, and the fight that gets away from him ----------------------------------------------------------------------
const DAM = {x: 3100, y: 4220, edge: [3010, 4196]};
const dam = {n: 0, swim: false, t: 0};
const AMB = {x: 2900, y: 4168};
function damDogStep(dt, hd) {
  dam.t += dt; const [ex, ey] = DAM.edge, sx = ex + 30 + Math.sin(dam.t * .7) * 18, sy = ey + 14 + Math.cos(dam.t * .5) * 8;
  dogC.x += (sx - dogC.x) * Math.min(1, dt * 2); dogC.y += (sy - dogC.y) * Math.min(1, dt * 2); dogC.face = Math.cos(dam.t * .7) > 0 ? 1 : -1; dogC.moving = true; dogC.run = false; dogC.ft += dt * 5;
  if (Math.random() < dt * 3) puff(dogC.x + (Math.random() - .5) * 10, dogC.y, (Math.random() - .5) * 20, -10, 'rgba(220,240,255,A)', 0, 0, .5, 1);
  if (dam.t > 6) { dam.swim = false; dam.n++; dogC.x = ex - 10; dogC.y = ey; dogC.moving = false; for (let i = 0; i < 14; i++) puff(dogC.x, dogC.y - 6, (Math.random() - .5) * 60, -20 - Math.random() * 20, 'rgba(200,230,255,A)', 0, 0, .6, 1);
    say(dam.n === 1 ? 'He shakes himself off. All over you. On purpose.' : 'Out again, grinning, pond weed on one ear.', 3); }
  return true;
}
INTERACT.wild.push({x: DAM.edge[0] - 14, y: DAM.edge[1], r: 30, label: () => dam.n ? 'to throw the stick in' : 'to let him swim', badge: [DAM.edge[0] - 14, DAM.edge[1] - 26],
  when: () => story.day >= 3 && story.d3talk && !story.dogGone && dogC.on && !dam.swim && !stick.on && !amb.stage,
  act() { dam.swim = true; dam.t = 0; dogC.bark = .4; sfx.woof && sfx.woof(); for (let i = 0; i < 18; i++) puff(DAM.edge[0] + 24, DAM.edge[1] + 10, (Math.random() - .5) * 70, -30 - Math.random() * 30, 'rgba(210,236,255,A)', 0, 0, .7, 1);
    say(dam.n ? 'Stick, splash, dog. The yabbies scatter.' : 'He\'s in before you finish saying it, paddling circles, delighted with himself.', 3); }});

// the ambush: the world stays the world (drawn by drawWorld), but it's a fight
SCENES.ambush = {w: WL.w, h: WL.h, timed: true, zone: true, fight: true, dodge: true, doors: []};
const amb = {stage: 0, t: 0, wt: 0, fin: false};
function ambArena(x, y) { return ((x - AMB.x) / 124) ** 2 + ((y - AMB.y - 6) / 80) ** 2 < 1; }
function ambSpirit(kind, x, y, i) { const K = SPIRIT_KINDS[kind];
  const s = {kind, K, i, x, y, hx: x, hy: y, z: K.float, vx: 0, vy: 0, state: 'notice', t: .4, hp: K.hp, mood: .7, calmK: 0, flash: 0, face: 1, tx: x, ty: y, cd: .8 + Math.random(), shot: 0, bob: i * 2, orbOut: false, alt: 0,
    enc: kind === 'hush' || kind === 'echo' ? 'hearing' : 'spiritWood', seen: 1};
  calmInit(s); for (let k = 0; k < 12; k++) puff(x, y - 8, (Math.random() - .5) * 50, -Math.random() * 40, `rgba(${K.glow.join(',')},A)`, 0, 0, .7, 1); return s; }
function ambWave(n) {
  const pts = [[AMB.x + 90, AMB.y + 20], [AMB.x + 70, AMB.y - 40], [AMB.x - 80, AMB.y - 30], [AMB.x - 70, AMB.y + 40], [AMB.x + 10, AMB.y - 54], [AMB.x + 40, AMB.y + 55], [AMB.x - 100, AMB.y + 5]];
  const W_ = [['pip', 'moss', 'hush'], ['elder', 'echo', 'pip', 'moss'], ['pip', 'pip', 'hush', 'echo', 'pip']][n];
  W_.forEach((k, i) => { let [x, y] = pts[(i + n * 2) % pts.length]; for (let j = 0; j < 8 && !inClearing(x, y); j++) { x += (AMB.x - x) * .25; y += (AMB.y - y) * .25; } spirits.push(ambSpirit(k, x, y, spirits.length)); });
  amb.stage = n + 1; amb.wt = 0;
  if (n === 1) { say('More of them, coming up out of the water.', 3); shakeT = .3; }
  if (n === 2) { say('Too many. The dog won\'t stop barking.', 3); shakeT = .5; vignette = .3; }
}
function ambStart() {
  beat('ambush'); amb.t = 0; amb.wt = 0; amb.fin = false; spirits = []; FIRE_ = [AMB.x, AMB.y]; orbs.length = 0; shots.length = 0; arrows.length = 0; hearts = HMAX; atkTok = null; tokCd = 0;
  dam.swim = false; stick.on = false; hour = Math.max(hour, 17.3);
  if (!ambArena(hero.x, hero.y) || !free(hero.x, hero.y)) { hero.x = AMB.x - 40; hero.y = AMB.y + 10; }
  scene = 'ambush'; uiSync(); fit(); snapCam(); questSync(); dogC.x = hero.x + 20; dogC.y = hero.y + 4; dogC.st = 'heel'; dogC.cd = 1; dogC.wait = 0;
  say2([['boy', 'The windmill stops. The water goes flat as glass.'], ['boy', 'Then the reeds light up from underneath.']], () => { ambWave(0); });
}
function ambStep(dt) {
  if (cut || convo || amb.fin || !amb.stage) return;
  amb.t += dt; amb.wt += dt; vignette = amb.stage >= 3 ? .25 + .1 * Math.sin(amb.t * 3) : Math.max(0, vignette - dt * .2);
  const live = spirits.filter(s => s.state !== 'calm').length;
  if (amb.stage === 1 && (live <= 1 || amb.wt > 32)) ambWave(1);
  else if (amb.stage === 2 && (live <= 1 || amb.wt > 40)) ambWave(2);
  else if (amb.stage === 3 && (amb.wt > 9 || live <= 1)) ambFinale();
  if (amb.stage >= 2 && hearts <= 2 && !amb.fin) ambFinale();
  if (dogC.on && Math.random() < dt * (amb.stage >= 3 ? 1.6 : .4)) dogC.bark = .4;
}
function ambItems(items_) {
  for (const s of spirits) items_.push({x: s.x, y: s.y, hw: 11, hh: 24 + s.z, d: () => drawSpirit(s)});
  for (const o of orbs) if (!o.taken) items_.push({x: o.x, y: o.y, hw: 4, hh: 10, d: () => drawOrb(o)});
  for (const o of shots) items_.push({x: o.x, y: o.y, hw: 4, hh: 14, d: () => drawShot(o)});
}
// the dog: the big one goes for the boy, and the dog gets there first
function ambFinale() {
  amb.fin = true; amb.stage = 4; const hx = hero.x, hy = hero.y;
  big.on = true; big.scene = 'ambush'; big.k = 0; big.break = 0; big.wind = 0;
  const side = hero.x < DAM.x - 40 ? 1 : -1; big.x = hx + side * 110; big.y = hy - 26; big.z = 6;
  hero.moving = false; hero.inv = 99; hero.punch = 0; hero.charge = null; dogC.st = 'cut'; dogC.on = true; atkTok = null; hero.down = 0;
  for (const s of spirits) { s.state = 'idle'; s.t = 9; s.vx = (s.x - hx) * 1.5; s.vy = (s.y - hy); }
  runCut([
    {at: 0, dur: 1.2, during: k => { vignette = Math.max(vignette, k * .6); }},
    {at: .3, fn: () => { say('The water humps up, and keeps coming.', 2.6); dogC.bark = 1.4; dogC.face = side; shakeT = .4; }},
    {at: .9, dur: 1.8, during: k => { big.k = k; big.z = 6 + k * 5; }},
    {at: 2.7, dur: 1.4, during: (k, dt) => { big.x += (hx + side * 34 - big.x) * Math.min(1, dt * 2.4); big.y += (hy - 4 - big.y) * Math.min(1, dt * 2.4); hero.dir = dir8(big.x - hero.x, big.y - hero.y); }},
    {at: 4.1, dur: .9, during: k => { big.wind = k; shakeT = Math.max(shakeT, .05); }},
    {at: 4.2, dur: .7, during: (k, dt) => { dogC.x += (hx + side * 20 - dogC.x) * Math.min(1, dt * 9); dogC.y += (hy + 1 - dogC.y) * Math.min(1, dt * 9); dogC.face = side; dogC.moving = true; dogC.run = true; dogC.ft += dt * 14; }},
    {at: 4.95, fn: () => { dogC.moving = false; dogC.bark = .6; }},
    {at: 5.05, fn: () => { big.wind = 0; flashT = .4; shakeT = .55; hitstop = .14; dogC.x = hx + side * 19; dogC.y = hy + 2;
      for (let i = 0; i < 34; i++) { const a = i / 34 * Math.PI * 2; puff(big.x - side * 10, big.y - 18, Math.cos(a) * 90, Math.sin(a) * 56, i % 2 ? 'rgba(200,170,255,A)' : 'rgba(255,255,255,A)', 0, 0, 1.1, 1); }
      for (const s of spirits) for (let k = 0; k < 8; k++) puff(s.x, s.y - 10, (Math.random() - .5) * 60, -Math.random() * 40, `rgba(${s.K.glow.join(',')},A)`, 0, 0, .9, 1);
      spirits.length = 0; shots.length = 0; }},
    {at: 5.2, dur: 1.6, during: k => { big.break = k; }},
    {at: 5.7, fn: () => { dogC.dead = true; dogC.deadScene = 'ambush'; dogC.on = false; }},
    {at: 6.9, fn: () => { big.on = false; }},
    {at: 7.6, fn: () => say2([['boy', 'He went straight at it. He didn\'t even slow down.'], ['boy', '...Hey. Hey. Come on, up you get.'], ['boy', 'He doesn\'t get up.']])},
    {at: 7.8, dur: .1, during: () => { if (convo) cut.t = 7.8; }},
    {at: 8.2, fn: () => { talkClose(); sayEl && sayEl.classList.remove('on'); document.body.classList.add('carding'); }},
    {at: 8.2, dur: 2.4, during: k => { blackout = k; vignette = .6 * (1 - k); }},
    {at: 10.6, fn: () => { dogC.dead = false; hero.inv = 0; hearts = HMAX; FIRE_ = DG_.fire; spirits = spiritsD1; beat('dogGone'); hour = 18.9; scene = 'out'; hero.x = GRAVE[0] - 20; hero.y = GRAVE[1] + 4; hero.dir = 3;
      unstick(); pending = null; parts.length = 0; uiSync(); fit(); snapCam(); cardDim = 1; vignette = 0; questSync(); }},
    {at: 10.7, dur: 1.2, during: k => { blackout = 1 - k; }},
    {at: 11.2, fn: () => { cardText = 'You carried him home.'; }},
    {at: 14.6, fn: () => { cardText = ''; }},
    {at: 15.0, dur: 2.2, during: k => { cardDim = 1 - k; blackout = 0; }},
    {at: 17.3, fn: () => { blackout = 0; vignette = 0; cardDim = 0; document.body.classList.remove('carding'); say('The porch lamp is lit. The yard is very quiet.', 3.6); }},
  ]);
}

// ---- after: the road (travellers, a wary farmer, a kid), then the Ranger ------------------------------------------------------
function roadFolk(id, x, y, row, lines, when, opt = {}) { const f = folk(id, 'wild', x, y, row, lines, opt); f.sheet2 = true; f.when = when;
  INTERACT.wild.push({x: () => f.x, y: () => f.y, r: 24, label: 'to talk', badge: () => [f.x, f.y - 34], when, act() { f.hop = .2; say2(f.lines[f.line++ % f.lines.length]); }}); return f; }
const afterCall = () => !!story.called && !story.ranger;
roadFolk('traveller2', 2540, 3918, 6, [[['traveller2', 'Afternoon. Don\'t mind us, just resting the feet.'], ['traveller3', 'He\'s resting. I\'m carrying everything.']],
  [['traveller2', 'We\'re walking to the coast. She says it\'s a week. I say it\'s a fortnight.'], ['traveller3', 'He stops for every dog. Every single dog.']], [['traveller2', 'Here. An apple for the road. You look like you need one.']]], afterCall);
roadFolk('traveller3', 2568, 3924, 5, [[['traveller3', 'We passed your place on the way through. Lovely porch. The lamp was on.']], [['traveller3', 'Every town\'s got one road in. Kindlewick\'s got a few more than it lets on.']]], afterCall, {face: -1});
roadFolk('wary', 3250, 2896, 7, [[['wary', 'That\'s far enough, thanks.'], ['wary', '...Oh. You\'re just a kid. Sorry. Funny few days.']],
  [['wary', 'Lost three ewes this week. Not to foxes. Not to anything I can find.']], [['wary', 'The old gate up the trail\'s hanging open. Wasn\'t me. Wasn\'t anyone, apparently.']]], afterCall);
roadFolk('kid', 4072, 2196, 10, [[['kid', 'Are you going up the trail? I\'m not allowed. I\'ve been up it twice.']], [['kid', 'There\'s a man sitting by the pond up there. He doesn\'t talk. I said hello four times.']],
  [['kid', 'If you see a lizard with a blue tongue, that\'s Gerald. Say hi.']]], afterCall);
const ROAD_SAID = {};
function roadSay() {
  if (!afterCall()) return;
  for (const [id, x, y, line] of [['t', 2550, 3920, 'Two travellers on the verge, packs off, sharing an apple.'], ['w', 3250, 2896, 'A farmer by the fence line, watching you come.'], ['k', 4072, 2196, 'A kid on a rock, kicking their heels.']])
    if (!ROAD_SAID[id] && Math.hypot(hero.x - x, hero.y - y) < 170) { ROAD_SAID[id] = true; say(line, 3); }
}

// ---- the Ranger: sounds stop him dead (a stagger, a line, then he goes on) -----------------------------------------------------
const FLINCH_LINES = ['...Sorry. Loud.', 'Keep going. I\'m right behind you.', 'That noise. Every time.', 'I\'m fine. I\'m fine.', 'Just... give me a second.'];
let flinchN = 0, flinchCd = 0;
function rangerFlinch(force) {
  const p = party.find(q => q.id === 'ranger'); if (!p || flinchCd > 0 || cut) return false;
  p.flinch = .7; flinchCd = force ? 2.5 : 6;
  if (flinchN < FLINCH_LINES.length && (flinchN < 3 || Math.random() < .3)) { const L = FLINCH_LINES[flinchN++]; setTimeout(() => { if (!convo && !cut) say('Ranger: ' + L, 2.4); }, 500); }
  return true;
}
function flinchStep(dt) {
  flinchCd = Math.max(0, flinchCd - dt);
  if (!FIGHTSC.has(scene)) return;
  for (const s of spirits) { if (s.state === 'attack' && !s.flinchSeen) { s.flinchSeen = true; const p = party.find(q => q.id === 'ranger'); if (p && Math.hypot(s.x - p.x, s.y - p.y) < 90) rangerFlinch(); }
    else if (s.state !== 'attack') s.flinchSeen = false; }
}

// ---- Kindlewick: rooms to go into, folk with jobs, guards on the gates ------------------------------------------------------
ROOMS12.push('pub', 'records', 'bakery', 'cottage', 'guard');
for (const r of ['pub', 'records', 'bakery', 'cottage', 'guard']) INTERACT[r] = [];
const CITY_DOORS = {};
for (const [spr, x, fy, room] of CITY_BLD) { if (!room) continue; const C = A.city[spr], x0 = x + C.door[0], x1 = x + C.door[1];
  CITY_DOORS[room] = {x0: x0 - 3, x1: x1 + 3, y0: fy - 6, y1: fy + 8, badge: [(x0 + x1) / 2, fy - 36], out: [(x0 + x1) / 2, fy + 14]};
  SCENES.wild.doors.push({...CITY_DOORS[room], to: room, at: A[room].entry, dir: 1, kind: 'press', label: 'to go in'});
  SCENES[room] = {w: 320, h: 180, room: true, zoom: 1.5, doors: [{...A[room].exit, to: 'wild', at: CITY_DOORS[room].out, dir: 0, kind: 'auto', side: 's'}]}; }
function cityFolk(id, sc, x, y, row, lines, opt = {}) { const f = folk(id, sc, x, y, row, lines, opt); f.sheet2 = true; if (opt.still) f.still = true;
  INTERACT[sc].push({x: () => f.x, y: () => f.y + (opt.reach || 0), r: opt.r || 24, label: 'to talk', badge: () => [f.x, f.y - 34], when: opt.when,
    act() { f.hop = .2; say2([[f.id, f.lines[f.line++ % f.lines.length]]]); }}); return f; }
// the first haven's new gate
cityFolk('guard', 'wild', 2378, 822, 0, ['Morning. Mind the cart ruts, they\'ll have your ankle.', 'Gate shuts at dark. Knock loud, I\'m a heavy sleeper.', 'Nothing gets past me. Except the cat. The cat gets past me.'], {still: true});
cityFolk('guard2', 'wild', 2468, 822, 1, ['They put the walls up in my nan\'s time. Never needed them. Still nice to have.', 'You\'re the egg lad. Grandma\'s eggs. Best on the hill.', 'I count the carts. Eleven today. Twelve if you count yours.'], {still: true, face: -1});
// Kindlewick's gate and streets
cityFolk('sergeant', 'wild', 9158, 2022, 0, ['Kindlewick. State your business. ...Any business. We\'re not fussy.', 'Been on this gate since Tuesday. Which Tuesday, I couldn\'t tell you.', 'Lantern Square\'s straight up the high street. Follow the music.'], {still: true});
cityFolk('captain', 'wild', 9244, 2022, 1, ['Mind your mate there. The bells get everybody, first night.', 'No dogs on the high street. Unless they\'re good ones.', 'The Undercroft\'s shut. Grille\'s been down since spring.'], {still: true, face: -1});
cityFolk('baker', 'wild', 9090, 1496, 2, ['Last loaves going cheap. Well. Going.', 'Up at three, every day. Ask me how I feel about roosters.', 'Try the apple scroll. My mum\'s recipe. She\'d hate what I\'ve done to it.']);
cityFolk('fiddler', 'wild', 9150, 1080, 3, ['(She plays faster when you watch. Then slower, to see if you\'ll stay.)', 'Request? I know four songs and all of them are this one.', 'Come back after dark. The square gets loud.'], {fr: .3});
cityFolk('dancer2', 'wild', 9188, 1102, 8, ['One, two, and turn! You\'re thinking about it. Don\'t think about it.', 'My feet hurt and I\'ve never been happier.', 'Everyone dances in Kindlewick. Even the guards, after midnight.'], {fr: .35});
cityFolk('orchardist', 'wild', 8812, 1592, 4, ['Russets this side, Pink Ladies that side. Don\'t let anyone tell you different.', 'Windfalls are free. Pickings are not.', 'Bees did well this year. So did the wasps, unfortunately.']);
cityFolk('trader', 'wild', 9700, 1112, 5, ['Everything on the cloth, a coin apiece. Everything under the cloth, ask nicely.', 'Got a compass that points to wherever you left your keys. Mostly.', 'You look like a buyer. Or a looker. I like lookers too.']);
cityFolk('elder', 'wild', 9126, 862, 9, ['The Old Square\'s through the little gate. Older than the walls. Older than me, nearly.', 'When I was a girl the whole town was the square. Look at it now.', 'Sit a while. Nobody\'s in a hurry here after sundown.']);
cityFolk('neonkid', 'wild', 9590, 1112, 10, ['The hall sign flickers on the "w". Nobody fixes it. It\'s better like that.', 'I know every shortcut. That\'s my whole job.', 'Bet you can\'t find the cat on the roofs. Nobody can.']);
cityFolk('porter', 'wild', 9262, 978, 11, ['The Tipsy Lantern. Best fire in town, second-best stew.', 'Kids in by nine, out by nine-thirty. That\'s the rule.', 'Band\'s on at dusk. They\'re loud. They\'re good, but they\'re loud.'], {still: true});
cityFolk('crier', 'wild', 9300, 1160, 9, ['Hear ye! Market Saturday! Lost: one goat, answers to "Oi"!', 'Hear ye! The Undercroft remains shut until further notice!', 'Hear ye! ...That\'s all, really. I just like saying it.']);
cityFolk('busker2', 'wild', 9470, 1420, 3, ['(A tin whistle, a tune with no ending. It goes round and round.)', 'Songs for coins. Songs for nothing, too. I\'m not proud.', 'Down those stairs there used to be music every night. Now it\'s just me up here.'], {fr: .3});
cityFolk('mum', 'wild', 8770, 1516, 4, ['Wipe your feet if you\'re coming in. You\'re coming in? Wipe your feet.', 'The little one\'s got the cat in a basket again.', 'Take an apple. Take two. We\'ve got four hundred.'], {face: -1});
// inside
cityFolk('publican', 'pub', 214, 74, 2, ['What\'ll it be? Lemonade? Lemonade.', 'Stage is free after nine. Mostly free. Some nights it\'s just the one bloke and his spoons.', 'Lanterns over the bar came from the Old Square. Older than the building.'], {r: 30, reach: 26});
cityFolk('drummer', 'pub', 50, 92, 3, ['(Tap, tap-tap, tap. On the table, the glass, your shoulder.)', 'Band\'s on a break. The break\'s been about a year.', 'You\'ve got rhythm, I can tell. It\'s in the walk.'], {fr: .3});
cityFolk('regular2', 'pub', 120, 140, 7, ['This is my chair. It knows my shape.', 'They say the Undercroft had a dance floor once. Walls shook.', 'Don\'t order the stew. Order the soup. It\'s the same stew.']);
cityFolk('recordist', 'records', 160, 72, 11, ['Browse. Touch. Don\'t lick, we had an incident.', 'That one\'s a field recording. Rain on a tin roof, forty minutes. Bestseller.', 'Music\'s just remembering out loud.'], {r: 30, reach: 26});
cityFolk('bakerin', 'bakery', 214, 80, 2, ['Mind the oven door, it bites.', 'Crusts for the ducks. Not for you. Fine, one crust.', 'The whole street wakes up to this smell. Best alarm clock there is.'], {r: 30, reach: 26});
cityFolk('orchardkid', 'cottage', 110, 120, 10, ['This is Biscuit. She\'s a cat, she just lives in the basket.', 'We\'ve got an orchard and a half. The half is the neighbours\', but they don\'t know.', 'Do you want to see my rock collection? It\'s mostly the one rock.']);
cityFolk('gran2', 'cottage', 226, 86, 9, ['Sit, sit. You look like you\'ve walked a long way.', 'Everyone here is from somewhere else, love. Even me.', 'There\'s always a bed here, if you need one. Always.'], {r: 30});
cityFolk('guardin', 'guard', 214, 82, 1, ['Gatehouse. Kettle\'s there. Help yourself, just don\'t tell the captain.', 'Spears are for show. Mostly for show. Show and leaning.', 'Lost property\'s in the barrel. Three left boots and a trumpet.'], {r: 30, reach: 26});

// ---- the haven on day 2: the grocer takes the eggs and has news ----------------------------------------------------------------
NPC_LINES.vendorEggs = [['vendor', 'Ah, Grandma\'s eggs! Lovely. Tell her ta from me.'], ['vendor', 'Tomatoes? She said that? Oh, she\'s a terrible liar, your gran. Tell her thank you.'],
  ['vendor', 'Here, a plum for the walk home. One for the dog too, if he likes plums. They all like plums.']];
NPC_LINES.sitter = ['Lovely day for it.', 'My grandson\'s teaching me cards. I let him win. Mostly I just lose.', 'The tea here is never in a hurry.'];
NPC_LINES.sweeper = ['Petals everywhere this time of year.', 'Hall\'s shut, so I\'m sweeping the steps for nobody. Very peaceful.', 'Sweep, sweep. Never quite done.'];
NPC_LINES.gardener = ['They like a drink in the evening.', 'I talk to them. The tomatoes, not the bees. The bees don\'t listen.', 'This one is my favourite pot.'];

// ---- the quest line ---------------------------------------------------------------------------------------------------------
function questText() {
  const S = story;
  if (!S.dogGone) {
    if (S.day === 1) {
      if (!S.talkedGran) return 'Find Grandma out in the yard.';
      if (choresLeft() > 0) return `Chores: ${[!S.hens && 'feed the hens', !S.wood && 'split kindling', !S.water && 'fill the trough'].filter(Boolean).join(', ')}.`;
      if (!S.jam) return 'Tell Grandma the chores are done.';
      if (!S.jamDone) return 'Take the plum jam to the neighbour, west along the back track.';
      if (!S.glimmer) return 'Head home before dark.';
      return 'Bed. The day is done.';
    }
    if (S.day === 2) {
      if (!S.eggs) return 'Grandma is calling from the yard.';
      if (!S.hasDog && !S.home2 && !S.dogFire) return 'Take the dog with you. He is by his kennel.';
      if (!S.haven1) return scene === 'haven' ? 'Find the grocer\'s cart, along the market street.' : 'Take Grandma\'s eggs to the haven. The dog knows the way.';
      if (S.chasing) return 'After him! Down the old road, east, to the stones.';
      if (!S.dungeon1Done) return S.chased ? 'Go down after the dog.' : 'Head home. South at the crossroads.';
      if (!S.home2) return 'Head home. It\'s late, and Grandma will be waiting up.';
      return 'Bed. The day is done.';
    }
    if (!S.d3talk) return 'Grandma is calling from the yard.';
    if (!S.hasDog) return 'Whistle up the dog. He is by his kennel.';
    return 'Take the dog down to the dam for a swim, past the windmill.';
  }
  if (!S.sawEmpty) return 'Find Grandma.';
  if (!S.called) return 'Rest a while. The house is very quiet.';
  if (!S.ranger) return 'Go through the old gate, up the trail from the east woods.';
  if (!S.d2room1) return 'Follow the hum to the mound by the rain pond.';
  if (!S.h2done) return 'Go on down. Follow the sound of the water.';
  if (!S.city) return 'Take the road east from the rain pond, a long way, to Kindlewick.';
  return 'Explore Kindlewick. (This is as far as the demo goes.)';
}

// ---- per-frame and on-arrival hooks ------------------------------------------------------------------------------------------
function wlStep13(dt) {
  const S = story;
  if (S.day === 2 && S.haven1 && !S.chasing && !S.chased && !S.dungeon1Done && dogC.on && !cut && !convo && Math.hypot(hero.x - J2[0], hero.y - J2[1]) < 200) chaseStart();
  if (S.day >= 3 && S.d3talk && !S.dogGone && !S.ambush && dogC.on && dam.n >= 2 && !dam.swim && !cut && !convo && Math.hypot(hero.x - DAM.x, hero.y - DAM.y) < 220) ambStart();
  if (!S.city && hero.x > 8600 && hero.y > 440 && hero.y < 2200) { beat('city'); say('Kindlewick. Walls, a gatehouse, and past it, music.', 3.6); }
  roadSay(); ix13Step();
}
function story13After(dt) {
  denyT13 = Math.max(0, denyT13 - dt);
  glimStep(dt); flinchStep(dt);
}
function sceneEntered13(from) {
  const S = story;
  if (scene === 'circle' && S.chasing && !S.chased) { dogC.on = true; dogC.wait = 0; dogC.x = MONO[0] + 16; dogC.y = MONO[1] + 12; dogC.face = -1; setTimeout(() => say('He\'s at the big stone, up on his hind legs, whining.', 3), 600); }
  if (scene === 'out' && S.day === 2 && S.dungeon1Done && !S.home2 && from === 'wild') { hour = Math.max(hour, 20.2); setTimeout(() => { if (scene === 'out' && !cut) home2(); }, 900); }
  if (scene === 'out' && S.jamDone && !S.glimmer) glim.t = -1;
  if (scene === 'hear' && S.ranger) setTimeout(() => rangerFlinch(true), 1400);
  if (scene === 'hear2') h2Enter(from);
  if ((scene === 'wild' || scene === 'dungeon' || scene === 'out') && from !== 'ambush' && spirits !== spiritsD1 && !amb.stage) { spirits = spiritsD1; FIRE_ = DG_.fire; }
  if (scene === 'dungeon') { spirits = spiritsD1; FIRE_ = DG_.fire; }
}
function items13(out, a, b, t) {
  if (scene === 'out' && story.dogFire && !story.dogGone) out.push({x: 196, y: 186, hw: 10, hh: 14, d: () => { drawDogC(a, b, t, 196, 186, 7, false);
    if (Math.floor(anim * 1.2) % 3 === 0) { g.fillStyle = 'rgba(240,240,255,.7)'; const k = (anim * 8) % 8; g.fillRect(204 + Math.round(k * .4), 172 - Math.round(k), 2, 1); g.fillRect(205 + Math.round(k * .4), 171 - Math.round(k), 1, 1); } }});
  if (scene === 'out' && glim.t > 1 && (!story.glimmer || (convo && glim.t < 30))) out.push({x: glim.x, y: 400, hw: 2, hh: 2, d: () => { const k = .35 + .65 * Math.abs(Math.sin(performance.now() / 1000 * 7) * Math.sin(performance.now() / 1000 * 2.3)); glow(glim.x, glim.y, 20, 'rgba(170,100,255,A)', .7 * k); glow(glim.x, glim.y, 8, 'rgba(220,180,255,A)', .9 * k);
    g.fillStyle = `rgba(245,230,255,${k.toFixed(2)})`; g.fillRect(glim.x - 1, glim.y - 1, 2, 2);
    for (let i = 0; i < 4; i++) { const ph = performance.now() / 1000 * 1.7 + i * 1.6, r = 4 + (ph % 1) * 9; g.fillStyle = `rgba(210,170,255,${(k * (1 - ph % 1)).toFixed(2)})`; g.fillRect(Math.round(glim.x + Math.cos(i * 2.1) * r), Math.round(glim.y - (ph % 1) * 10), 1, 1); } }});
  if (stick.on && (scene === 'out' || scene === 'wild')) out.push({x: stick.st === 'mouth' ? dogC.x : stick.x, y: (stick.st === 'mouth' ? dogC.y : stick.y) + .2, hw: 4, hh: 4, d: () => {
    let x, y; if (stick.st === 'fly') { const k = Math.min(1, stick.t / .55); x = stick.sx + (stick.x - stick.sx) * k; y = stick.sy + (stick.y - stick.sy) * k - Math.sin(k * Math.PI) * 26 + k * 14; }
    else if (stick.st === 'mouth') { x = dogC.x + dogC.face * 9; y = dogC.y - 9; } else { x = stick.x; y = stick.y; }
    g.fillStyle = '#6a4424'; g.fillRect(Math.round(x) - 4, Math.round(y) - 1, 9, 1); g.fillStyle = '#8a6036'; g.fillRect(Math.round(x) - 3, Math.round(y) - 2, 6, 1); }});
  if (wisp.on && scene === 'wild') out.push({x: wisp.x, y: wisp.y + 40, hw: 3, hh: 3, d: () => { const b_ = Math.sin(anim * 5) * 2, y = wisp.y - 14 + b_; glow(wisp.x, y, 12, 'rgba(200,150,255,A)', .5);
    g.fillStyle = '#f4e8ff'; g.fillRect(Math.round(wisp.x) - 1, Math.round(y) - 1, 3, 3); g.fillStyle = '#c8a0ff'; g.fillRect(Math.round(wisp.x) - 2, Math.round(y), 1, 1); g.fillRect(Math.round(wisp.x) + 2, Math.round(y), 1, 1); }});
}
// hooks for the playtest bot (merged into window.__scape)
function s13Hooks() { return {CHORE, DAM, AMB, CH_P, CITY_DOORS, CITY_BLD, get stick() { return stick; }, dam, amb, chase, wisp, glim, choresLeft, sleepOK13, ambStart, ambArena, granTalk13, rangerFlinch,
  get spiritsNow() { return spirits; }, get hearts() { return hearts; }, set hearts(v) { hearts = v; }, get vignette() { return vignette; }, FIGHTSC, get flinchN() { return flinchN; }, MONO, get rune() { return rune; }, wlBlock}; }

// ==== v0.13 · deeper in the hearing ruin ('hear2') ============================================================================
// Past the first room's back door: a landing, the drip hall (three ways: an echo that goes nowhere, an iron door, and a way you
// only find by following the dripping), the first fight, a bell somewhere north (follow it to a key), the iron door, the second
// fight, and a still pool at the bottom where the sound comes from. One secret off the second fight's room, found only in the
// dream slip. The map is carved from rects at load and painted once (8 px tiles); lights and sounds are live.
const H2T = 8, H2W = 96, H2H = 88;
const H2R = {                                       // rooms [x0, y0, x1, y1] in tiles (x1, y1 exclusive)
  r0: [10, 74, 25, 85], r1: [6, 46, 34, 62], r2: [46, 42, 72, 64], r3: [70, 2, 88, 10], r4: [8, 14, 34, 34], r5: [38, 2, 66, 18], r6: [2, 28, 13, 36], r7: [1, 20, 8, 28]};
const H2C = [[15, 62, 19, 74], [18, 34, 22, 46], [2, 50, 6, 54], [2, 36, 6, 50], [34, 52, 46, 56], [57, 24, 61, 42], [44, 20, 61, 24], [61, 20, 80, 24], [76, 10, 80, 20], [34, 12, 38, 16]];
const H2 = {w: H2W * H2T, h: H2H * H2T, grid: new Uint8Array(H2W * H2H), bg: null, mush: [], drips: [], cp: [136, 640], fight: null, rings: [], said: {}, bellT: 0, dripT: 0, deep: 0, nudge: null};
// gates (each is a short span of tiles that stays solid until it opens)
const H2G = {roots: [34, 52, 35, 56], door: [18, 45, 22, 46], crack: [7, 22, 8, 26], sealA: [[34, 52, 35, 56], [57, 41, 61, 42]], sealB: [[18, 33, 22, 34], [33, 12, 34, 16], [7, 22, 8, 26]]};
const H2P = {stair: [136, 672], exit: [520, 26], drip: [33 * 8, 54 * 8], bell: [79 * 8, 4 * 8 + 10], key: [79 * 8, 7 * 8 + 6], pool: [52 * 8, 9 * 8 + 4], whistle: [4 * 8, 23 * 8 + 4], chest: [66 * 8, 46 * 8]};
(function carve() {
  const G = H2.grid, set = ([x0, y0, x1, y1]) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) G[y * H2W + x] = 1; };
  for (const k in H2R) set(H2R[k]); H2C.forEach(set);
  for (let y = 4; y < 15; y++) for (let x = 42; x < 63; x++) if (((x + .5 - 52) / 9.5) ** 2 + ((y + .5 - 9) / 4.6) ** 2 < 1) G[y * H2W + x] = 2;   // the still pool
})();
const h2Tile = (tx, ty) => tx < 0 || ty < 0 || tx >= H2W || ty >= H2H ? 0 : H2.grid[ty * H2W + tx];
const inRect = (x, y, [x0, y0, x1, y1]) => x >= x0 * H2T && x < x1 * H2T && y >= y0 * H2T && y < y1 * H2T;
function h2Shut(x, y) {
  const S = story;
  if (!S.h2roots && inRect(x, y, H2G.roots)) return true;
  if (!S.h2door && inRect(x, y, H2G.door)) return true;
  if (!S.h2secret && inRect(x, y, H2G.crack)) return true;
  if (H2.fight === 'a' && H2G.sealA.some(r => inRect(x, y, r))) return true;
  if (H2.fight === 'b' && H2G.sealB.some(r => inRect(x, y, r))) return true;
  return false;
}
function h2Walk(x, y) { return h2Tile(Math.floor(x / H2T), Math.floor(y / H2T)) === 1 && !h2Shut(x, y) && !h2Pillar(x, y) && h2Tile(Math.floor(x / H2T), Math.floor((y - 3) / H2T)) === 1; }
function h2Clear(x, y) { const F = H2.fight && H2F[H2.fight]; if (!F) return h2Walk(x, y); return ((x - F.c[0]) / F.r[0]) ** 2 + ((y - F.c[1]) / F.r[1]) ** 2 < 1 && h2Walk(x, y); }
function h2Respawn() { return H2.cp.slice(); }
A.hear2 = {w: H2.w, h: H2.h, block: [], occl: []};
LOOK_NAMES.hear2 = 'The humming mound, deeper';
SCENES.hear2 = {w: H2.w, h: H2.h, dodge: true, fight: true, zone: true, doors: [
  edge(H2P.stair[0] - 14, H2P.stair[0] + 14, H2P.stair[1] - 4, H2P.stair[1] + 8, 'hear', [232, 62], 0, 's'),
  {x0: H2P.exit[0] - 12, x1: H2P.exit[0] + 12, y0: H2P.exit[1] - 8, y1: H2P.exit[1] + 6, to: 'wild', at: [4300, 1030], dir: 0, kind: 'press', badge: [H2P.exit[0], H2P.exit[1] - 26], label: 'to climb out',
    gate: () => story.h2done ? null : 'The stair climbs toward daylight. Not yet: the sound is still down here.'}]};
// the first room's back door: up into the dark doorway in its north wall
SCENES.hear.doors.push(edge(214, 254, 44, 56, 'hear2', [H2P.stair[0], H2P.stair[1] - 14], 1, 'n', () => story.d2room1 ? null : 'Something in this room is still listening. Not yet.'));
// the fights: who, where (centre and half-size of the clearing)
const H2F = {a: {c: [59 * 8, 53 * 8], r: [96, 80], homes: [['hush', 52 * 8, 49 * 8], ['echo', 66 * 8, 50 * 8], ['pip', 60 * 8, 59 * 8]], flag: 'h2a'},
  b: {c: [21 * 8, 24 * 8], r: [100, 76], homes: [['elder', 14 * 8, 20 * 8], ['echo', 28 * 8, 19 * 8], ['hush', 27 * 8, 29 * 8], ['moss', 14 * 8, 29 * 8]], flag: 'h2b'}};
let h2Spirits = null;
function h2FightStart(k) {
  const F = H2F[k]; H2.fight = k; H2.cp = [F.c[0], F.c[1] + F.r[1] - 20];
  h2Spirits = F.homes.map(([kind, x, y], i) => { const s = ambSpirit(kind, x, y, i); s.state = 'idle'; s.t = 1 + i * .3; s.seen = 0; return s; });
  spirits = h2Spirits; FIRE_ = F.c.slice(); orbs.length = 0; shots.length = 0; arrows.length = 0; atkTok = null; tokCd = 0;
  say(k === 'a' ? 'Roots creak shut across the way you came. Something here is listening.' : 'Roots grind across the doorways behind you. Four of them, this time.', 3.2);
  setTimeout(() => rangerFlinch(true), 700);
}
function h2FightEnd() {
  const k = H2.fight, F = H2F[k]; story[F.flag] = true; H2.fight = null; spirits = []; beat(F.flag);
  if (k === 'a') setTimeout(() => say2([['boy', 'Quiet. Then, far off to the north: a bell. Once. And again.'], ['ranger', '...You hear that?'], ['boy', 'Yeah. This way.']]), 900);
  else setTimeout(() => say2([['boy', 'The roots let go of the doorways. Off to the east: a low sound, like someone humming under water.']]), 900);
}
// ---- interactables down here -------------------------------------------------------------------------------------------------
INTERACT.hear2 = [];
INTERACT.hear2.push({x: H2P.drip[0] - 10, y: H2P.drip[1] + 4, r: 26, label: 'to listen', badge: [H2P.drip[0] - 10, H2P.drip[1] - 22], when: () => !story.h2roots,
  act() { say2([['boy', 'The dripping is loudest right here, behind a curtain of hanging moss.'], ['boy', 'You push your arm through. Cold air on the other side. A way through.']], () => { story.h2roots = true; for (let i = 0; i < 20; i++) puff(H2P.drip[0] + 4, H2P.drip[1] - 6 + Math.random() * 20, (Math.random() - .5) * 40, Math.random() * 20, 'rgba(90,140,80,A)', 0, 0, .7, 1); saveGame('h2roots'); }); }});
INTERACT.hear2.push({x: 20 * 8, y: 46 * 8 + 6, r: 22, label: () => items.has('h2key') ? 'to unlock' : 'to look', badge: [20 * 8, 46 * 8 - 26], when: () => !story.h2door,
  act() { if (!items.has('h2key')) say2([['boy', 'An iron door, rusted shut. A keyhole the size of your thumb.'], ['boy', 'Water drips somewhere off to the east. The other way, west, just your own footsteps coming back.']]);
    else say2([['boy', 'The little key turns, grudging. The door swings in on the dark.']], () => { story.h2door = true; items.delete('h2key'); saveGame('h2door'); }); }});
INTERACT.hear2.push({x: H2P.key[0], y: H2P.key[1] + 8, r: 22, label: 'to take the key', badge: [H2P.key[0], H2P.key[1] - 30], when: () => !!story.h2a && !story.h2door && !items.has('h2key'),
  act() { items.add('h2key'); H2.bellT = 99; say2([['boy', 'An old bell on a beam, still swaying. Tied to its rope: a little iron key.'], ['boy', 'The iron door\'s, surely. Back past the drip hall.']], () => saveGame('h2key')); }});
INTERACT.hear2.push({x: 7 * 8, y: 32 * 8, r: 24, label: 'to read', badge: [7 * 8, 30 * 8 - 12],
  act: lineTo('note', 'Scratched in the wall, low down, in a child\'s hand: a spiral, and under it a little arrow pointing back the way you came.')});
INTERACT.hear2.push({x: H2P.chest[0], y: H2P.chest[1] + 6, r: 18, label: 'to open', badge: [H2P.chest[0], H2P.chest[1] - 20], when: () => !!story.h2a && !story.h2chest,
  act() { story.h2chest = true; invAdd('coin', 6); invAdd('feather'); say2([['boy', 'A box gone soft with damp. Six coins and a grey owl feather.']], () => saveGame('h2chest')); }});
ITEMS.h2key = {name: 'Little iron key', key: true, d: 'Off a bell rope, deep in the ruin. Rusty, but it turns.'};
ITEMS.whistle = {name: 'Carved whistle', key: true, d: 'Wood, worn smooth. A dog on one side, very small. It makes no sound you can hear.'};
FULL_CIRCLE_SEEDS.push('whistle');
INTERACT.hear2.push({x: H2P.whistle[0], y: H2P.whistle[1] + 6, r: 18, label: 'to pick up', badge: [H2P.whistle[0], H2P.whistle[1] - 22], when: () => !!story.h2secret && !story.whistle,
  act() { story.whistle = true; items.add('whistle'); say2([['boy', 'On a little shelf of stone: a carved wooden whistle. A dog on one side, very small.'], ['boy', 'You blow it. Nothing you can hear. You keep it anyway.']], () => saveGame('whistle')); }});
// ---- the step: rooms start fights, the drip and the bell sound, the dream crack, the pool --------------------------------------
function h2Room(x, y) { for (const k in H2R) if (inRect(x, y, H2R[k])) return k; return ''; }
function h2Enter(from) { H2.fight = null; spirits = []; FIRE_ = [20 * 8, 54 * 8]; hearts = HMAX; orbs.length = 0; shots.length = 0; arrows.length = 0; H2.deep = 0; H2.said.deep = 0;
  if (from === 'hear') { H2.cp = [H2P.stair[0], H2P.stair[1] - 14]; if (!story.hear2in) { story.hear2in = true; setTimeout(() => say('Down here the dark is thicker. Somewhere, water drips.', 3.4), 600); } } }
function h2Step(dt) {
  const S = story, room = h2Room(hero.x, hero.y);
  if (room === 'r1' && !H2.fight) H2.cp = [20 * 8, 58 * 8];
  if (!H2.fight && room === 'r2' && !S.h2a && hero.x > 48 * 8) h2FightStart('a');
  if (!H2.fight && room === 'r4' && !S.h2b && hero.y < 32 * 8) h2FightStart('b');
  if (H2.fight && spirits.length && spirits.every(s => s.state === 'calm')) h2FightEnd();
  for (const s of spirits) { const d = Math.hypot(s.x - hero.x, s.y - hero.y), vis = d < 34 || s.state === 'windup' || s.state === 'attack' || s.state === 'dazed' || s.flash > 0 || s.soft > 0 || slip.k > .3 || s.state === 'calm' ? 1 : 0;
    s.seen = (s.seen || 0) + (vis - (s.seen || 0)) * Math.min(1, dt * (vis ? 8 : 2.5));
    s.ft = (s.ft || 0) - dt; if (s.state !== 'calm' && s.ft <= 0 && Math.hypot(s.vx, s.vy) > 4) { s.ft = .32; steps.push({x: s.x + (Math.random() < .5 ? -2 : 2), y: s.y + 1, t: 0, max: 1.4, c: s.K.glow}); } }
  for (let i = steps.length - 1; i >= 0; i--) { steps[i].t += dt; if (steps[i].t > steps[i].max) steps.splice(i, 1); }
  // the drip (until the roots are found) and the bell (after the first fight, until the key is taken): sounds you can follow
  H2.dripT -= dt; if (!S.h2roots && H2.dripT <= 0) { H2.dripT = 1.1; h2Sound(H2P.drip, 'drip'); }
  H2.bellT -= dt; if (S.h2a && !items.has('h2key') && !S.h2door && H2.bellT <= 0) { H2.bellT = 3.2; h2Sound(H2P.bell, 'bell'); if (Math.hypot(hero.x - H2P.bell[0], hero.y - H2P.bell[1]) < 260) rangerFlinch(); }
  for (let i = H2.rings.length - 1; i >= 0; i--) { H2.rings[i].t += dt; if (H2.rings[i].t > H2.rings[i].max) H2.rings.splice(i, 1); }
  for (const d of H2.drips) { d.y += 90 * dt; if (d.y > d.y1) { d.y = d.y0; H2.rings.push({x: d.x, y: d.y1, t: 0, max: .8, r: 6, c: '150,200,255'}); } }
  // the dream crack in the second fight room's west wall: only there while he slips; a punch opens it
  if (!S.h2secret && S.h2b && slip.k > .4 && hero.punch && !hero.hitDone) { const P = punchPose(); if (P.live && Math.abs(P.fx - 8 * 8) < 16 && P.fy > 20 * 8 && P.fy < 28 * 8) {
    hero.hitDone = true; S.h2secret = true; shakeT = .3; flashT = .15; for (let i = 0; i < 24; i++) puff(8 * 8, 24 * 8, (Math.random() - .5) * 80, (Math.random() - .5) * 50, 'rgba(214,196,255,A)', 0, 0, .8, 1);
    say('The crack you could only see half-asleep gives like paper. A little room behind it.', 3.4); saveGame('h2secret'); } }
  if (!S.h2secret && S.h2b && room === 'r4' && hero.x < 13 * 8 && !H2.said.crack) { H2.said.crack = 1; say('This wall hums when you\'re not looking straight at it.', 3); }
  // the still pool: the sound everyone stops at. Walk toward it.
  if (room === 'r5' && !S.h2done) {
    H2.deep += dt; if (H2.deep > .2 && !H2.said.deep) { H2.said.deep = 1; const p = party.find(q => q.id === 'ranger'); if (p) p.flinch = 5;
      say2([['boy', 'A low note comes up out of the water. You feel it in your teeth.'], ['ranger', '...'], ['boy', 'He\'s stopped dead in the doorway, white-knuckled on his bow.']]); }
    if (H2.deep > 1 && Math.random() < dt * 1.2) h2Sound(H2P.pool, 'deep');
    { const p = party.find(q => q.id === 'ranger'); if (p && H2.said.deep) p.flinch = Math.max(p.flinch || 0, .4); }                // he stays stopped until the boy walks to it
    if (Math.hypot(hero.x - H2P.pool[0], (hero.y - H2P.pool[1] - 44) * 1.4) < 50 && !convo) { beat('h2done'); const p = party.find(q => q.id === 'ranger'); if (p) p.flinch = 0;
      say2([['boy', 'The closer you get, the quieter it is. At the edge, nothing at all. Just water, very still.'], ['ranger', '...Huh.'], ['ranger', 'Thought it\'d be worse up close.'], ['boy', 'Me too.'],
        ['boy', 'Far down in the pool, something like a door. Not yet.'], ['ranger', 'There\'s a stair out, top corner. Daylight. Come on.']], () => saveGame('h2done')); } }
}
// a sound at a spot: rings there, and a tiny panned tone (quieter with distance)
function h2Sound(at, kind) {
  const [x, y] = at, d = Math.hypot(x - hero.x, y - hero.y);
  H2.rings.push({x, y, t: 0, max: kind === 'bell' ? 1.6 : kind === 'deep' ? 2.2 : .9, r: kind === 'bell' ? 26 : kind === 'deep' ? 40 : 10, c: kind === 'bell' ? '255,230,160' : kind === 'deep' ? '190,150,255' : '150,210,255'});
  // v0.14: no sound effects: the ring is the sound
}
// ---- painting the ruin once ------------------------------------------------------------------------------------------------------
function h2Paint() {
  const c = document.createElement('canvas'); c.width = H2.w; c.height = H2.h; const x = c.getContext('2d'), G = H2.grid, T = H2T;
  const R = (a, b, s) => wlH(a, b, s), id = x.createImageData(H2.w, H2.h), D_ = id.data;
  // floor: violet flagstones (a jittered cell pattern, mortar where two cells meet), wall tops near-black, water
  const CS = 15, seeds = (i, j) => [i * CS + R(i, j, 3) * CS, j * CS + R(i, j, 4) * CS];
  for (let py = 0; py < H2.h; py++) for (let px = 0; px < H2.w; px++) {
    const t = G[(py >> 3) * H2W + (px >> 3)], o = (py * H2.w + px) * 4; let r, g_, b;
    if (t === 1 || t === 2) {
      const i0 = Math.floor(px / CS), j0 = Math.floor(py / CS); let d1 = 1e9, d2 = 1e9, ci = 0;
      for (let j = j0 - 1; j <= j0 + 1; j++) for (let i = i0 - 1; i <= i0 + 1; i++) { const [sx, sy] = seeds(i, j), d = (sx - px) ** 2 + (sy - py) ** 2; if (d < d1) { d2 = d1; d1 = d; ci = i * 31 + j; } else if (d < d2) d2 = d; }
      const edge = Math.sqrt(d2) - Math.sqrt(d1) < 1.3, v = R(ci, 7, 9) * .12 + wlN(px, py, 40, 11) * .1;
      r = 44 + v * 60; g_ = 33 + v * 40; b = 66 + v * 70; if (edge) { r = 28; g_ = 20; b = 44; }
      const dk = ((px / 8 - 52) / 9.5) ** 2 + ((py / 8 - 9) / 4.6) ** 2;
      if (dk < 1) { const w = Math.sin(px * .35 + py * .9) > .93 ? 1 : 0; r = 58 + w * 40; g_ = 34 + w * 30; b = 150 + w * 50; if (dk < .45) { r -= 14; g_ -= 8; b -= 26; } if (dk > .9) { r = 40; g_ = 28; b = 96; } }
      else if (dk < 1.13) { r = 72 + v * 40; g_ = 60 + v * 30; b = 104 + v * 40; if (dk < 1.04) { r = 24; g_ = 16; b = 40; } }
    } else { r = 15; g_ = 11; b = 26; if (R(px >> 2, py >> 2, 5) < .05) { r = 24; g_ = 18; b = 38; } }
    D_[o] = r; D_[o + 1] = g_; D_[o + 2] = b; D_[o + 3] = 255; }
  x.putImageData(id, 0, 0);
  // wall faces: violet brick on every wall tile that has floor below it; a lit top edge round every wall
  for (let ty = 0; ty < H2H; ty++) for (let tx = 0; tx < H2W; tx++) {
    if (G[ty * H2W + tx]) continue; const below = h2Tile(tx, ty + 1) >= 1;
    if (below) { const X = tx * T, Y = ty * T;
      x.fillStyle = '#4a3a74'; x.fillRect(X, Y, T, T);
      x.fillStyle = '#2a1f44'; x.fillRect(X, Y + 3, T, 1); x.fillRect(X, Y + 7, T, 1); x.fillRect(X + ((tx + ty) % 2 ? 1 : 5), Y, 1, 3); x.fillRect(X + ((tx + ty) % 2 ? 5 : 1), Y + 4, 1, 3);
      x.fillStyle = '#5a4a88'; x.fillRect(X, Y, T, 1);
      if (R(tx, ty, 21) < .1) { x.fillStyle = '#7a68b0'; x.fillRect(X + 2, Y + 1, 4, 1); x.fillRect(X + 5, Y + 1, 1, 3); x.fillRect(X + 3, Y + 3, 3, 1); x.fillRect(X + 3, Y + 2, 1, 1); }   // a little spiral glyph
      if (R(tx, ty, 22) < .35) { x.fillStyle = R(tx, ty, 23) < .5 ? '#2e6a4a' : '#3f8a5a'; const n = 2 + Math.floor(R(tx, ty, 24) * 4); for (let k = 0; k < n; k++) x.fillRect(X + Math.floor(R(tx, k, 25) * 8), Y + Math.floor(R(k, ty, 26) * 6), 1, 1 + Math.floor(R(tx + k, ty, 27) * 4)); }   // roots and moss down the face
      x.fillStyle = 'rgba(10,6,20,.4)'; x.fillRect(X, Y + T, T, 2); }
    x.fillStyle = '#3b2d5a';
    if (!below && h2Tile(tx, ty + 2) >= 1 && h2Tile(tx, ty + 1) === 0) x.fillRect(tx * T, ty * T + T - 1, T, 1);
    if (h2Tile(tx + 1, ty) >= 1) x.fillRect(tx * T + T - 1, ty * T, 1, T);
    if (h2Tile(tx - 1, ty) >= 1) x.fillRect(tx * T, ty * T, 1, T);
    if (h2Tile(tx, ty - 1) >= 1) x.fillRect(tx * T, ty * T, T, 1);
  }
  // floor clutter: moss tufts, pebbles, rubble along the walls (the rich edge), puddles; mushrooms by the walls
  for (let ty = 0; ty < H2H; ty++) for (let tx = 0; tx < H2W; tx++) { if (G[ty * H2W + tx] !== 1) continue; const X = tx * T, Y = ty * T, edgeT = !h2Tile(tx - 1, ty) || !h2Tile(tx + 1, ty) || !h2Tile(tx, ty - 1) || !h2Tile(tx, ty + 1);
    const r1 = R(tx, ty, 31);
    if (edgeT && r1 < .55) { x.fillStyle = r1 < .2 ? '#2e6a4a' : r1 < .35 ? '#3f8a5a' : '#5a4a7a'; for (let k = 0; k < 5; k++) x.fillRect(X + Math.floor(R(tx, k, 32) * 7), Y + Math.floor(R(k, ty, 33) * 7), 1 + (k % 2), 1); }
    else if (r1 < .07) { x.fillStyle = '#5a4a7a'; x.fillRect(X + 2, Y + 4, 3, 2); x.fillStyle = '#7a6a9a'; x.fillRect(X + 2, Y + 4, 2, 1); }
    else if (r1 > .985) { x.fillStyle = 'rgba(60,90,160,.5)'; x.beginPath(); x.ellipse(X + 4, Y + 4, 5, 2, 0, 0, 7); x.fill(); }
    if (edgeT && R(tx, ty, 34) < .08) H2.mush.push([X + 4, Y + 6, R(tx, ty, 35) < .4 ? 1 : 0]); }
  // set pieces: broken pillars, the pool's lip, the stairs
  const pillar = (px, py) => { x.fillStyle = '#140f22'; x.fillRect(px - 5, py - 2, 11, 3); x.fillStyle = '#3a2c5c'; x.fillRect(px - 4, py - 22, 9, 21); x.fillStyle = '#4a3a74'; x.fillRect(px - 4, py - 22, 9, 2); x.fillRect(px - 4, py - 14, 9, 1);
    x.fillStyle = '#6a58a0'; x.fillRect(px - 1, py - 18, 3, 1); x.fillRect(px + 1, py - 18, 1, 3); x.fillStyle = '#2e6a4a'; x.fillRect(px - 4, py - 23, 3, 1); x.fillRect(px + 2, py - 23, 2, 1); };
  H2.pillars = [[9 * 8, 50 * 8], [31 * 8, 50 * 8], [49 * 8, 45 * 8], [69 * 8, 45 * 8], [11 * 8, 17 * 8], [31 * 8, 17 * 8], [41 * 8, 5 * 8], [64 * 8, 5 * 8], [73 * 8, 5 * 8], [86 * 8, 5 * 8]];
  for (const [px, py] of H2.pillars) pillar(px, py);
  
  for (const [sx, sy, up] of [[H2P.stair[0], H2P.stair[1], 0], [H2P.exit[0], H2P.exit[1], 1]]) for (let k = 0; k < 4; k++) { x.fillStyle = k % 2 ? '#2a1f44' : '#5a4a88'; x.fillRect(sx - 12, sy + (up ? -10 + k * 3 : k * 3 - 2), 24, 2); }
  H2.drips = [0, 1, 2].map(i => ({x: H2P.drip[0] - 2 + i * 3, y0: H2P.drip[1] - 18 - i * 7, y1: H2P.drip[1] + 10, y: H2P.drip[1] - 18 - i * 11}));
  H2.bg = c; return c;
}
// pillars stand in the way (feet only)
function h2Pillar(x, y) { return (H2.pillars || []).some(([px, py]) => Math.abs(x - px) < 6 && y > py - 4 && y < py + 2); }
const H2DARK = document.createElement('canvas'), h2d = H2DARK.getContext('2d');
function drawHear2(cx, cy) {
  if (!H2.bg) h2Paint();
  const S = story;
  g.fillStyle = '#07060c'; g.fillRect(0, 0, W, H); g.setTransform(1, 0, 0, 1, -cx, -cy);
  g.drawImage(H2.bg, 0, 0);
  for (let k = 0; k < 4; k++) { g.fillStyle = 'rgba(190,160,255,.1)'; g.fillRect(Math.round(52 * 8 - 40 + Math.sin(anim * .4 + k * 2) * 14), Math.round(9 * 8 - 14 + k * 9 + Math.sin(anim * .7 + k) * 2), 34, 1); }
  // gates: the root curtain, the iron door, the dream crack (seen only in the slip), the fights' root seals
  const roots = (x0, y0, w, h, k = 1) => { for (let i = 0; i < w; i += 2) { const len = h * (.6 + .4 * Math.sin(i * 1.7 + 1)) * k; g.fillStyle = i % 4 ? '#2e5a3a' : '#3f7a4a'; g.fillRect(x0 + i, y0, 1, Math.round(len)); if (i % 6 === 0) { g.fillStyle = '#5aa86a'; g.fillRect(x0 + i, y0 + Math.round(len) - 1, 1, 1); } } };
  if (!S.h2roots) roots(34 * 8 - 2, 51 * 8, 10, 40);
  if (!S.h2door) { const X = 18 * 8, Y = 44 * 8; g.fillStyle = '#1a1424'; g.fillRect(X, Y, 32, 14); g.fillStyle = '#5a5068'; g.fillRect(X + 1, Y + 1, 30, 12); g.fillStyle = '#3a3448'; for (let i = 0; i < 4; i++) g.fillRect(X + 3 + i * 7, Y + 1, 1, 12); g.fillStyle = '#7a6a50'; g.fillRect(X + 15, Y + 6, 2, 3); g.fillStyle = '#8a4a2a'; g.fillRect(X + 4, Y + 10, 3, 1); g.fillRect(X + 22, Y + 3, 2, 1); }
  if (H2.fight) for (const [x0, y0, x1, y1] of H2G['seal' + H2.fight.toUpperCase()]) roots(x0 * 8, y0 * 8 - 10, (x1 - x0) * 8, (y1 - y0) * 8 + 16);
  if (!S.h2secret) { const k = slip.k; if (k > .05) { g.globalAlpha = Math.min(1, k * 1.3); g.fillStyle = '#e8d8ff'; for (let j = 0; j < 30; j++) g.fillRect(8 * 8 - 1 + Math.round(Math.sin(j * 1.3) * 2), 21 * 8 + j, 2, 1); glow(8 * 8, 24 * 8, 22, 'rgba(214,196,255,A)', .4 * k); g.globalAlpha = 1; } }
  // the bell (sways after the first fight), the key on its rope, the chest, the whistle on its shelf
  { const [bx, by] = H2P.bell, ring = S.h2a && !items.has('h2key') && !S.h2door, sw = ring ? Math.sin(anim * 3) * 3 : 0; g.fillStyle = '#3a2a1a'; g.fillRect(bx - 10, by - 18, 20, 2);
    g.fillStyle = '#c8a050'; g.fillRect(Math.round(bx - 4 + sw), by - 16, 9, 7); g.fillStyle = '#e8c870'; g.fillRect(Math.round(bx - 3 + sw), by - 15, 3, 4); g.fillStyle = '#8a6a30'; g.fillRect(Math.round(bx - 5 + sw), by - 9, 11, 1);
    g.fillStyle = '#9a8a70'; g.fillRect(Math.round(bx + sw * .5), by - 8, 1, 12);
    if (!items.has('h2key') && !S.h2door) { g.fillStyle = '#b0a8b8'; g.fillRect(Math.round(bx - 1 + sw * .3), by + 3, 3, 2); g.fillRect(Math.round(bx + sw * .3), by + 5, 1, 3); if (Math.floor(anim * 2) % 3 === 0) { g.fillStyle = '#fff'; g.fillRect(Math.round(bx + 2 + sw * .3), by + 2, 1, 1); } } }
  if (!S.h2chest) { const [x, y] = H2P.chest; g.fillStyle = '#1a1018'; g.fillRect(x - 7, y - 8, 14, 9); g.fillStyle = S.h2a ? '#6a4a30' : '#4a3424'; g.fillRect(x - 6, y - 7, 12, 7); g.fillStyle = '#8a6a40'; g.fillRect(x - 6, y - 7, 12, 1); g.fillStyle = '#c8a050'; g.fillRect(x - 1, y - 5, 2, 2); }
  if (S.h2secret && !S.whistle) { const [x, y] = H2P.whistle; g.fillStyle = '#4a3a74'; g.fillRect(x - 6, y - 4, 12, 3); g.fillStyle = '#c8a070'; g.fillRect(x - 3, y - 6, 6, 2); g.fillStyle = '#8a6040'; g.fillRect(x + 2, y - 6, 1, 2); glow(x, y - 5, 10, 'rgba(255,230,180,A)', .25); }
  // sound rings: where a sound comes from, so you can follow it with your eyes as well
  for (const r of H2.rings) { const k = r.t / r.max; g.strokeStyle = `rgba(${r.c},${(.6 * (1 - k)).toFixed(2)})`; g.lineWidth = 1; for (const m of [1, .55]) { g.beginPath(); g.ellipse(Math.round(r.x) + .5, Math.round(r.y) + .5, 2 + k * r.r * m, 1 + k * r.r * .45 * m, 0, 0, 7); g.stroke(); } }
  if (!S.h2roots) for (const d of H2.drips) { g.fillStyle = 'rgba(170,210,255,.8)'; g.fillRect(Math.round(d.x), Math.round(d.y), 1, 2); }
  for (const s of steps) { const k = 1 - s.t / s.max; g.fillStyle = `rgba(${s.c.join(',')},${(.6 * k).toFixed(2)})`; g.fillRect(Math.round(s.x), Math.round(s.y), 2, 1); }
  // everything that stands
  const items_ = [heroItem({night: sheet.night}, 'night', 'night', 0, [])];
  for (const s of spirits) items_.push({x: s.x, y: s.y, hw: 11, hh: 24 + s.z, d: () => { const a0 = g.globalAlpha, q0 = pipQ.length; g.globalAlpha = Math.max(0, Math.min(1, s.seen || 0)); if ((s.seen || 0) > .02) drawSpirit(s); g.globalAlpha = a0; if ((s.seen || 0) < .7) pipQ.length = q0; }});
  for (const o of orbs) if (!o.taken) items_.push({x: o.x, y: o.y, hw: 4, hh: 10, d: () => drawOrb(o)});
  for (const o of shots) items_.push({x: o.x, y: o.y, hw: 4, hh: 14, d: () => drawShot(o)});
  drawSorted(items_, [], {}, 'night', 'night', 0);
  drawParts(); drawFx();
  // the dark: a pool of light round the boy, round each glowing mushroom, the pool, the bell
  g.setTransform(1, 0, 0, 1, 0, 0);
  if (H2DARK.width !== W || H2DARK.height !== H) { H2DARK.width = W; H2DARK.height = H; }
  h2d.globalCompositeOperation = 'source-over'; h2d.clearRect(0, 0, W, H); h2d.fillStyle = 'rgba(4,3,12,.74)'; h2d.fillRect(0, 0, W, H); h2d.globalCompositeOperation = 'destination-out';
  const hole = (x, y, r, k) => { const gr = h2d.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(0,0,0,${k})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); h2d.fillStyle = gr; h2d.fillRect(x - r, y - r, r * 2, r * 2); };
  hole(hero.x - cx, hero.y - 14 - cy, 100, 1);
  for (const [mx, my] of H2.mush) if (Math.abs(mx - cx - W / 2) < W && Math.abs(my - cy - H / 2) < H) hole(mx - cx, my - cy, 34, .8);
  for (const s of spirits) if (s.state !== 'calm' && (s.seen || 0) > .3) hole(s.x - cx, s.y - 14 - cy, 30, .5);
  hole(H2P.pool[0] - cx, H2P.pool[1] - cy, 110, .7); if (S.h2a) hole(H2P.bell[0] - cx, H2P.bell[1] - cy, 40, .6);
  g.drawImage(H2DARK, 0, 0);
  g.setTransform(1, 0, 0, 1, -cx, -cy);
  H2.mush.forEach(([mx, my, c], i) => { if (Math.abs(mx - cx - W / 2) > W || Math.abs(my - cy - H / 2) > H) return; const p = Math.sin(anim * 1.6 + i * 1.3) > .4 ? 1 : 0;
    g.fillStyle = c ? '#ff7ac8' : '#5ef0d8'; g.fillRect(mx - 1, my - 3, 3, 1); g.fillRect(mx - 2, my - 2, 5, 1); g.fillStyle = '#d8d0e8'; g.fillRect(mx, my - 1, 1, 2); glow(mx, my - 2, 9, c ? 'rgba(255,120,200,A)' : 'rgba(90,255,220,A)', .22 + .1 * p); });
  // an edge-of-screen nudge toward a sound you can't see yet
  for (const r of H2.rings) { if (r.t > .05 || (Math.abs(r.x - cx - W / 2) < W / 2 - 10 && Math.abs(r.y - cy - H / 2) < H / 2 - 10)) continue; const dx = r.x - hero.x, dy = r.y - hero.y, d = Math.hypot(dx, dy); if (d > 520) continue;
    H2.nudge = {x: dx / d, y: dy / d, t: .9, c: r.c}; }
  if (H2.nudge && H2.nudge.t > 0) { H2.nudge.t -= 1 / 60; const n = H2.nudge, ex = cx + W / 2 + n.x * (W / 2 - 14), ey = cy + H / 2 + n.y * (H / 2 - 14); g.strokeStyle = `rgba(${n.c},${(n.t * .7).toFixed(2)})`; g.lineWidth = 1;
    for (const m of [6, 10]) { g.beginPath(); g.arc(ex, ey, m * (1.4 - n.t * .4), Math.atan2(n.y, n.x) - .7, Math.atan2(n.y, n.x) + .7); g.stroke(); } }
  placeTalk(cx, cy);
  g.setTransform(1, 0, 0, 1, 0, 0);
}
function h2Hooks() { return {H2, H2R, H2P, H2F, h2Walk, h2Room, h2FightStart, h2Paint, get h2Spirits() { return h2Spirits; }}; }

// ==== v0.13 · a world you can poke at ==========================================================================================
// Breakables (tall grass, pots, crates, barrels, sacks, the neighbour's fence): a punch breaks them, they drop a coin or a thing.
// Enter on the world's props for a look (wells, troughs, notice boards, windows, graves...). A handful of small secrets.
// Consequences: the neighbour remembers his fence; the storekeeper puts prices up once. All of it is saved (story.broken / story.mem).
const BRK = /^(grass_|pots$|barrel|c_barrel|crate_|c_crate|bucket$|sack$|picket$|fencefrag$|old$|rail$)/;
const IXR = (id, s) => wlH(id, 3, s);                                                      // a fixed roll per object (same every visit)
function brkOk(o) { if (!BRK.test(o.s)) return false; if (o.tag === 'fence' || /^(picket|fencefrag|old|rail)$/.test(o.s)) return (o.x < 2000 && o.y > 4400) || o.x > 8600; return true; }
function ixInit() { if (!story.broken || typeof story.broken !== 'object') story.broken = {}; if (!story.mem || typeof story.mem !== 'object') story.mem = {};
  if (!story.mem.v15map) { story.broken = {}; for (const k in story.mem) if (/^l\d+$/.test(k)) delete story.mem[k]; story.mem.v15map = 1; } }   // v0.15
function brkApply() {                                                                       // after load: take away what's already broken
  ixInit(); if (!WL_READY) return;
  for (const id in story.broken) { const o = WL_OBJ[+id]; if (o && !o.gone) brkRemove(o); }
}
const BRK_GONE = [], DBR_CELLS = [];
function brkRemove(o) {
  o.gone = true; BRK_GONE.push(o); const b = WL_BUCK.get((o.x >> 8) + ',' + (o.y >> 8)); if (b) { const i = b.indexOf(o); if (i >= 0) b.splice(i, 1); }
  if (o.tag === 'grass') return;
  const w = o.I.r[2], hw = Math.max(4, Math.min(14, w / 2 - 1));
  for (let y = o.y - 6; y <= o.y + 2; y += 2) for (let x = o.x - hw; x <= o.x + hw; x += 2) cgSet(x | 0, y | 0, 0);
}
function brkHit(o) {
  ixInit(); const id = WL_OBJ.indexOf(o), grass = o.tag === 'grass' || /^grass_/.test(o.s), fence = /picket|fence|^old$|^rail$/.test(o.s);
  const col = grass ? ['rgba(120,200,90,A)', 'rgba(170,230,120,A)'] : /pots/.test(o.s) ? ['rgba(200,120,80,A)', 'rgba(160,90,60,A)'] : /sack/.test(o.s) ? ['rgba(220,200,150,A)', 'rgba(240,230,190,A)'] : ['rgba(170,120,70,A)', 'rgba(120,80,50,A)'];
  for (let i = 0; i < (grass ? 12 : 16); i++) puff(o.x + (Math.random() - .5) * 8, o.y - 6, (Math.random() - .5) * 70, -20 - Math.random() * 40, col[i % 2], 0, 30 + Math.random() * 30, .7, grass ? 1 : 2);
  if (!grass) shakeT = Math.max(shakeT, .08);
  brkRemove(o); if (!grass) story.broken[id] = 1;
  const r = IXR(id, 7);                                                                     // what falls out
  if (grass) { if (r < .14) ixDrop(o, 'coin', 1); else if (r > .96) ixDrop(o, 'bloom', 1); }
  else if (/pots/.test(o.s)) { story.mem.pots = (story.mem.pots || 0) + 1; if (story.mem.pots === 13) { ixDrop(o, 'coin', 5); say2([['note', 'Inside the thirteenth pot, a folded note: "Please stop breaking my pots." It isn\'t signed.']]); } else if (r < .5) ixDrop(o, 'coin', 1 + (r < .15 ? 1 : 0)); }
  else if (/crate_ap|c_crate/.test(o.s)) ixDrop(o, r < .5 ? 'apple' : 'coin', r < .5 ? 1 : 2);
  else if (/crate|barrel/.test(o.s)) { if (r < .6) ixDrop(o, 'coin', 1 + Math.floor(r * 4)); else if (r < .8) ixDrop(o, 'twine', 1); }
  else if (/sack|bucket/.test(o.s)) { if (r < .5) ixDrop(o, 'coin', 1); }
  // who saw it
  if (fence && o.x < 2000 && !story.mem.fence) story.mem.fence = 1;
  if (!grass && LANE_DOORS.store && Math.hypot(o.x - LANE_DOORS.store.out[0], o.y - LANE_DOORS.store.out[1]) < 260 && !story.mem.shop) story.mem.shop = 1;
  if (!grass) saveGame('break');
}
function ixDrop(o, item, n) {
  if (item === 'coin') { invAdd('coin', n); sfx.coin && sfx.coin(); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; puff(o.x, o.y - 6, Math.cos(a) * 30, Math.sin(a) * 18 - 12, 'rgba(255,230,120,A)', 0, 0, .5, 1); } say(n > 1 ? `${n} coins.` : 'A coin.', 1.6); }
  else { invAdd(item, n); puff(o.x, o.y - 6, 0, -20, 'rgba(255,240,180,A)', 0, 0, .5, 1); say('You find: ' + ITEMS[item].name.toLowerCase() + '.', 2); }
}
const SCARECROWS = WL_PLACES.filter(([k]) => k === 'scarecrow').map(([, x, y]) => [x, y]);
// the punch lands on the nearest breakable in front of him
function brkStep() {
  if (!hero.punch || hero.hitDone || !WL_READY) return; const P = punchPose(); if (!P.live) return;
  let best = null, bd = 13;
  for (let j = (P.fy >> 8) - 1; j <= (P.fy >> 8) + 1; j++) for (let i = (P.fx >> 8) - 1; i <= (P.fx >> 8) + 1; i++) { const b = WL_BUCK.get(i + ',' + j); if (!b) continue;
    for (const o of b) { if (o.gone || !brkOk(o)) continue; const d = Math.hypot(o.x - P.fx, (o.y - 5 - P.fy) * 1.2); if (d < bd) { bd = d; best = o; } } }
  if (best) { hero.hitDone = true; brkHit(best); return; }
  for (const [sx, sy] of SCARECROWS) if (Math.hypot(sx - P.fx, sy - 14 - P.fy) < 14) { hero.hitDone = true; ixInit(); story.mem.crow = (story.mem.crow || 0) + 1; puff(sx, sy - 20, 0, -20, 'rgba(230,200,120,A)', 0, 0, .5, 2);
    if (story.mem.crow === 3) say2([['boy', 'His hat comes off and rolls into the furrow. He looks a lot less sure of himself without it.']]); else if (story.mem.crow < 3) say('Straw everywhere. He takes it well.', 1.8); }
}
// ---- looking at things --------------------------------------------------------------------------------------------------------
const LOOKS = {
  well: ['A well with a mossy lip. You drop a pebble. A long time later: plink.', 'Cold air comes up the shaft, smelling of stone and something like rain.'],
  noticeboard: ['LOST: one goat, answers to "Oi". FOUND: one goat, does not answer to anything.', 'A notice about the creek bridge, three seasons old. Someone has drawn a duck on it.', 'Dance at the hall, Saturday. The "Saturday" has been crossed out four times.'],
  trough: ['The trough is full and green at the edges. A water spider skates across.', 'Tadpoles. Hundreds. They all go still when your shadow falls on them.'],
  tank: ['A corrugated tank. You knock on it: half full, by the sound.', 'Somebody has painted a sunflower on the tank. It\'s peeling, but it\'s trying.'],
  windmill: ['The windmill ticks round. The tail fin has a dent from a hailstorm before you were born.'],
  mailbox: ['An old letterbox. Empty, except for a very settled spider.', 'Flag down. Nothing in it but a pine cone somebody posted as a joke.'],
  cartwheel: ['A cartwheel, three spokes missing. Ivy is trying to finish it.'], wheelbarrow: ['A wheelbarrow with a flat tyre, full of rainwater and one leaf.'],
  shed: ['Through the crack in the door: tools on nails, each one drawn round in pencil so you know where it goes.', 'A shed. It smells of oil and old apples.'],
  woodpile: ['Split wood, stacked bark-up so the rain runs off. Someone knew what they were doing.'], chopblock: ['An axe-scarred block. The axe is gone, put away properly.'],
  bench: ['A bench, worn pale where people sit. Two initials carved in a heart, and one of them scratched out.'],
  lamppost: ['A lamppost. Moths have already booked it for tonight.'], stonelantern: ['A stone lantern. Wax drips down one side, still soft.'],
  ruin: ['Old stones fitted without mortar. They\'ve stood longer than anything else out here.'], cabin: ['Through the window: a table set for two, and dust on both plates.'],
  farmhouse: ['Lace curtains. A cat on the sill watches you the whole time you watch it.'], kennel: ['A kennel with a name painted over the door, too faded to read.'],
  pump: ['A hand pump. Two strokes and it coughs up water so cold it hurts your teeth.'], planter: ['Geraniums in a cut-down barrel. Somebody waters them every morning.'],
  flowercart: ['A cart of cut flowers in buckets. A card: "Pay what they\'re worth to you."'], cafetable: ['Two cups, one with lipstick on the rim. Still warm.'],
  streettree: ['A street tree in an iron collar. Somebody has hung a little wooden bird on the lowest branch.'],
  cairn: ['Stones piled neat by careful hands. Scratched on the top one: BESS. A GOOD MARE.', 'A cairn. People add a stone when they pass. You add one.'],
  snag: ['A dead tree, white as bone. A kookaburra on the top branch is laughing at something.'], bale: ['A hay bale. It\'s warm in the middle, like it\'s been asleep.'],
  scarecrow: ['A scarecrow in a good wool hat, better than the one you\'ve got.'], sawhorse: ['A sawhorse with every leg a different length, somehow still level.'],
  tower: ['A wall tower, slate roof, a pennant gone pink with weather.'], gatearch: ['The gate arch. Initials cut into the keystone, a date, and a tiny carved apple.'],
  banner: ['A banner with a lantern stitched on it. One corner has been mended in a different colour.'],
  c_stall_fruit: ['Russets, Pink Ladies, a box of windfalls marked FREE (TAKE TWO, NOT TEN).'], c_stall_flower: ['Buckets of dahlias the size of your head. They smell like pepper.'],
  c_stall_bread: ['Cob loaves, scrolls, a sign: "Yesterday\'s bread, today\'s price."'], c_undercroft: ['Stairs down behind an iron grille. Faded posters for bands. Music must have come up these stairs every night once.'],
  c_hall: ['The music hall: THE LOW NOTE in tubes of light, one letter flickering. Muffled drums through the doors.'],
  c_house: ['Through the window: a family at dinner, everyone talking at once. The littlest one waves at you.', 'A window box of herbs. Inside, somebody practising the fiddle, badly, happily.', 'Curtains drawn. A radio playing something soft.'],
  c_cottage: ['Through the window: a kitchen hung with drying apples on strings.', 'A cottage window. A cat asleep in a fruit bowl.'],
  c_shop: ['Shop windows stacked with jars, maps, a stuffed owl wearing a tiny hat.', 'CLOSED, says the sign, and under it, smaller: "probably".'],
  c_tailor: ['A tailor\'s dummy in the window wearing a coat with forty buttons. You count. Forty-one.'], c_stable: ['A horse looks out over the half-door, decides you have no apples, and looks away.'],
  lane_: ['Through the window: shelves, warm light, someone reading with their feet up.'],
};
function lookKey(s) { if (s.startsWith('c_house') || s === 'c_records' || s === 'c_pub' || s === 'c_guard' || s === 'c_bakery') return 'c_house'; if (s.startsWith('c_cottage')) return 'c_cottage'; if (s.startsWith('c_shop')) return 'c_shop';
  if (s.startsWith('cairn')) return 'cairn'; if (s.startsWith('snag')) return 'snag'; if (s.startsWith('lane_')) return 'lane_'; if (s === 'cabin_broken') return 'cabin'; return LOOKS[s] ? s : null; }
let lookT = null;
function lookStep() {
  lookT = null; if (!WL_READY || convo || talk.on) return; let bd = 1e9;
  for (let j = (hero.y >> 8) - 1; j <= (hero.y >> 8) + 1; j++) for (let i = (hero.x >> 8) - 1; i <= (hero.x >> 8) + 1; i++) { const b = WL_BUCK.get(i + ',' + j); if (!b) continue;
    for (const o of b) { if (o.gone) continue; const k = lookKey(o.s); if (!k) continue; const w = o.I.r[2], big = w > 50, lx = big ? o.x - w * .3 : o.x, ly = o.y + (big ? 6 : 3), r = big ? 22 : 16;
      const d = Math.hypot(hero.x - lx, (hero.y - ly) * 1.25); if (d < r && d < bd) { bd = d; lookT = {o, k, x: lx, y: ly, big}; } } }
}
INTERACT.wild.push({x: () => lookT ? lookT.x : -999, y: () => lookT ? lookT.y : -999, r: 24, label: () => lookT && lookT.big ? 'to peek in' : 'to look', badge: () => lookT ? [lookT.x, lookT.o.y - Math.min(60, lookT.o.I.r[3]) - 4] : [0, 0], when: () => !!lookT,
  act() { const T = lookT, L = LOOKS[T.k], id = WL_OBJ.indexOf(T.o); ixInit(); const n = story.mem['l' + id] = (story.mem['l' + id] || 0) + 1;
    if (T.k === 'well' && n === 3) { say2([['boy', 'You drop a third pebble. Plink. Then, very faintly, a plink back up.']]); return; }
    if (T.k === 'windmill' && n === 5) { say2([['boy', 'The windmill creaks something that sounds a lot like "g\'day".']]); return; }
    if (T.k === 'scarecrow' && story.mem.crow >= 3 && !story.mem.hat) { story.mem.hat = 1; say2([['boy', 'You put his hat back on. He looks enormously relieved.']]); return; }
    say2([['boy', L[(id + n - 1) % L.length]]]); }});
// ---- small secrets (more above: the 13th pot, the third pebble, the scarecrow's hat, the windmill's g'day) ---------------------
Object.assign(ROLES, {dsign: 'Sign'});
INTERACT.wild.push({x: 1420, y: 1552, r: 18, label: 'to look', badge: [1420, 1522], act() { ixInit(); const n = story.mem.frog = (story.mem.frog || 0) + 1;
  if (n === 1) say2([['boy', 'In the reeds, a frog is sitting on a coin. It looks at you. It will not move.']]); else if (n === 2) { say2([['boy', 'The frog has moved. The coin hasn\'t. You take it. It feels like a fair deal.']]); invAdd('coin', 1); sfx.coin && sfx.coin(); saveGame('frog'); }
  else say2([['boy', 'The frog is back, sitting on nothing in particular, with great dignity.']]); }});
INTERACT.wild.push({x: 2500, y: 1306, r: 16, label: 'to sit', badge: [2500, 1276], act() { const [a, b, t] = mixAt(hour), n = NIGHTNESS[a] * (1 - t) + NIGHTNESS[b] * t; ixInit();
  if (n > .6) { story.mem.star = 1; say2([['boy', 'A shooting star, right over the haven roofs. You make a wish.'], ['boy', 'You don\'t tell anyone what it was.']]); }
  else say2([['boy', 'You sit a minute. The haven bells do the hour, slightly out of time with each other.']]); }});
INTERACT.wild.push({x: 4112, y: 2104, r: 18, label: 'to look', badge: [4112, 2076], when: () => !!story.called, act: () => say2([['boy', 'A blue-tongue lizard on a warm rock. "Hi, Gerald." He sticks his tongue out. Rude, or hello.']])});
INTERACT.wild.push({x: 9272, y: 2040, r: 16, label: 'to read', badge: [9272, 2010], act: lineTo('dsign', 'KINDLEWICK. No dogs on the high street (except good ones). No running in Lantern Square (except dancing).')});
INTERACT.cottage.push({x: 96, y: 136, r: 18, label: 'to pat the cat', badge: [96, 110], act: () => say2([['boy', 'The cat in the basket allows it. Once. Then she puts a paw on your hand to say: that will do.']])});
INTERACT.records.push({x: 100, y: 112, r: 20, label: 'to listen', badge: [100, 86], act: () => say2([['recordist', 'That one? Rain on a tin roof. Forty minutes of it.'], ['boy', 'It sounds exactly like home.']])});
// ---- the neighbour remembers his fence; the storekeeper puts the prices up (once) ----------------------------------------------
{ const f = FOLK.find(q => q.id === 'farmer');
  INTERACT.wild.unshift({x: () => f.x, y: () => f.y, r: 24, label: 'to talk', badge: () => [f.x, f.y - 34], when: () => !!story.mem && story.mem.fence === 1 && !items.has('jam'),
    act() { f.hop = .2; story.mem.fence = 2; say2([['farmer', 'Someone\'s been at my fence. Rails all over the paddock.'], ['farmer', '...Was it you? It was you. Look at your face.'], ['farmer', 'Kids. Next time, help me fix it after, eh.']], () => saveGame('fence')); }}); }
let shopUp = false;
function shopHook13(on) {
  ixInit();
  if (on && story.mem.shop === 1 && !shopUp) { shopUp = true; for (const k of STOCK) ITEMS[k].buy++; setTimeout(() => say('Storekeeper: "Saw what happened to my barrels. Everything\'s a coin dearer for you today."', 3.6), 200); }
  if (!on && shopUp) { shopUp = false; for (const k of STOCK) ITEMS[k].buy--; story.mem.shop = 2; }
}
// ---- the dream slip outside fights: a bridge that's only half there ------------------------------------------------------------
// At the washed-out creek bridge, holding the slip shows planks that aren't there; punch the glowing knot on the post and they stay.
const DBR = {x: 442, y0: 3374, y1: 3420, knot: [456, 3426]};
function dbrOpen(quiet) { for (let y = DBR.y0; y <= DBR.y1; y += 2) for (let x = DBR.x - 8; x <= DBR.x + 8; x += 2) { const i = (y >> 2) * CGW + (x >> 2); if (WL_CG[i]) DBR_CELLS.push(i); cgSet(x, y, 0); } if (!quiet) { story.mem.bridge = 1; saveGame('bridge'); } }
function dbrStep() {
  if (!story.mem || story.mem.bridge || !hero.punch || hero.hitDone || slip.k < .4) return; const P = punchPose(); if (!P.live) return;
  if (Math.hypot(P.fx - DBR.knot[0], P.fy - (DBR.knot[1] - 10)) < 18) { hero.hitDone = true; flashT = .12; shakeT = .25; for (let i = 0; i < 24; i++) puff(DBR.x, DBR.y0 + Math.random() * 46, (Math.random() - .5) * 60, (Math.random() - .5) * 30, 'rgba(214,196,255,A)', 0, 0, .8, 1);
    dbrOpen(); say('The half-there planks go solid under your feet. A bridge, out of nothing. It stays.', 3.6); }
}
function dbrItems(items_) {
  if (!WL_READY || Math.abs(hero.x - DBR.x) > 400 || Math.abs(hero.y - 3400) > 300) return; const open = story.mem && story.mem.bridge, k = open ? 1 : slip.k;
  if (k > .02) items_.push({x: DBR.x, y: DBR.y0 - 1, hw: 10, hh: 4, d: () => { g.globalAlpha = open ? 1 : Math.min(.85, k);
    for (let y = DBR.y0; y <= DBR.y1; y += 4) { g.fillStyle = open ? (y % 8 ? '#8a6a8a' : '#7a5a7c') : '#cdb8ff'; g.fillRect(DBR.x - 9, y, 19, 3); g.fillStyle = open ? '#4a3450' : '#8a70c8'; g.fillRect(DBR.x - 9, y + 3, 19, 1); }
    g.fillStyle = open ? '#5a4060' : '#a890e0'; g.fillRect(DBR.x - 10, DBR.y0 - 2, 2, DBR.y1 - DBR.y0 + 6); g.fillRect(DBR.x + 9, DBR.y0 - 2, 2, DBR.y1 - DBR.y0 + 6); g.globalAlpha = 1; }});
  if (!open && slip.k > .05) items_.push({x: DBR.knot[0], y: DBR.knot[1], hw: 4, hh: 14, d: () => { glow(DBR.knot[0], DBR.knot[1] - 10, 12, 'rgba(214,196,255,A)', .5 * slip.k); g.fillStyle = `rgba(240,230,255,${slip.k.toFixed(2)})`; g.fillRect(DBR.knot[0] - 1, DBR.knot[1] - 11, 3, 3); }});
}
INTERACT.wild.push({x: DBR.knot[0], y: DBR.knot[1] + 2, r: 18, label: 'to look', badge: [DBR.knot[0], DBR.knot[1] - 26], when: () => !(story.mem && story.mem.bridge),
  act: () => say2([['boy', 'The old bridge post. If you squint, half-asleep, you can almost see where the planks went.']])});
// ---- hooks --------------------------------------------------------------------------------------------------------------------
function ix13Step() { if (scene !== 'wild') return; brkStep(); dbrStep(); lookStep(); }
function ix13Items(items_) { dbrItems(items_); }
// a new game (or a load) starts from the world as built: put back what was broken, close the dream bridge
function brkRestoreAll() {
  for (const o of BRK_GONE.splice(0)) { o.gone = false; const k = (o.x >> 8) + ',' + (o.y >> 8); let b = WL_BUCK.get(k); if (!b) WL_BUCK.set(k, b = []); b.push(o);
    if (o.I.b && o.I.b.length) for (const p of o.I.b) cgPoly(p, o.x, o.y, o.f); }
  for (const i of DBR_CELLS.splice(0)) WL_CG[i] = 1;
}
function ix13New() { brkRestoreAll(); story.broken = {}; story.mem = {}; }
function ix13Load() { brkRestoreAll(); ixInit(); brkApply(); if (story.mem.bridge) dbrOpen(true); }
function ix13Hooks() { return {LOOKS, get lookT() { return lookT; }, brkOk, brkHit, BRK, DBR, dbrOpen, SCARECROWS, shopHook13, ix13Load}; }

// =====================================================================================================================
// v0.14 · FOLLOWERS (the dog and the Ranger), rewritten. His notes on v0.13: they "glitch out... slide... keep turning...
// run into things... super sensitive to tiny movements... should feel autonomous". So:
//   · a slot beside / behind the boy, from his SETTLED heading (a tap doesn't swing it), with hysteresis: a follower at
//     rest doesn't move until he is > 28 px from his slot, and a moving one stops once within 10 px
//   · a real velocity with acceleration and braking (no snapping), speed eases with distance
//   · facing changes only after he has moved that way for 0.2 s; the walk cycle runs on distance actually covered
//   · steering on the boy's own collision: straight if the way is clear, else angled detours (keeping the side he chose),
//     else the breadcrumb trail of where the boy has walked
//   · a soft no-overlap push (each other, the boy) instead of the old teleport-aside; catch-up teleports only off-screen
//   · idle life: the dog sniffs about, wanders a little, sits and looks round; the Ranger looks about and shifts his weight
// =====================================================================================================================
const F14 = {start: 28, stop: 10, acc: 300, brake: 420, walk: 52, run: 84, face: .2, trailStep: 8, trailMax: 90};
const trail14 = [];
const head14 = {x: 0, y: 1, cx: 0, cy: 1, t: 0};
const f14log = [];   // QA: per-frame positions (the jitter metric reads it); kept short
function f14Heading(dt) {
  // the settled heading: a direction he has walked for 0.25 s
  if (hero.moving) { const [dx, dy] = DIRV[hero.dir], d = Math.hypot(dx, dy) || 1, nx = dx / d, ny = dy / d;
    if (Math.abs(nx - head14.cx) > .01 || Math.abs(ny - head14.cy) > .01) { head14.cx = nx; head14.cy = ny; head14.t = 0; }
    head14.t += dt; if (head14.t > .25) { head14.x = nx; head14.y = ny; } }
  const L = trail14[trail14.length - 1];
  if (!L || L[2] !== scene || Math.hypot(hero.x - L[0], hero.y - L[1]) >= F14.trailStep) { if (L && L[2] !== scene) trail14.length = 0; trail14.push([hero.x, hero.y, scene]); if (trail14.length > F14.trailMax) trail14.shift(); }
}
const f14fight = () => !!(SCENES[scene] && SCENES[scene].fight);
// v0.15: small props the boy may brush past (sacks, buckets, the chopping block, grass tufts, reeds, crops, rocks) are not a
// place for a follower to stand: a soft keep-off round each, used when picking a slot or a sniffing spot, and to move off one
function f14prop(x, y) {
  if (scene !== 'wild' || typeof WL_BUCK === 'undefined') return false;
  for (let j = (y >> 8) - 1; j <= (y >> 8); j++) for (let i = (x >> 8) - 1; i <= (x >> 8) + 1; i++) { const b = WL_BUCK.get(i + ',' + j); if (!b) continue;
    for (const o of b) { if (o.gone || o.tag === 'tree' || o.tag === 'wall' || o.tag === 'arch') continue; const w = o.I.r[2]; if (w > 40) continue;
      if (Math.abs(x - o.x) < Math.max(6, w * .5 + 3) && y > o.y - 7 && y < o.y + 5) return true; } }
  return false;
}
const f14free = (x, y) => f14fight() ? fightFree(x, y) : free(x, y);
function f14clear(x0, y0, x1, y1) { const d = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.ceil(d / 4)); for (let i = 1; i <= n; i++) if (!f14free(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n)) return false; return true; }
// the slot: k = 0 the dog (beside, a little back), 1 the Ranger (behind, the other side)
function f14Slot(o, k) {
  if (o.mode14 === 'rest' && !hero.moving && f14roomHero(o.x, o.y) && o.ax != null && Math.hypot(hero.x - o.ax, hero.y - o.ay) < 20 && !f14prop(o.x, o.y)) return [o.x, o.y];
  const ux = head14.x, uy = head14.y, sd = o.side14 || (k ? -1 : 1);
  const back = k ? 26 : 10, side = k ? 20 : 25;
  const cands = [];
  for (const s of [sd, -sd]) cands.push([hero.x - ux * back - uy * side * s, hero.y - uy * back * .8 + ux * side * s * .55, s]);
  cands.push([hero.x - ux * (back + 22), hero.y - uy * (back + 22) * .8, sd]);
  for (const c of cands.slice()) for (const [ex, ey] of [[0, 6], [0, -6], [8, 0], [-8, 0]]) cands.push([c[0] + ex, c[1] + ey, c[2]]);   // v0.15: nudged spots, if the slot itself has a prop on it
  for (const [x, y, s] of cands) if (f14free(x, y) && f14room(o, x, y) && !f14prop(x, y)) { if (s !== o.side14 && o.side14) o.sideT = (o.sideT || 0) + 1; o.side14 = s; return [x, y]; }
  // nowhere beside him: a breadcrumb a little way back
  for (let i = trail14.length - 1; i >= 0; i--) { const [x, y] = trail14[i]; if (Math.hypot(x - hero.x, y - hero.y) > 22 + k * 14 && f14room(o, x, y) && !f14prop(x, y)) return [x, y]; }
  return [o.x, o.y];
}
// room for o at (x, y): clear of the boy's feet and the other companion (ellipse footprints)
function f14others(o) { const out = [[hero.x, hero.y + 2, 17, 15]]; if (o !== dogC && dogC.on && !(dogC.wait > 0)) out.push([dogC.x, dogC.y, 20, 10]);
  for (const q of party) if (q !== o && !(q.wait > 0)) out.push([q.x, q.y, 19, 11]); return out; }
function f14roomHero(x, y) { return ((x - hero.x) / 17) ** 2 + ((y - hero.y - 2) / 15) ** 2 >= 1; }
// at rest he stays put until the boy has walked off (> 20 px from where he was when this one settled), or crowds him
function f14Wake(o, d, hd) { if (d > F14.start + 30 || hd > 50 || !f14roomHero(o.x, o.y) || f14prop(o.x, o.y)) return true; return o.ax != null && Math.hypot(hero.x - o.ax, hero.y - o.ay) > 20 && d > F14.start; }
function f14Settle(o) { o.ax = hero.x; o.ay = hero.y; }
function f14room(o, x, y) { for (const [ox, oy, rx, ry] of f14others(o)) if (((x - ox) / rx) ** 2 + ((y - oy) / ry) ** 2 < 1) return false; return true; }
// steering: where to head for (tx, ty) from o
function f14Steer(o, tx, ty, dt) {
  const dx = tx - o.x, dy = ty - o.y, d = Math.hypot(dx, dy) || 1;
  o.losT = (o.losT || 0) - dt;
  if (o.losT <= 0) { o.los = f14clear(o.x, o.y, tx, ty); o.losT = .15; }
  if (o.los) { o.crumb = -1;
    // never through the boy: if the straight line passes his feet, go round him on the side we are already on
    const ex = hero.x - o.x, ey = (hero.y - o.y) * 1.5, tl = Math.max(0, Math.min(1, (ex * dx + ey * dy * 1.5) / (dx * dx + dy * dy * 2.25 || 1)));
    const qx = o.x + dx * tl - hero.x, qy = (o.y + dy * tl - hero.y) * 1.5;
    if (Math.hypot(qx, qy) < 20 && Math.hypot(ex, ey) > 6) { const px = -dy / d, py = dx / d, s = (px * (o.x - hero.x) + py * (o.y - hero.y)) >= 0 ? 1 : -1;
      const wx = hero.x + px * s * 26 - dx / d * 4, wy = hero.y + py * s * 18; const fx = wx - o.x, fy = wy - o.y, fd = Math.hypot(fx, fy) || 1; if (f14free(wx, wy)) return [fx / fd, fy / fd]; }
    return [dx / d, dy / d]; }
  // a short angled detour round what's in the way (keep the side once chosen, for a while)
  const base = Math.atan2(dy, dx), pr = 14;
  const sides = o.detSide ? [o.detSide, -o.detSide] : [1, -1];
  for (const ang of [.45, .9, 1.35]) for (const s of sides) { const a = base + ang * s, px = o.x + Math.cos(a) * pr, py = o.y + Math.sin(a) * pr;
    if (f14clear(o.x, o.y, px, py)) { o.detSide = s; o.detT = .6; return [Math.cos(a), Math.sin(a)]; } }
  // the breadcrumbs: the newest crumb he can see from here, then on toward the boy
  for (let i = trail14.length - 1; i >= 0; i--) { const [cx, cy] = trail14[i]; if (Math.hypot(cx - o.x, cy - o.y) < 160 && f14clear(o.x, o.y, cx, cy)) {
    const ex = cx - o.x, ey = cy - o.y, e = Math.hypot(ex, ey) || 1; o.crumb = i; return [ex / e, ey / e]; } }
  return [dx / d, dy / d];
}
// move o toward (tx, ty) with velocity, acceleration and braking; returns distance left
function f14Move(o, tx, ty, dt, vmax, stopR) {
  o.vx = o.vx || 0; o.vy = o.vy || 0; if (o.detT > 0) o.detT -= dt; else o.detSide = 0;
  const d = Math.hypot(tx - o.x, ty - o.y);
  let wx = 0, wy = 0;
  if (d > stopR) { const [ux, uy] = f14Steer(o, tx, ty, dt), sp = Math.min(vmax, 18 + (d - stopR) * 3.2); wx = ux * sp; wy = uy * sp; }
  // the soft no-overlap push (the boy, the other companion)
  for (const [ox, oy, rx, ry] of f14others(o)) { const ex = (o.x - ox) / (rx * 1.5), ey = (o.y - oy) / (ry * 1.5), e = Math.hypot(ex, ey);
    if (e < 1) { const k = (1 - e) * 140, nx = e > .01 ? ex / e : (o.x >= ox ? 1 : -1), ny = e > .01 ? ey / e : 0; wx += nx * k; wy += ny * k * .7; } }
  let dodge = false;
  if (hero.moving) { const hx = head14.cx, hy = head14.cy, rx = o.x - hero.x, ry = (o.y - hero.y) * 1.6, fw = rx * hx + ry * hy, lat = -rx * hy + ry * hx;
    if (fw > -8 && fw < 64 && Math.abs(lat) < 24) { const s = lat >= 0 ? 1 : -1, k = (24 - Math.abs(lat)) / 24 * 150 + 40; wx += -hy * s * k; wy += hx * s * k * .7; dodge = fw < 40;
      if (!f14free(o.x - hy * s * 4, o.y + hx * s * 3)) { wx -= hx * 70; wy -= hy * 70; } } }   // v0.15: no room to the side: step back and let him by
  const dogk = o === dogC, ax = wx - o.vx, ay = wy - o.vy, a = Math.hypot(ax, ay), lim = (dodge ? 520 : Math.hypot(wx, wy) < Math.hypot(o.vx, o.vy) ? (dogk ? 200 : 300) : (dogk ? 130 : 200)) * dt;   // stepping out of the boy's way is quick   // v0.15: gentler (the dog's at most ~130 px/s2)
  if (a > lim) { o.vx += ax / a * lim; o.vy += ay / a * lim; } else { o.vx = wx; o.vy = wy; }
  const sp = Math.hypot(o.vx, o.vy);
  if (sp < 2 && d <= stopR) { o.vx = o.vy = 0; }
  if (sp > 0) { let nx = o.x + o.vx * dt, ny = o.y + o.vy * dt;
    // hard rule: never step deeper into the other companion's footprint
    const oth = f14others(o).slice(1); oth.push([hero.x, hero.y, 17, 12]);   // v0.15: the boy too
    for (const [ox, oy, rx, ry] of oth) { const e1 = ((nx - ox) / rx) ** 2 + ((ny - oy) / ry) ** 2, e0 = ((o.x - ox) / rx) ** 2 + ((o.y - oy) / ry) ** 2;
      if (e1 < 1 && e1 < e0) { const sx = ((o.x - ox) / rx) ** 2 + ((ny - oy) / ry) ** 2 >= Math.min(1, e0), sy = ((nx - ox) / rx) ** 2 + ((o.y - oy) / ry) ** 2 >= Math.min(1, e0);
        if (sy) { ny = o.y; o.vy *= .3; } else if (sx) { nx = o.x; o.vx *= .3; } else { nx = o.x; ny = o.y; o.vx *= .3; o.vy *= .3; } } }
    if (o === dogC && typeof dogLegs === 'function' && dogLegs(nx, ny) && !dogLegs(o.x, o.y)) {   // v0.15: the dog never steps into the boy's legs (the same box the overlap check uses)
      if (!dogLegs(nx, o.y)) { ny = o.y; o.vy *= .3; } else if (!dogLegs(o.x, ny)) { nx = o.x; o.vx *= .3; } else { nx = o.x; ny = o.y; o.vx *= .3; o.vy *= .3; } }
    if (f14free(nx, ny)) { o.x = nx; o.y = ny; }
    else if (f14free(nx, o.y)) { o.x = nx; o.vy *= .5; }
    else if (f14free(o.x, ny)) { o.y = ny; o.vx *= .5; }
    else { o.vx *= .2; o.vy *= .2; o.stuck14 = (o.stuck14 || 0) + dt; } }
  if (sp > 4) o.stuck14 = Math.max(0, (o.stuck14 || 0) - dt * .5);
  o.spd14 = Math.hypot(o.vx, o.vy);
  return d;
}
// facing: only after he has been moving one way for a while (v0.15: 0.3 s, and never sooner than 0.35 s after the last turn)
function f14Face(o, cand, dt, key, hold) {
  key = key || 'face'; o.fHold = (o.fHold || 0) + dt;
  if (cand == null || cand === o[key]) { o.fc = null; o.fcT = 0; return; }
  if (o.fc !== cand) { o.fc = cand; o.fcT = 0; }
  o.fcT += dt; if (o.fcT >= (hold || F14.face) && o.fHold >= .35) { o[key] = cand; o.fc = null; o.fcT = 0; o.fHold = 0; }
}
// v0.15: the eight-way facing with hysteresis: keep the facing he has unless the way he moves is well outside it (> 34 deg off)
const F14_ANG = DIRV.map(([x, y]) => Math.atan2(y, x));
function dir8h(dx, dy, cur) { if (Math.hypot(dx, dy) < 1e-3) return cur; const a = Math.atan2(dy, dx);
  if (cur != null) { let df = Math.abs(a - F14_ANG[cur]); if (df > Math.PI) df = 2 * Math.PI - df; if (df < .6) return cur; }
  return dir8(dx, dy); }
const f14OnScreen = (x, y) => x > cam.x - 12 && x < cam.x + W + 12 && y > cam.y - 4 && y < cam.y + H + 36;
// far behind and off-screen: put him on the trail just out of view behind the boy, he runs in from there
function f14Catch(o) {
  const d = Math.hypot(hero.x - o.x, hero.y - o.y);
  if (d < 190 || f14OnScreen(o.x, o.y)) return false;
  for (let i = trail14.length - 1; i >= 0; i--) { const [x, y] = trail14[i]; if (!f14OnScreen(x, y) && f14free(x, y)) { o.x = x; o.y = y; o.vx = o.vy = 0; return true; } }
  const [sx, sy] = f14Slot(o, o === dogC ? 0 : 1); o.x = sx; o.y = sy; o.vx = o.vy = 0; return true;
}
// ---- the Ranger (and any party member) outside a fight -----------------------------------------------------------------------
function fol14Member(p, i, dt) {
  f14Catch(p);
  const [sx, sy] = f14Slot(p, 1 + i);
  const d = Math.hypot(sx - p.x, sy - p.y), hd = Math.hypot(hero.x - p.x, hero.y - p.y);
  if (p.mode14 !== 'go' && f14Wake(p, d, hd)) { p.mode14 = 'go'; }
  let left = 0;
  if (p.mode14 === 'go') { left = f14Move(p, sx, sy, dt, keys.run && hero.moving ? F14.run : F14.walk + (d > 60 ? 26 : 0), 2); if (left < F14.stop && p.spd14 < 30) { p.mode14 = 'rest'; f14Settle(p); p.idleT = 0; p.lookT = 8 + Math.random() * 3; } }
  else f14Move(p, p.x, p.y, dt, 0, 99);
  const moving = p.spd14 > 8;
  p.moving = moving;
  const k_ = Math.min(1, dt * 5); p.fvx = (p.fvx || 0) + (p.vx - (p.fvx || 0)) * k_; p.fvy = (p.fvy || 0) + (p.vy - (p.fvy || 0)) * k_;   // v0.15: facing reads a smoothed heading
  if (moving) { p.walk += p.spd14 * dt / 7; p.look14 = null; f14Face(p, dir8h(p.fvx, p.fvy, p.dir), dt, 'dir', .3); }
  else {
    // idle (v0.15): no random turning. He settles facing the way he walked; after a few seconds he may look at something real
    // (the boy if he has walked off to one side, a person or a creature close by), and not again for 10 to 14 s.
    p.idleT = (p.idleT || 0) + dt; p.lookT = (p.lookT == null ? 4 : p.lookT) - dt;
    if (p.lookT <= 0 && p.idleT > 3) { const tg = f14Interest(p); if (tg != null) p.look14 = tg; p.lookT = 10 + Math.random() * 4; }
    f14Face(p, p.look14 != null ? p.look14 : p.dir, dt, 'dir', .3);
  }
  f14Log(p.id, p.x, p.y, p.dir, p.moving);
}
function f14Interest(p) {
  const tgts = [];
  if (Math.hypot(hero.x - p.x, hero.y - p.y) > 14) tgts.push([hero.x, hero.y, 0]);
  for (const f of folkHere()) { const d = Math.hypot(f.x - p.x, f.y - p.y); if (d < 110) tgts.push([f.x, f.y, d]); }
  if (scene === 'wild') for (const c of WL_CRIT) { const d = Math.hypot(c.x - p.x, c.y - p.y); if (d < 90) tgts.push([c.x, c.y, d + 20]); }
  if (dogC.on) { const d = Math.hypot(dogC.x - p.x, dogC.y - p.y); if (d > 20 && d < 80 && dogC.st === 'sniff') tgts.push([dogC.x, dogC.y, d + 10]); }
  // the nearest thing worth a look that is not already in front of him; else keep facing as he is
  tgts.sort((a, b) => a[2] - b[2]);
  for (const [x, y] of tgts) { const d8 = dir8h(x - p.x, y - p.y, p.dir); if (d8 !== p.dir) return d8; }
  return null;
}
// ---- the dog outside a fight (heel; idle life) -------------------------------------------------------------------------------
function fol14DogHeel(dt, hd) {
  if (f14Catch(dogC)) { dogC.mode14 = 'go'; }
  const [sx, sy] = f14Slot(dogC, 0), d = Math.hypot(sx - dogC.x, sy - dogC.y);
  if (hero.moving || hd > 56) { if (dogC.st === 'sniff' || dogC.st === 'sniffGo' || dogC.st === 'sit') { if (hd > 34 || d > F14.start) dogC.st = 'heel'; } }
  if (dogC.st === 'sniffGo') { dogC.tx = dogC.sx; dogC.ty = dogC.sy; dogC.stopR = 2; if (Math.hypot(dogC.sx - dogC.x, dogC.sy - dogC.y) < 3) { dogC.st = 'sniff'; dogC.t = 0; dogC.dur = 1.4 + Math.random() * 2; } return true; }
  if (dogC.st === 'sniff' || dogC.st === 'sit') { dogC.tx = dogC.x; dogC.ty = dogC.y; dogC.stopR = 99; if (dogC.t > dogC.dur) { dogC.st = 'rest'; dogC.t = 0; } return true; }
  if (dogC.mode14 !== 'go' && f14Wake(dogC, d, hd)) dogC.mode14 = 'go';
  if (dogC.mode14 === 'go') { dogC.st = 'heel'; dogC.tx = sx; dogC.ty = sy; dogC.stopR = 2; if (d < F14.stop && (dogC.spd14 || 0) < 30) { dogC.mode14 = 'rest'; f14Settle(dogC); dogC.st = 'rest'; dogC.t = 0; } return true; }
  // at rest beside him: after a while, wander off a little to sniff, sit, or look about
  dogC.tx = dogC.x; dogC.ty = dogC.y; dogC.stopR = 99;
  if (!hero.moving && dogC.t > 2.5 && Math.random() < dt * .45) {
    const r = Math.random();
    if (r < .6) { for (let k = 0; k < 8; k++) { const a = Math.random() * Math.PI * 2, rr = 22 + Math.random() * 26, x = hero.x + Math.cos(a) * rr, y = hero.y + Math.sin(a) * rr * .6;
        if (f14free(x, y) && f14room(dogC, x, y) && !f14prop(x, y) && party.every(q => Math.hypot(q.x - x, (q.y - y) * 1.8) > 30) && f14clear(dogC.x, dogC.y, x, y)) { dogC.st = 'sniffGo'; dogC.sx = x; dogC.sy = y; dogC.t = 0; break; } } }
    else if (r < .8) { dogC.st = 'sit'; dogC.t = 0; dogC.dur = 2.5 + Math.random() * 3; }
    else { dogC.lookF = -dogC.face; dogC.t = 0; } }
  return true;
}
// the dog's movement outside a fight (heel, lead, sniffing about): the shared mover, debounced facing
function fol14DogMove(dt) {
  const st = dogC.st, fast = st === 'lead' || st === 'ahead';
  const d = Math.hypot(dogC.tx - dogC.x, dogC.ty - dogC.y);
  const vmax = (keys.run && hero.moving) || d > 60 ? 100 : fast ? 70 : F14.walk + 6;
  f14Move(dogC, dogC.tx, dogC.ty, dt, vmax, dogC.stopR != null ? dogC.stopR : 2); dogC.stopR = null;
  const legsAhead = () => { if (dogLegs(dogC.x, dogC.y)) return true; if (!hero.moving) return false;   // where his feet will be in a few frames
    return boxHit(dogC.x + (dogC.face > 0 ? 2 : -2), dogC.y + 1, 18, 15, hero.x + head14.cx * 10, hero.y + head14.cy * 7, 10, 11); };
  const inLegs = typeof dogLegs === 'function' && legsAhead();
  dogC.gw = inLegs ? Math.min(90, (dogC.gw || 0) + 300 * dt) : Math.max(0, (dogC.gw || 0) - 300 * dt);   // v0.15: the give-way speed ramps gently
  if (inLegs || dogC.gw > 0) {           // he walked into the dog: the dog gives way (sideways, then up/down), eased through his velocity
    const inNow = inLegs && dogLegs(dogC.x, dogC.y), sx = dogC.x >= hero.x ? 1 : -1, sy = dogC.y >= hero.y ? 1 : -1, k_ = inNow ? 1 : Math.min(1, dt * 12), v = Math.max(dogC.gw, inNow ? 80 : inLegs ? 60 : 0);   // really in his legs: out at once
    if (hero.moving && (head14.cx || head14.cy)) {   // v0.15: step out across his path (not along it, where he'd walk into him again)
      const L = Math.hypot(head14.cx, head14.cy), px = -head14.cy / L, py = head14.cx / L, sd = ((dogC.x - hero.x) * px + (dogC.y - hero.y) * py) >= 0 ? 1 : -1;
      const fwd = ((dogC.x - hero.x) * head14.cx + (dogC.y - hero.y) * 1.4 * head14.cy) / L, latd = Math.abs((dogC.x - hero.x) * px + (dogC.y - hero.y) * 1.4 * py), ahead = fwd > latd && f14free(dogC.x + head14.cx / L * 4, dogC.y + head14.cy / L * 4);   // mostly in front of him: trot on ahead
      const ex = ahead ? head14.cx / L : px * sd, ey = ahead ? head14.cy / L : py * sd, ok = ahead || f14free(dogC.x + ex * 3, dogC.y + ey * 3), bk = f14free(dogC.x - head14.cx / L * 3, dogC.y - head14.cy / L * 3), fx = ok ? ex : (bk ? -1 : 1) * head14.cx / L, fy = ok ? ey : (bk ? -1 : 1) * head14.cy / L;   // blocked to the side: back past him (he walks by), else on ahead
      dogC.vx += (fx * v - dogC.vx) * k_; dogC.vy += (fy * v * .8 - dogC.vy) * k_; }
    else if (f14free(dogC.x + sx * 3, dogC.y)) { dogC.vx += (sx * v - dogC.vx) * k_; } else if (f14free(dogC.x, dogC.y + sy * 3)) { dogC.vy += (sy * v * .7 - dogC.vy) * k_; }
    const nx = dogC.x + dogC.vx * dt, ny = dogC.y + dogC.vy * dt; if (inNow && f14free(nx, ny)) { dogC.x = nx; dogC.y = ny; } dogC.spd14 = Math.hypot(dogC.vx, dogC.vy); }
  dogC.moving = dogC.spd14 > 8; dogC.run = dogC.spd14 > 66;
  if (dogC.moving) { dogC.ft += dogC.spd14 * dt / (dogC.run ? 7 : 6); if (Math.abs(dogC.vx) > 12) f14Face(dogC, dogC.vx > 0 ? 1 : -1, dt, 'face', .3); }
  else if (dogC.lookF) { f14Face(dogC, dogC.lookF, dt); if (dogC.face === dogC.lookF) dogC.lookF = 0; }
  else if (st === 'lead' || st === 'wait') { /* dogLead set his facing already */ }
  else if (st !== 'sniff' && Math.abs(hero.x - dogC.x) > 14 && dogC.t > .8) f14Face(dogC, hero.x > dogC.x ? 1 : -1, dt * .5);
  f14Log('dog', dogC.x, dogC.y, dogC.face, dogC.moving);
}
function f14Log(id, x, y, f, m) { if (!window.__f14rec) return; f14log.push([performance.now() | 0, id, +x.toFixed(2), +y.toFixed(2), f, m ? 1 : 0, +hero.x.toFixed(1), +hero.y.toFixed(1), hero.moving ? 1 : 0]); if (f14log.length > 20000) f14log.splice(0, 5000); }

// =====================================================================================================================
// v0.14 · day 1's chores quietly teach the hands: a stuck crate (punch), the feed (Enter, the satchel), a bossy rooster
// (dodge), a knotty round that only gives to a heavy hit (hold the punch). No sentences: a small keycap appears at the moment a
// key is needed, over the thing that needs it, and stops appearing once he has used that key twice.
// =====================================================================================================================
const CU_KEYS = ['punch', 'heavy', 'dodge', 'bag'];
function cuInit() { if (!story.cu || typeof story.cu !== 'object') story.cu = {}; for (const k of CU_KEYS) story.cu[k] = story.cu[k] || 0; }
function cuUse(k) { cuInit(); story.cu[k]++; }
const cuNew = k => { cuInit(); return story.cu[k] < 2; };

// ---- the keycap badge (DOM, the same keycap as the Enter prompt) -------------------------------------------------------------
const kcEl = (() => { const st = document.createElement('style');
  st.textContent = '#kc{position:fixed;z-index:5;transform:translate(-50%,-100%);pointer-events:none;display:flex;flex-direction:column;align-items:center;gap:5px;opacity:0;transition:opacity .35s}' +
    '#kc.on{opacity:1}#kc b{font:600 clamp(14px,1.7vw,22px)/1 "Pixelify Sans",sans-serif;background:#f4ecdc;color:#3a2618;padding:6px 12px 5px;border:2px solid #1a0f0a;border-radius:6px;box-shadow:inset 0 -4px 0 #c8b490,0 3px 0 #1a0f0a}' +
    '#kc i{display:none;width:100%;height:6px;border:2px solid #1a0f0a;border-radius:3px;background:#3a2618;box-sizing:border-box;overflow:hidden}#kc.hold i{display:block}#kc i s{display:block;height:100%;background:#f2b45a;width:0}' +
    'body.titling #kc,body.carding #kc{display:none!important}' +
    '#hint{animation:none!important;opacity:0}body.tabshow #hint{opacity:1}';   // v0.14: no key strip on screen by default (Tab shows it)
  document.head.appendChild(st);
  const e = document.createElement('div'); e.id = 'kc'; e.innerHTML = '<b></b><i><s></s></i>'; document.body.appendChild(e); return e; })();
let kcWant = null, kcKey = '';
function kcShow(key, x, y, hold) { kcWant = {key, x, y, hold}; }
function kcPlace() {
  const w = kcWant; kcWant = null;
  if (!w || TITLE || cut || convo || talk.on || pending || bub.style.display === 'flex') { kcEl.classList.remove('on'); return; }
  if (w.key !== kcKey) { kcEl.querySelector('b').textContent = w.key; kcKey = w.key; }
  kcEl.classList.toggle('hold', !!w.hold); kcEl.classList.add('on');
  if (w.hold) { const k = hero.charge != null ? Math.min(1, hero.held / CHARGE_T) : (anim * .9) % 1.25 > 1 ? 0 : (anim * .9) % 1.25; kcEl.querySelector('s').style.width = Math.round(k * 100) + '%'; }
  const r = cv.getBoundingClientRect(), k = cv.clientWidth / W, bob = Math.round(Math.sin(anim * 4) * 1.5);
  kcEl.style.left = (r.left + (w.x - cam.x) * k) + 'px'; kcEl.style.top = (r.top + (w.y - cam.y + bob) * k) + 'px';
}

// ---- night tint for the little procedural sprites (so they sit in the yard's light like the painted ones) -------------------
const CH_TMP = document.createElement('canvas'); CH_TMP.width = 48; CH_TMP.height = 40; const chg = CH_TMP.getContext('2d');
function chNight() { const [a, b, t] = mixAt(hour); return NIGHTNESS[a] * (1 - t) + NIGHTNESS[b] * t; }
function pixBlit(rows, pal, x, y, flip, sc = 1) {          // rows of chars -> pixels, bottom-centre at (x, y), tinted by the hour
  const w = rows[0].length, h = rows.length; chg.clearRect(0, 0, 48, 40);
  rows.forEach((r, j) => { for (let i = 0; i < w; i++) { const c = r[i]; if (c === '.' || !pal[c]) continue; chg.fillStyle = pal[c]; chg.fillRect(flip ? w - 1 - i : i, j, 1, 1); } });
  const n = chNight(); if (n > .02) { chg.globalCompositeOperation = 'source-atop'; chg.fillStyle = `rgba(26,30,72,${(n * .58).toFixed(3)})`; chg.fillRect(0, 0, w, h); chg.globalCompositeOperation = 'source-over'; }
  const dw = Math.round(w * sc), dh = Math.round(h * sc);
  g.drawImage(CH_TMP, 0, 0, w, h, Math.round(x - dw / 2), Math.round(y - dh + 1), dw, dh);
}
function groundShadow(x, y, rx, ry, a = .34) { g.fillStyle = `rgba(44,26,36,${a})`; g.beginPath(); g.ellipse(Math.round(x), Math.round(y), rx, ry, 0, 0, 7); g.fill(); }

// ---- the feed: in the crate by the steps (the lid is swollen shut) ---------------------------------------------------------
ITEMS.feed = {name: 'Scoop of hen feed', key: true, d: 'Wheat, cracked corn and a few sunflower seeds. The hens can hear it from across the yard.'};
const FEED_SACK = ['..kk..', '.kSSk.', 'kSsSSk', 'kSSSsk', 'kSsSSk', '.kkkk.'];
const FEED_PAL = {k: '#3a2416', S: '#e6d2a0', s: '#c8ac74'};
const feedDrop = {on: false, x: 0, y: 0, t: 0};
INTERACT.out.push({x: () => feedDrop.x, y: () => feedDrop.y, r: 18, label: 'to pick up the feed', badge: () => [feedDrop.x, feedDrop.y - 16], when: () => feedDrop.on,
  act() { feedDrop.on = false; story.feedGot = true; items.add('feed'); hudPulse = .5; puff(feedDrop.x, feedDrop.y - 4, 0, -18, 'rgba(240,226,180,A)', 0, 0, .5, 1);
    bagNudge = 6; say('A scoop of feed. The hens have already noticed.', 2.6); saveGame('feed'); }});
let bagNudge = 0;

// ---- the rooster: guards the hens' corner; he has to be side-stepped once ---------------------------------------------------
const ROO_ROWS = ['.........RR..', '........RRR..', '..k.....kGGk.', '.kTk...kGGGeY', 'kTTk..kGGGGkY', 'kTkT.kCCGGRk.', '.kTTkCCCCCk..', '.kTCCCCCCCk..', '..kccCCCcck..', '...kccccck...', '....y..y.....', '...yy.yy.....'];
const ROO_PAL = {k: '#24140c', R: '#d83a2a', G: '#e8a840', e: '#1a0f0a', Y: '#f0c040', T: '#1f4040', C: '#b0582c', c: '#7e3a1a', y: '#d8a030'};
const roo = {x: 304, y: 180, hx: 304, hy: 180, face: -1, st: 'idle', t: 2, tx: 300, ty: 172, vx: 0, vy: 0, dodged: false, knocks: 0, bob: 0, peck: 0};
function rooWants() { return scene === 'out' && story.day === 1 && story.talkedGran && items.has('feed') && !story.rooster && !story.hens; }
function rooStep(dt) {
  if (scene !== 'out') return;
  roo.bob += dt * 10; roo.peck = Math.max(0, roo.peck - dt);
  const hd = Math.hypot(hero.x - roo.x, hero.y - roo.y);
  if (rooWants() && bagNudge < 3.5 && Math.hypot(hero.x - CHORE.hens[0], hero.y - CHORE.hens[1]) < 62 && roo.st !== 'puff' && roo.st !== 'dash' && roo.st !== 'back' && !convo && !cut) { roo.st = 'puff'; roo.t = .75; roo.face = hero.x > roo.x ? 1 : -1; }
  if (roo.st === 'puff') { roo.t -= dt; if (hero.dodge && roo.t < .35) roo.early = true; if (roo.t <= 0) { const a = Math.atan2(hero.y - roo.y, hero.x - roo.x); roo.st = 'dash'; roo.t = .55; roo.vx = Math.cos(a) * 150; roo.vy = Math.sin(a) * 110; roo.dodged = !!roo.early; roo.early = false;
      for (let i = 0; i < 4; i++) puff(roo.x, roo.y, -roo.vx * .2 + (Math.random() - .5) * 20, -6, 'rgba(206,190,150,A)', 0, 0, .4, 1); } }
  else if (roo.st === 'dash') {
    roo.t -= dt; if (hero.dodge) roo.dodged = true;
    const nx = roo.x + roo.vx * dt, ny = roo.y + roo.vy * dt; if (cfree(nx, ny)) { roo.x = nx; roo.y = ny; } else roo.t = 0;
    roo.face = roo.vx > 0 ? 1 : -1;
    const d = Math.hypot(hero.x - roo.x, (hero.y - roo.y) * 1.3);
    if (d < 9 && !roo.dodged && !hero.dodge && !(hero.inv > 0)) {                       // a peck on the shin: knocked back a step
      const m = Math.hypot(roo.vx, roo.vy) || 1, bx = hero.x + roo.vx / m * 9, by = hero.y + roo.vy / m * 6; if (free(bx, by)) { hero.x = bx; hero.y = by; }
      hero.inv = .5; shakeT = .08; roo.knocks++; for (let i = 0; i < 6; i++) puff(hero.x, hero.y - 6, (Math.random() - .5) * 40, -10 - Math.random() * 20, 'rgba(240,220,170,A)', 0, 0, .5, 1);
      if (roo.knocks === 1) say('The rooster has opinions about that feed.', 2.4); else if (roo.knocks === 3) say('He\'s not going to let you just walk through.', 2.4);
      roo.st = 'back'; roo.t = 1.4; }
    else if (roo.t <= 0) { if (roo.dodged) { rooDone(); } else { roo.st = 'back'; roo.t = 1.1; } } }
  else if (roo.st === 'back') { roo.t -= dt; rooWalk(roo.hx, roo.hy, 40, dt); if (roo.t <= 0) roo.st = 'idle'; }
  else if (roo.st === 'strut') { if (rooWalk(roo.tx, roo.ty, 22, dt) < 1.5) { roo.st = 'idle'; roo.t = 2; } }
  else { roo.t -= dt; if (Math.random() < dt * .6) roo.peck = .35;
    if (roo.t <= 0) { roo.st = 'strut'; roo.tx = roo.hx + (Math.random() - .5) * 40; roo.ty = roo.hy + (Math.random() - .5) * 16; } }
  // the badge: over the boy while the rooster winds up and comes at him
  if ((roo.st === 'puff' || roo.st === 'dash') && cuNew('dodge')) kcShow('Shift', hero.x, hero.y - 34);
}
function rooWalk(tx, ty, sp, dt) { const dx = tx - roo.x, dy = ty - roo.y, d = Math.hypot(dx, dy); if (d > 1) { const nx = roo.x + dx / d * Math.min(d, sp * dt), ny = roo.y + dy / d * Math.min(d, sp * dt); if (cfree(nx, ny)) { roo.x = nx; roo.y = ny; } else roo.tx = roo.x, roo.ty = roo.y; if (Math.abs(dx) > .4) roo.face = dx > 0 ? 1 : -1; } return d; }
function rooDone() { story.rooster = true; roo.st = 'strut'; roo.hx = 336; roo.hy = 178; roo.tx = 336; roo.ty = 178; say('He skids past in a cloud of feathers, then struts off like that was the plan.', 3); saveGame('rooster'); }
function rooItem() { return {y: roo.y, d: () => {
  const walking = roo.st === 'strut' || roo.st === 'back' || roo.st === 'dash';
  groundShadow(roo.x, roo.y + 1, 5, 2);
  const sc = roo.st === 'puff' ? 1 + .08 * Math.abs(Math.sin(anim * 30)) : 1, jx = roo.st === 'puff' ? Math.round(Math.sin(anim * 40)) : 0;
  const by = walking ? -Math.abs(Math.round(Math.sin(roo.bob))) : roo.peck > 0 ? 1 : 0;
  pixBlit(ROO_ROWS, ROO_PAL, roo.x + jx, roo.y + by, roo.face < 0, sc); }}; }

// ---- the knotty round: the last of the wood, on the ground by the block. A plain punch only rings off it ------------------
const ROUND = {x: 188, y: 171};
const ROUND_ROWS = ['...kkkkkkkk...', '.kkLLLLLLLLkk.', 'kLLlllrrlllLLk', 'kLlrrrooorrlLk', 'kLlroo..oorlLk', 'kLlrro..orrlLk', 'kbLlrrrrrrlLbk', 'kbbLLllllLLbbk', 'kBbbbbbbbbbbBk', 'kBbBbbBbbBbbBk', 'kBBbBbbBbBbBBk', '.kBBBBBBBBBBk.', '..kkkkkkkkkk..'];
const ROUND_PAL = {k: '#2a160c', L: '#f0cc90', l: '#d8ae74', r: '#b88a58', o: '#8a6038', '.': null, b: '#7a5030', B: '#5a3a22'};
const KINDLING_ROWS = ['..........kk..', '...kk....kLbk.', '..kLbk..kLbbk.', '.kLbbkkkLbbk..', 'kLbbkLLkbbk...', 'kbbkLbbbkk....', '.kkkbbbbk.....', '....kkkk......'];
const round_ = {shake: 0, rings: 0};
function roundLive() { return story.day === 1 && !story.wood; }
function roundBlock(px, py) { return scene === 'out' && roundLive() && px > ROUND.x - 8 && px < ROUND.x + 8 && py > ROUND.y - 5 && py < ROUND.y + 2; }
function choreHit(P) {                                                                     // from the yard's punch check (crate, dog)
  if (scene !== 'out' || !roundLive() || hero.hitDone) return;
  if (Math.hypot(ROUND.x - P.fx, (ROUND.y - 6 - P.fy) * 1.2) > 14) return;
  hero.hitDone = true; round_.shake = .2;
  if (hero.move === 'heavy') {
    story.wood = true; shakeT = .2;
    for (let i = 0; i < 16; i++) puff(ROUND.x + (Math.random() - .5) * 12, ROUND.y - 6, (Math.random() - .5) * 110, -20 - Math.random() * 50, i % 3 ? 'rgba(220,180,120,A)' : 'rgba(120,80,48,A)', 2, 30 + Math.random() * 50, .9, 2);
    say2([['boy', 'Crack. It splits clean down the knot, and falls into a week of kindling.']], () => { if (choresLeft() === 0) { beat('chores'); say('That\'s the chores. Grandma will want to know.', 3); } else { questSync(); saveGame('chore'); } });
    return; }
  round_.rings++; shakeT = .06;
  for (let i = 0; i < 4; i++) puff(ROUND.x + (Math.random() - .5) * 8, ROUND.y - 8, (Math.random() - .5) * 40, -10 - Math.random() * 20, 'rgba(200,160,110,A)', 0, 0, .4, 1);
  if (round_.rings === 2) say('Thock. It doesn\'t even notice. That knot needs real weight behind it.', 2.6);
}
function roundItem() { return {y: ROUND.y, d: () => {
  if (roundLive()) { groundShadow(ROUND.x + 1, ROUND.y + 1, 8, 3); const jx = round_.shake > 0 ? Math.round(Math.sin(round_.shake * 90)) : 0; pixBlit(ROUND_ROWS, ROUND_PAL, ROUND.x + jx, ROUND.y + 1, false); }
  else if (story.day === 1) { groundShadow(ROUND.x, ROUND.y + 1, 7, 2, .26); pixBlit(KINDLING_ROWS, ROUND_PAL, ROUND.x, ROUND.y + 1, false); } }}; }

// ---- per frame -----------------------------------------------------------------------------------------------------------------
function choresStep(dt, rdt) {
  round_.shake = Math.max(0, round_.shake - dt);
  if (story.day === 1 && crate.broken && !story.feedGot && !feedDrop.on) { feedDrop.on = true; feedDrop.x = crate.x + 10; feedDrop.y = crate.y + 8; feedDrop.t = 0; }
  if (feedDrop.on) feedDrop.t += dt;
  rooStep(dt);
  bagNudge = Math.max(0, bagNudge - rdt);
  // the badges, only where the yard asks for them (the rooster's own is set in rooStep)
  if (scene === 'out' && story.day === 1 && story.talkedGran && !convo && !cut) {
    const near = (x, y, r) => Math.hypot(hero.x - x, (hero.y - y) * 1.2) < r;
    if (!crate.broken && !story.feedGot && near(crate.x, crate.y, 40) && cuNew('punch')) kcShow('Space', crate.x, crate.y - 24);
    else if (roundLive() && near(ROUND.x, ROUND.y, 40) && cuNew('heavy') && (round_.rings > 0 || !cuNew('punch'))) kcShow('Space', ROUND.x, ROUND.y - 20, true);
    else if (roundLive() && near(ROUND.x, ROUND.y, 40) && cuNew('punch')) kcShow('Space', ROUND.x, ROUND.y - 20);
  }
  if (bagNudge > 0 && cuNew('bag') && !kcWant) kcShow('I', hero.x, hero.y - 34);
  kcPlace();
}
function choreItems() { const o = []; if (scene !== 'out') return o; o.push(rooItem(), roundItem());
  if (feedDrop.on) o.push({y: feedDrop.y, d: () => { groundShadow(feedDrop.x, feedDrop.y + 1, 4, 1.5); pixBlit(FEED_SACK, FEED_PAL, feedDrop.x, feedDrop.y + 1 - Math.max(0, 6 - feedDrop.t * 30), false); }});
  return o; }
function chores14New() { cuInit(); for (const k of CU_KEYS) story.cu[k] = 0; feedDrop.on = false; crate.broken = false; crate.hp = 3; crate.cave = 0; round_.rings = 0;
  Object.assign(roo, {x: 304, y: 180, hx: 304, hy: 180, st: 'idle', t: 2, knocks: 0}); }
function chores14Load() { cuInit(); feedDrop.on = false; if (story.rooster) { roo.hx = roo.x = 336; roo.hy = roo.y = 178; } }
function chores14Hooks() { return {roo, ROUND, feedDrop, round_, get cu() { cuInit(); return story.cu; }, get kc() { return kcEl.classList.contains('on') ? kcKey + (kcEl.classList.contains('hold') ? '+hold' : '') : null; }}; }
// the dodge works out in the open too (the rooster, the road); before, it was only for fights
SCENES.out.dodge = true; SCENES.wild.dodge = true;

// =====================================================================================================================
// v0.14 · the Dream deepens as you go (the C take, blended in by place and hour), world-space fireflies and motes
// =====================================================================================================================
// ---- dream depth: 0 at the ranch and inside the havens, rising with the distance travelled along Act 1, strongest at the
// old stones and in the far outlands; stronger at night; it briefly peaks round the rune and while the dream slip is held.
const DREAM = {k: 0, peak: 0, lo: .05};
const sstep = (a, b, x) => { const t = wlClamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
// v0.15: no plateau. The farm country from the ranch to the haven, and the farms round Kindlewick, are plain daylight (about 0).
// It rises gently only in the wild woods (old country), a little on the heath with its standing stones, and strongly only near
// the old stones and while the dream slip is held. The act's later beats add a small floor (the land has started to change).
function dreamPlace(x, y) {
  const boxD = (x0, y0, x1, y1) => Math.hypot(Math.max(x0 - x, 0, x - x1), Math.max(y0 - y, 0, y - y1));
  const dh = Math.min(boxD(HAVEN_W.x0, HAVEN_W.y0, HAVEN_W.x1, HAVEN_W.y1), boxD(LANE.x0, 330, LANE.x1 + 40, 560)), dk = boxD(CITY.x0, CITY.y0, CITY.x1, CITY.y1);
  const safe = Math.max(1 - sstep(60, 520, dh), 1 - sstep(80, 1000, dk));           // calm round both havens (Kindlewick's farms too)
  const R = WL_HOLES.ranch, dr = boxD(R.x, R.y, R.x + R.w, R.y + R.h);
  const dc = Math.hypot(x - WL_CIRC_C[0], (y - WL_CIRC_C[1]) * 1.2), stones = (1 - sstep(220, 1150, dc)) * .66;
  const dg = Math.hypot(x - OLDGATE[0], y - OLDGATE[1]), gate = (1 - sstep(120, 520, dg)) * .22;   // the old gate: a breath of it
  const old = sstep(3.05, 3.9, wlBiome(x, y)) * .34;                                   // the wild woods: a gentle rise
  const heath = sstep(5500, 6200, x) * (1 - sstep(6750, 7250, x)) * (1 - sstep(250, 700, Math.abs(y - 1120))) * .2;
  const floor = story.ranger ? .06 : story.dungeon1Done ? .04 : 0;
  let d = Math.max(stones, gate, old, heath); if (d > .01) d += floor;
  d = d > .01 ? DREAM.lo + (1 - DREAM.lo) * d : 0;
  d *= sstep(300, 1300, dr);                                                            // nothing at all near the ranch
  return Math.min(1, d) * (1 - safe);
}
function dreamTarget() {
  if (TITLE) return 0;
  let base = 0;
  if (scene === 'wild') base = dreamPlace(hero.x, hero.y);
  else if (scene === 'circle') base = .85;                             // the clearing of the stones itself
  else if (scene === 'ambush') base = .45;
  else return 0;                                                        // the ranch, the house, the barn, the havens, rooms, dungeons: never
  const n = gradeNight();
  base *= .62 + .38 * Math.min(1, n * 1.25);                           // stronger at night
  if (scene === 'wild') { const nearSt = Math.hypot(hero.x - WL_CIRC_C[0], hero.y - WL_CIRC_C[1]) < 600 || Math.hypot(hero.x - OLDGATE[0], hero.y - OLDGATE[1]) < 600;
    if (!nearSt) base = Math.min(base, .15 + .35 * Math.min(1, n * 1.25)); }   // by day, never more than a touch away from the stones
  if (scene === 'circle' && typeof rune !== 'undefined' && rune.state === 'intact') { const dd = Math.hypot(hero.x - A.circle.gate[0], hero.y - (A.circle.gate[1] - 150)); base = Math.max(base, .9 - Math.min(.3, dd / 600)); }
  if (typeof slip !== 'undefined' && slip.on) DREAM.peak = Math.min(1, DREAM.peak + .05);
  return Math.min(1, base + DREAM.peak * .5);
}
function dreamStep(rdt) { DREAM.peak = Math.max(0, DREAM.peak - rdt * .5); const t = dreamTarget(); DREAM.k += (t - DREAM.k) * Math.min(1, rdt * 1.2); if (DREAM.k < .003) DREAM.k = 0; }
function dreamPeak(v = 1) { DREAM.peak = Math.max(DREAM.peak, v); }
// ---- fireflies tied to places (near water, long grass, the edges of the woods), in world space and in the depth sort ----------
const FF_CELL = 40;
function fireflyItems(items, n, cx, cy) {
  if (n < .22) return;
  const k0 = Math.min(1, (n - .22) * 1.6);
  const i0 = Math.floor((cx - 20) / FF_CELL), i1 = Math.floor((cx + W + 20) / FF_CELL), j0 = Math.floor((cy - 10) / FF_CELL), j1 = Math.floor((cy + H + 40) / FF_CELL);
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
    const h = wlH(i, j, 141), x0 = i * FF_CELL + wlH(i, j, 142) * FF_CELL, y0 = j * FF_CELL + wlH(i, j, 143) * FF_CELL;
    if (x0 < 0 || y0 < 0 || x0 >= WL.w || y0 >= WL.h || inHole(x0, y0) || inCity(x0, y0) || inHavenW(x0, y0)) continue;
    const ws = WL_SEGS_NEAR_CELL(x0 | 0, y0 | 0), wet = ws && ws.length ? 1 : 0;
    const t = wlBiome(x0, y0), fo = wlForest(x0, y0, t), edge = fo > -.12 && fo < .08 ? 1 : 0;
    const p = wet * .55 + edge * .3 + (t > 1.6 && t < 3.2 ? .12 : .03);
    if (h > p) continue;
    const ph = wlH(i, j, 144) * 6.28, sp = .5 + wlH(i, j, 145) * .6;
    const fx = x0 + Math.sin(anim * .5 * sp + ph) * 7 + Math.sin(anim * 1.3 + ph * 2) * 2, fy = y0 + Math.cos(anim * .4 * sp + ph) * 4;
    const hgt = 6 + wlH(i, j, 146) * 14 + Math.sin(anim * .8 + ph) * 2;
    const k = Math.max(0, Math.sin(anim * (1.4 + sp) + ph * 3)) * k0;
    if (k < .05) continue;
    items.push({x: fx, y: fy, hw: 1, hh: 1, ff: 1, d: () => { const xx = Math.floor(fx), yy = Math.floor(fy - hgt);
      g.fillStyle = `rgba(214,255,140,${Math.min(1, k).toFixed(2)})`; g.fillRect(xx, yy, 1, 1); glow(xx + .5, yy + .5, 4, 'rgba(190,255,120,A)', k * .3); }});
  }
}
// ---- motes (the drifting dust / pollen) in world space: each tied to a cell, drifting a little, scrolled with the ground ----
function worldMotes(n, cx, cy, al0 = .2) {
  if (SEAM_HOLE) return;   // drawn once, by the outlands
  const C = 36, i0 = Math.floor(cx / C), i1 = Math.floor((cx + W) / C), j0 = Math.floor(cy / C), j1 = Math.floor((cy + H) / C);
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const h = wlH(i, j, 151); if (h > .32) continue;
    const ph = wlH(i, j, 152) * 6.28, x = i * C + wlH(i, j, 153) * C + Math.sin(anim * .23 + ph) * 10 + Math.sin(anim * .11 + ph * 3) * 6, y = j * C + wlH(i, j, 154) * C + Math.sin(anim * .7 + ph) * 3;
    const al = al0 + .15 * Math.sin(anim * 1.3 + ph);
    g.fillStyle = n > .5 ? `rgba(200,215,255,${(al * .6).toFixed(2)})` : `rgba(255,232,180,${al.toFixed(2)})`; g.fillRect(Math.floor(x), Math.floor(y), 1, 1); }
}
// ---- one open world: the first haven and the old stones' clearing are no longer separate screens. Their pictures sit in the
// outlands (as before), but walking through their gates hands over to their own scene with NO fade: the same position, the
// same camera, the outlands drawn round them (and they drawn inside the outlands), so nothing on screen changes.
// Fades stay for: leaving the ranch, rooms and interiors, the dungeons, the Old Square's little gate.
const SEAM = {haven: WL_HOLES.haven, circle: WL_HOLES.circle};
let SEAM_SKIP = null, SEAM_FN = null, SEAM_HOLE = false;
const SEAM_PAD = 56;   // their trees may overhang the window's edge this far
const SIDEV = {n: [0, -1], s: [0, 1], e: [1, 0], w: [-1, 0]};
function seamGo(d) {
  let off, to = d.to;
  if (scene === 'wild' && SEAM[to]) off = [-SEAM[to].x, -SEAM[to].y];
  else if (SEAM[scene] && to === 'wild') off = [SEAM[scene].x, SEAM[scene].y];
  else return false;
  const was = scene, dv = d.side ? SIDEV[d.side] : DIRV[hero.dir];
  const mv = o => { o.x += off[0]; o.y += off[1]; };
  scene = to; mv(hero); cam.x += off[0]; cam.y += off[1];
  for (let k = 0; k < 12 && !free(hero.x, hero.y); k++) { hero.x += dv[0]; hero.y += dv[1]; }
  if (dogC.on) mv(dogC); for (const p of party) mv(p);
  for (const c of trail14) { c[0] += off[0]; c[1] += off[1]; c[2] = scene; }
  for (const p of parts) { p.x += off[0]; p.y += off[1]; }
  hero.trail = []; uiSync(); unstick(); sceneEntered(was);
  return true;
}
function seamCamT() { return [hero.x - W / 2, hero.y - 14 - H / 2]; }
// the scene's own picture, clipped to its rectangle, then the outlands over and round it (their ground is open in the hole)
function seamDraw(k, a, b, t, n, cx, cy, fn) {
  const H_ = SEAM[k];
  g.fillStyle = '#20301c'; g.fillRect(0, 0, W, H);
  SEAM_SKIP = k; SEAM_FN = fn; try { drawWorld(a, b, t, n, cx + H_.x, cy + H_.y); } finally { SEAM_SKIP = null; SEAM_FN = null; }
}
// from the outlands: the haven / the clearing as they really are (their folk, cat, lamps; the rune), clipped to the hole
function seamHole(k, a, b, t, n, cx, cy) {
  const H_ = SEAM[k]; if (!H_) return false;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.beginPath(); g.rect(H_.x - cx - SEAM_PAD, H_.y - cy - SEAM_PAD, H_.w + SEAM_PAD * 2, H_.h + SEAM_PAD * 2); g.clip(); SEAM_HOLE = true;
  try { if (k === SEAM_SKIP) SEAM_FN(); else if (k === 'haven') drawHaven(a, b, t, n, cx - H_.x, cy - H_.y); else drawCircle(a, b, t, n, cx - H_.x, cy - H_.y, false); } finally { SEAM_HOLE = false; }
  g.restore(); g.setTransform(1, 0, 0, 1, 0, 0); return true;
}
// the haven's folk keep breathing while you look in from the road
function seamAnim(dt) { if (scene !== 'wild' || Math.abs(hero.x - (SEAM.haven.x + 320)) > 700 || Math.abs(hero.y - (SEAM.haven.y + 300)) > 600) return;
  for (const q of NPCS) { q.t += dt; q.f = Math.floor(q.t / q.fr) % 2; } }
function v14Hooks() { return {f14log, DREAM, SEAM, trail14, head14, dreamPlace, dreamTarget, get dream() { return DREAM.k; }, seamGo, get cam() { return cam; }}; }
// ---- no seams round the windows (the ranch, the haven, the stones): the outlands grass within ~150 px of a window takes on
// that picture's own grass colour along its edge (measured from its border, per 16 px), so the two meet without a line
const HOLE_EDGE = {}; let HOLE_OK = false;
function holeEdgeBuild() {
  const src = {ranch: img.out.green && img.out.green.bg && img.out.green.bg.day, haven: img.haven.bg && img.haven.bg.day, circle: img.circle.bg && img.circle.bg.day};
  for (const k in src) { const im = src[k], H_ = WL_HOLES[k]; if (!im || !im.complete || !im.naturalWidth) continue;
    const c = document.createElement('canvas'); c.width = H_.w; c.height = H_.h; const cg = c.getContext('2d', {willReadFrequently: true}); cg.drawImage(im, 0, 0);
    const D = cg.getImageData(0, 0, H_.w, H_.h).data, B = 14;
    const med = (x0, y0, x1, y1) => { const rs = [], gs = [], bs = [];
      for (let y = Math.max(0, y0); y < Math.min(H_.h, y1); y++) for (let x = Math.max(0, x0); x < Math.min(H_.w, x1); x++) { const o = (y * H_.w + x) * 4, r = D[o], g_ = D[o + 1], b = D[o + 2];
        if (g_ > r + 8 && g_ > b + 8 && g_ > 60) { rs.push(r); gs.push(g_); bs.push(b); } }
      if (rs.length < 12) return null; const m = a => a.sort((p, q) => p - q)[a.length >> 1]; return [m(rs), m(gs), m(bs)]; };
    const fill = a => { for (let i = 0; i < a.length; i++) if (!a[i]) { let j = 1; while (j < a.length && !a[i - j] && !a[i + j]) j++; a[i] = a[i - j] || a[i + j] || null; } return a; };
    const E = {top: [], bottom: [], left: [], right: []};
    for (let x = 0; x < H_.w; x += 16) { E.top.push(med(x - 8, 0, x + 24, B)); E.bottom.push(med(x - 8, H_.h - B, x + 24, H_.h)); }
    for (let y = 0; y < H_.h; y += 16) { E.left.push(med(0, y - 8, B, y + 24)); E.right.push(med(H_.w - B, y - 8, H_.w, y + 24)); }
    for (const s in E) fill(E[s]);
    HOLE_EDGE[k] = E; }
}
const HOLE_FEATHER = 150;
function holeDist(x, y) { let m = 1e9; for (const k in WL_HOLES) { const H_ = WL_HOLES[k]; m = Math.min(m, Math.hypot(Math.max(H_.x - x, 0, x - (H_.x + H_.w - 1)), Math.max(H_.y - y, 0, y - (H_.y + H_.h - 1)))); } return m; }
function holeTint(col, base, x, y) {
  for (const k in HOLE_EDGE) { const H_ = WL_HOLES[k], E = HOLE_EDGE[k];
    const dx = Math.max(H_.x - x, 0, x - (H_.x + H_.w - 1)), dy = Math.max(H_.y - y, 0, y - (H_.y + H_.h - 1)), d = Math.hypot(dx, dy);
    if (d >= HOLE_FEATHER || d <= 0) continue;
    const lx = wlClamp(x - H_.x, 0, H_.w - 1), ly = wlClamp(y - H_.y, 0, H_.h - 1);
    // blend the edges' samples by which side is nearer (corners mix)
    let acc = [0, 0, 0], w = 0;
    const add = (c, wt) => { if (!c || wt <= 0) return; acc[0] += c[0] * wt; acc[1] += c[1] * wt; acc[2] += c[2] * wt; w += wt; };
    const at = (a, v) => { const f = v / 16, i = Math.floor(f), t = f - i, p = a[Math.max(0, Math.min(a.length - 1, i))], q = a[Math.max(0, Math.min(a.length - 1, i + 1))]; return p && q ? [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t] : p || q; };
    if (y < H_.y) add(at(E.top, lx), H_.y - y + 1); if (y > H_.y + H_.h) add(at(E.bottom, lx), y - H_.y - H_.h + 1);
    if (x < H_.x) add(at(E.left, ly), H_.x - x + 1); if (x > H_.x + H_.w) add(at(E.right, ly), x - H_.x - H_.w + 1);
    if (!w) continue; const tg = [acc[0] / w, acc[1] / w, acc[2] / w];
    const kk = 1 - sstep(0, HOLE_FEATHER, d), k2 = 1 - sstep(0, 44, d);
    return [0, 1, 2].map(i => { const c0 = col[i] + (base[i] - col[i]) * k2 * .85; return Math.max(0, Math.min(255, Math.round(c0 * (1 + (tg[i] / Math.max(1, base[i]) - 1) * kk)))); }); }
  return col;
}
// the windows' inner edge: their own grass fades into the outlands ground over 16 px (mirrored from just outside the edge),
// only where the window's picture is grass (walls, paths, buildings, water keep their edge). Built once per time of day.
const FEATHER = {}, FEATHER_W = 16, BAYER4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16);
function seamFeatherBuild(k) {
  const H_ = WL_HOLES[k], src = k === 'ranch' ? img.out.green.bg.day : k === 'haven' ? img.haven.bg.day : img.circle.bg.day;
  if (!src || !src.complete || !HOLE_OK) return null;
  const c = document.createElement('canvas'); c.width = H_.w; c.height = H_.h; const cg = c.getContext('2d', {willReadFrequently: true}); cg.drawImage(src, 0, 0);
  const D = cg.getImageData(0, 0, H_.w, H_.h).data, id = new ImageData(H_.w, H_.h), o = id.data;
  const chunkPx = (x, y) => { x = wlClamp(x | 0, 0, WL.w - 1); y = wlClamp(y | 0, 0, WL.h - 1); const ci = x >> 8, cj = y >> 8, key = ci + ',' + cj;
    let day = WL_CDAY.get(key); if (!day) { day = wlChunkDay(ci, cj); WL_CDAY.set(key, day); } const q = ((y - cj * 256) * 256 + (x - ci * 256)) * 4; return day.data[q + 3] ? [day.data[q], day.data[q + 1], day.data[q + 2]] : null; };
  for (let y = 0; y < H_.h; y++) for (let x = 0; x < H_.w; x++) {
    const dl = x, dr = H_.w - 1 - x, dt = y, db = H_.h - 1 - y, din = Math.min(dl, dr, dt, db); if (din >= (k === 'circle' ? 30 : FEATHER_W)) continue;
    const q = (y * H_.w + x) * 4, r = D[q], g_ = D[q + 1], b = D[q + 2]; if (!(g_ > r + 6 && g_ > b + 6)) continue;
    let wx = H_.x + x, wy = H_.y + y;
    if (din === dl) wx = H_.x - 1 - dl; else if (din === dr) wx = H_.x + H_.w + dr; else if (din === dt) wy = H_.y - 1 - dt; else wy = H_.y + H_.h + db;
    const col = chunkPx(wx, wy); if (!col || !(col[1] > col[0] && col[1] > col[2])) continue;
    if (k === 'circle') {   // v0.15: the stones' clearing meets the outlands in a ragged, dithered edge (no straight line): width wanders 10-30 px
      const wN = 10 + 20 * wlN(H_.x + x + (H_.y + y) * .37, din === dt || din === db ? x : y, 23, 61), al = 1 - din / wN;
      if (al <= 0 || al * 1.1 < BAYER4[(x & 3) + (y & 3) * 4]) continue; o[q] = col[0]; o[q + 1] = col[1]; o[q + 2] = col[2]; o[q + 3] = 255; continue; }
    const al = Math.pow(1 - din / FEATHER_W, 1.4) * .9;
    o[q] = col[0]; o[q + 1] = col[1]; o[q + 2] = col[2]; o[q + 3] = Math.round(al * 255); }
  // light match: where the window's picture is brighter than the outlands beside it (a sunlit clearing next to deep wood),
  // shade its rim down to meet them over 56 px (per side, per 32 px of edge); never brightens
  const BW = 56, Lm = (r, g_, b) => .299 * r + .587 * g_ + .114 * b;
  for (const side of k === 'circle' ? [] : ['l', 'r', 't', 'b']) { const along = side === 'l' || side === 'r' ? H_.h : H_.w;
    for (let s0 = 0; s0 < along; s0 += 32) { let li = 0, ni = 0, lo = 0, no = 0;
      for (let u = s0; u < Math.min(along, s0 + 32); u += 2) for (let v = 0; v < 24; v += 2) {
        const [hx, hy] = side === 'l' ? [v, u] : side === 'r' ? [H_.w - 1 - v, u] : side === 't' ? [u, v] : [u, H_.h - 1 - v];
        const [wx, wy] = side === 'l' ? [H_.x - 1 - v, H_.y + u] : side === 'r' ? [H_.x + H_.w + v, H_.y + u] : side === 't' ? [H_.x + u, H_.y - 1 - v] : [H_.x + u, H_.y + H_.h + v];
        const q = (hy * H_.w + hx) * 4; li += Lm(D[q], D[q + 1], D[q + 2]); ni++; const c = chunkPx(wx, wy); if (c) { lo += Lm(c[0], c[1], c[2]); no++; } }
      if (!ni || !no) continue; const k = 1 - (lo / no) / (li / ni); if (k < .06) continue; const a0 = Math.min(.55, k * .9);
      for (let u = s0; u < Math.min(along, s0 + 32); u++) for (let v = 0; v < BW; v++) {
        const [hx, hy] = side === 'l' ? [v, u] : side === 'r' ? [H_.w - 1 - v, u] : side === 't' ? [u, v] : [u, H_.h - 1 - v];
        if (hx < 0 || hy < 0 || hx >= H_.w || hy >= H_.h) continue; const q = (hy * H_.w + hx) * 4, al = a0 * Math.pow(1 - v / BW, 1.6) * 255;
        if (o[q + 3] && o[q + 1] > 0) continue;                                  // the grass feather already met the ground here
        if (al > o[q + 3]) { o[q] = 18; o[q + 1] = 22; o[q + 2] = 26; o[q + 3] = Math.round(al); } } } }
  return id;
}
function seamFeather(k, a, b, t, x, y) {
  let F = FEATHER[k]; if (F === undefined) { const id = seamFeatherBuild(k); if (!id) return; F = FEATHER[k] = {day: id}; }
  const get = m => { if (!F[m + 'C']) { const im = m === 'day' ? F.day : wlGrade(F.day, m, true); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').putImageData(im, 0, 0); F[m + 'C'] = c; } return F[m + 'C']; };
  g.globalAlpha = 1; g.drawImage(get(a), x, y); if (t > 0) { g.globalAlpha = t; g.drawImage(get(b), x, y); g.globalAlpha = 1; }
}

// =====================================================================================================================
// v0.15 · THE OUTLANDS FILLED IN (v15.js). His note on v0.14: "theres so much space where theres nothing really going on... needs
// something more to it." So: small stops along every road (people with a few placeholder lines, things to look at, things to
// break, tiny secrets, a shortcut), dressed verges (rich edges, the walkable middle kept clear), the 3/4 props the checker
// asked for (rocks, boulders, the humming mound, the heath waystation, ferns, and the roadside things), warm lights at night.
// Placeholder lines throughout (his own lines come later). Role tags only. Australian spelling.
// =====================================================================================================================
const V15_ATLAS_H = 330;
// ---- a tiny pixel painter: shapes into a buffer, an automatic dark outline, then into the atlas (day colours; the grade does the rest)
function v15Paint(x_, X0, Y0, Wd) {
  const out = {}; let cx = 0, cy = 0, rowH = 0;
  const mk = (name, w, h, ax, ay, fn, opt = {}) => {
    const buf = new Array(w * h).fill(null);
    const S = {w, h,
      px(x, y, c) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < w && y < h) buf[y * w + x] = c || null; },
      get(x, y) { return x >= 0 && y >= 0 && x < w && y < h ? buf[y * w + x] : null; },
      rect(x, y, ww, hh, c) { for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) S.px(x + i, y + j, typeof c === 'function' ? c(i, j) : c); },
      poly(pts, c) { let a = 1e9, b = 1e9, e = -1e9, f = -1e9; for (const [x, y] of pts) { a = Math.min(a, x); b = Math.min(b, y); e = Math.max(e, x); f = Math.max(f, y); }
        for (let y = Math.floor(b); y <= f; y++) for (let x = Math.floor(a); x <= e; x++) if (inPoly(x + .5, y + .5, pts)) S.px(x, y, typeof c === 'function' ? c(x, y) : c); },
      ell(ex, ey, rx, ry, c) { for (let y = Math.floor(ey - ry); y <= ey + ry; y++) for (let x = Math.floor(ex - rx); x <= ex + rx; x++) if (((x + .5 - ex) / rx) ** 2 + ((y + .5 - ey) / ry) ** 2 <= 1) S.px(x, y, typeof c === 'function' ? c(x, y) : c); },
      line(x0, y0, x1, y1, c) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1; for (let i = 0; i <= n; i++) S.px(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, c); },
      // a 3/4 box: front face w x h with its foot at yb; the top and the right side recede up and to the right by d
      box(x, yb, ww, hh, d, top, front, side) { const s = Math.ceil(d * .6);
        S.poly([[x, yb - hh], [x + ww, yb - hh], [x + ww + s, yb - hh - d], [x + s, yb - hh - d]], top);
        S.poly([[x + ww, yb], [x + ww, yb - hh], [x + ww + s, yb - hh - d], [x + ww + s, yb - d]], side);
        S.rect(x, yb - hh, ww, hh, front); }};
    fn(S);
    if (opt.outline !== false) { const oc = opt.o || '#2a1e1a', add = [];
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!buf[y * w + x] && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => { const q = S.get(x + dx, y + dy); return q && q !== '#000001'; })) add.push(y * w + x);
      for (const i of add) buf[i] = oc; }
    if (cx + w > Wd) { cx = 0; cy += rowH + 2; rowH = 0; }
    if (cy + h > V15_ATLAS_H) console.warn('v15: atlas full at', name);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = buf[y * w + x]; if (!c || c === '#000001') continue; x_.fillStyle = c; x_.fillRect(X0 + cx + x, Y0 + cy + y, 1, 1); }
    out[name] = {r: [X0 + cx, Y0 + cy, w, h], a: [ax, ay], b: opt.b || [], s: opt.s || null, g: false};
    cx += w + 2; rowH = Math.max(rowH, h);
  };
  const H_ = (a, b, s) => wlH(a, b, s);
  // ---- rocks and boulders in 3/4: a lit top, a front face, the right side in shade receding up-right, moss on some
  const ROCK = {top: ['#c4beac', '#aaa494'], front: ['#8a8476', '#767064'], side: ['#5e5a50', '#4e4a42'], moss: ['#7a9a4a', '#5a7a3a']};
  const rock = (name, w, h, seed, mossy) => mk(name, w + 2, h + 2, (w >> 1) + 1, h, S => {
    const ex = w / 2 + 1, ey = h / 2 + 1;
    S.ell(ex, ey, w / 2, h / 2, (x, y) => { const nx = (x + .5 - ex) / (w / 2), ny = (y + .5 - ey) / (h / 2), wob = (H_(x >> 1, y >> 1, seed) - .5) * .25;
      const topLine = -.05 - nx * .35 + wob;                            // the ridge between top and front slopes up to the right
      if (ny < topLine) { if (mossy && ny < topLine - .25 && H_(x, y, seed + 3) < .7) return ROCK.moss[H_(x, y, seed + 4) < .5 ? 0 : 1]; return ny < topLine - .45 || nx < -.2 ? ROCK.top[0] : ROCK.top[1]; }
      if (nx > .35 + wob) return ny > .55 ? ROCK.side[1] : ROCK.side[0];
      return ny > .6 ? ROCK.front[1] : ROCK.front[0]; });
    for (let i = 0; i < 3; i++) { const x = 2 + Math.floor(H_(i, seed, 9) * (w - 3)), y = Math.floor(h * .55 + H_(i, seed, 10) * h * .3); if (S.get(x, y) && S.get(x, y + 1)) S.px(x, y, '#4a463e'); }   // cracks
  }, {o: '#2a2622', b: [[[-(w >> 1) + 1, 1], [(w >> 1) - 1, 1], [(w >> 1) - 1, -Math.max(2, h >> 2)], [-(w >> 1) + 1, -Math.max(2, h >> 2)]]], s: ['blob', 1, 0, (w >> 1) + 1, 2]});
  [[10, 7], [14, 9], [12, 8], [17, 10], [9, 6], [15, 8]].forEach(([w, h], i) => rock('rock15_' + i, w, h, 200 + i, i % 3 === 1));
  [[30, 22], [24, 19], [34, 25], [22, 17]].forEach(([w, h], i) => rock('boulder15_' + i, w, h, 220 + i, i !== 2));
  // ---- ferns for the woods' front edge
  for (let v = 0; v < 3; v++) mk('fern15_' + v, 15, 10, 7, 9, S => {
    const C = ['#2e6a2e', '#3e8a3a', '#5aa848', '#7ac25a'];
    for (let k = 0; k < 5; k++) { const a = -2.6 + k * .55 + (H_(k, v, 30) - .5) * .3, L = 5 + H_(k, v, 31) * 3;
      for (let t = 0; t <= L; t++) { const x = 7 + Math.cos(a) * t * 1.1, y = 9 + Math.sin(a) * t * .8 + t * t * .04; S.px(x, y, C[t < 2 ? 0 : t < L - 2 ? 1 : 2]); if (t % 2 === 1 && t < L) { S.px(x, y - 1, C[2]); if (k > 1 && k < 4) S.px(x + 1, y - 1, C[3]); } } }
  }, {o: '#1e3a1c', s: ['blob', 0, 0, 6, 2]});
  // ---- the humming mound: a grassy barrow in 3/4 (lit top slope, the east side in shade), a stone door front with spirals
  mk('mound15', 74, 50, 37, 49, S => {
    const G = ['#9ccc5c', '#7cb04a', '#5e9440', '#467832', '#36602a', '#2a4a22'];
    S.ell(37, 40, 34, 30, (x, y) => { if (y > 48) return null; const nx = (x - 37) / 34, ny = (y - 40) / 30, lit = -nx * .8 - ny;
      if (nx > .35) return H_(x >> 1, y >> 1, 40) < .5 ? G[4] : G[3]; return lit > 1.05 ? G[0] : lit > .7 ? G[1] : lit > .3 ? G[2] : G[3]; });
    for (let i = 0; i < 40; i++) { const x = 6 + H_(i, 1, 41) * 62 | 0, y = 14 + H_(i, 2, 41) * 30 | 0; if (S.get(x, y) && S.get(x, y - 1)) { S.px(x, y, '#b8dc78'); S.px(x, y + 1, G[3]); } }   // tufts
    // the stone front: a facade 34 wide, 20 tall, stone courses; the dark door; spirals; grass spilling over its top
    S.rect(20, 29, 34, 20, (i, j) => { const row = j / 5 | 0, u = (i + (row % 2) * 4) % 8; return j % 5 === 4 || u === 7 ? '#4e4a42' : j % 5 === 0 ? '#b8b2a0' : H_((i + (row % 2) * 4) / 8 | 0, row, 42) < .4 ? '#827c6e' : '#9c9686'; });
    S.rect(20, 29, 1, 20, '#b8b2a0'); S.rect(53, 29, 1, 20, '#4e4a42');
    S.rect(54, 27, 3, 22, (i, j) => j < 2 ? '#6a6458' : '#4e4a42');                    // the facade's east return
    S.ell(37, 37, 7, 6, '#000001'); S.rect(31, 37, 13, 12, '#000001');
    for (let y = 31; y < 49; y++) for (let x = 30; x < 45; x++) if (S.get(x, y) === '#000001') S.px(x, y, y < 35 ? '#0e0c0e' : x < 33 ? '#2a2422' : '#141012');
    S.rect(30, 30, 15, 1, '#d4cebc');                                                   // the lintel's lit edge
    const spiral = (sx, sy) => { for (let t = 0; t < 11; t += .5) { const r = t * .35; S.px(sx + Math.cos(t) * r, sy + Math.sin(t) * r * .8, '#e4e0f4'); } };
    spiral(25, 38); spiral(49, 38);
    for (let x = 20; x < 54; x++) { const hang = H_(x, 3, 43) < .5 ? 1 : H_(x, 4, 43) < .3 ? 2 : 0; for (let k = 0; k <= hang; k++) S.px(x, 29 + k, k === hang ? G[3] : G[2]); }
  }, {o: '#1e2a1a', b: [[[-17, 1], [-6, 1], [-6, -9], [-17, -9]], [[6, 1], [17, 1], [17, -9], [6, -9]], [[-34, -9], [34, -9], [34, -36], [-34, -36]], [[-34, -2], [-17, -2], [-17, -9], [-34, -9]], [[17, -2], [34, -2], [34, -9], [17, -9]]], s: ['blob', 0, 0, 36, 4]});
  // ---- the heath waystation: a roofless stone hut, its front wall with a doorway, the east wall going back, a fallen rafter
  mk('waystn15', 62, 44, 28, 43, S => {
    const st = (i, j, seed) => { const row = j / 5 | 0, u = (i + (row % 2) * 4) % 8; return j % 5 === 4 || u === 7 ? '#5e5a50' : j % 5 === 0 ? '#b4ae9c' : H_((i + (row % 2) * 4) / 8 | 0, row, seed) < .4 ? '#8a8476' : '#a09a8a'; };
    S.poly([[44, 43], [44, 16], [58, 6], [58, 31]], (x, y) => { const row = (y + (x - 44) * .7) / 5 | 0; return (y + Math.round((x - 44) * .7)) % 5 === 4 ? '#3e3a34' : H_(x >> 2, row, 44) < .5 ? '#6a6458' : '#5e5a50'; });   // east wall (shade)
    S.poly([[4, 18], [44, 18], [58, 8], [18, 8]], '#3a3a2c');                            // inside: the floor, dark, grass in it
    for (let i = 0; i < 30; i++) S.px(12 + H_(i, 5, 45) * 36, 10 + H_(i, 6, 45) * 7, '#5e7a3a');
    S.poly([[18, 8], [58, 8], [58, 5], [18, 5]], (x, y) => st(x, y, 46));                // the back wall, broken low
    S.rect(4, 18, 40, 25, (i, j) => st(i, j, 47));                                     // the front wall, ragged top
    for (let x = 4; x < 44; x++) { const bite = Math.max(0, Math.round(Math.sin(x * .4) * 3 + H_(x, 7, 48) * 4 - 2)); for (let k = 0; k < bite; k++) S.px(x, 18 + k, '#3a3a2c'); }
    S.rect(18, 27, 10, 16, (i, j) => j < 2 ? '#1a1612' : '#2a2a22');                  // the doorway
    S.rect(17, 26, 12, 1, '#c8c2b0');
    S.line(30, 2, 54, 20, '#6e4a2e'); S.line(30, 3, 54, 21, '#3e2818');                 // a fallen rafter, leaning
    for (let i = 0; i < 14; i++) { const x = 5 + H_(i, 8, 49) * 38 | 0; S.px(x, 41, '#5e8a3a'); S.px(x, 40, '#7aa64a'); }
  }, {o: '#2a2622', b: [[[-24, 1], [-11, 1], [-11, -6], [-24, -6]], [[0, 1], [16, 1], [16, -6], [0, -6]], [[16, 1], [30, -10], [30, -36], [16, -26]], [[-24, -24], [30, -24], [30, -36], [-24, -36]]], s: ['blob', 4, 0, 30, 4]});
  // ---- the broken-down ute: tray, cab, the bonnet up; a flat tyre; faded duck-egg paint and rust
  mk('ute15', 60, 34, 28, 32, S => {
    const P = {top: '#a8d0c4', front: '#7aa89c', side: '#557c74', dk: '#3a5650', rust: '#a2561e', rust2: '#c8742e', glass: '#24303a', glassL: '#7a9aa8', tyre: '#1e1a1c', hub: '#9a9488', tray: '#8a5c34'};
    S.box(2, 28, 22, 9, 6, '#6c4026', P.tray, '#4a2c18');                               // the tray (timber, at the back)
    S.rect(4, 21, 18, 2, '#ab7644'); S.rect(3, 19, 20, 1, '#9a6e44');
    S.box(24, 28, 14, 16, 6, P.top, P.front, P.side);                                    // the cab
    S.rect(26, 14, 10, 6, P.glass); S.rect(26, 14, 10, 1, P.glassL); S.px(27, 15, P.glassL); S.px(28, 15, P.glassL);
    S.poly([[38, 12], [42, 9], [42, 22], [38, 25]], P.glass);
    S.box(38, 28, 18, 8, 6, P.top, P.front, P.side);                                     // the bonnet's body
    S.poly([[39, 20], [56, 20], [52, 6], [37, 6]], (x, y) => y < 8 ? '#c4e4da' : P.top);  // the bonnet, propped up
    S.line(42, 20, 42, 9, '#2a2a2a');
    S.rect(39, 21, 16, 2, '#4a4a48'); S.px(44, 21, '#d8b048');                          // the engine, peeking
    S.rect(54, 23, 2, 2, '#f2e8c0'); S.rect(38, 26, 18, 1, P.dk);
    for (const [x, y] of [[10, 18], [33, 18], [48, 22]]) { S.px(x + 4, y + 9, P.rust); S.px(x + 5, y + 10, P.rust2); }
    for (const [x, flat] of [[11, 0], [47, 1]]) { S.ell(x, 29, 4, flat ? 2.6 : 3.6, P.tyre); S.ell(x, 29, 1.6, flat ? 1 : 1.6, P.hub); }
    S.rect(28, 25, 6, 1, P.dk); S.px(31, 24, P.dk);
  }, {o: '#1e2426', b: [[[-26, 1], [28, 1], [28, -8], [-26, -8]]], s: ['blob', 2, 0, 30, 4]});
  // ---- a broken-down cart, one wheel off, leaning on its axle
  mk('cart15', 46, 28, 22, 26, S => {
    S.poly([[4, 18], [34, 22], [40, 14], [10, 10]], '#9a6e44');                          // the tray floor (tilted)
    S.poly([[4, 18], [34, 22], [34, 26], [4, 22]], '#6e4a2e');                            // its front board
    S.poly([[34, 22], [40, 14], [40, 18], [34, 26]], '#4a2c18');
    for (let x = 6; x < 34; x += 5) S.line(x, 18 + (x - 4) * .13, x, 22 + (x - 4) * .13, '#563a22');
    S.line(0, 21, 6, 19, '#6e4a2e'); S.line(0, 22, 6, 20, '#3e2818');                    // the shafts on the ground
    S.ell(32, 23, 5, 5, '#3e2818'); S.ell(32, 23, 4, 4, (x, y) => (Math.abs(x + .5 - 32) < 1 || Math.abs(y + .5 - 23) < 1) ? '#6e4a2e' : '#000001'); S.px(32, 23, '#9a9488');
    S.ell(16, 25, 6, 2.4, '#6e4a2e'); S.ell(16, 25, 4, 1.4, '#000001'); S.px(16, 25, '#3e2818');   // the other wheel, flat on the grass
  }, {o: '#2a1a10', b: [[[-18, 1], [18, 1], [18, -6], [-18, -6]]], s: ['blob', 0, 0, 20, 3]});
  // ---- the roadside small things
  mk('mile15', 9, 15, 4, 14, S => { S.box(1, 14, 5, 10, 3, '#d4ceba', '#b4ae9c', '#8a8476'); S.poly([[1, 4], [6, 4], [7, 1], [3, 1]], '#d4ceba'); S.px(3, 7, '#4e4a42'); S.px(4, 7, '#4e4a42'); S.px(3, 9, '#4e4a42'); S.px(2, 12, '#7aa64a'); S.px(6, 13, '#7aa64a'); },
    {o: '#3a362e', b: [[[-3, 1], [3, 1], [3, -3], [-3, -3]]]});
  mk('stile15', 22, 18, 11, 17, S => { const W1 = '#9a6e44', W2 = '#6e4a2e', W3 = '#3e2818';
    S.rect(2, 3, 2, 14, W1); S.rect(4, 3, 1, 14, W3); S.rect(18, 3, 2, 14, W1); S.rect(20, 3, 1, 14, W3);
    S.rect(0, 6, 22, 2, W1); S.rect(0, 8, 22, 1, W3); S.rect(0, 11, 22, 2, W2);
    S.box(7, 17, 8, 2, 3, '#c8a06a', W1, W2); S.box(8, 12, 6, 2, 2, '#c8a06a', W1, W2); }, {o: '#2a1a10'});
  for (let v = 0; v < 2; v++) mk('goat15_' + v, 15, 13, 7, 12, S => { const W = '#f0ead8', Sd = '#c8bea8', K = '#4a3a30', B = '#8a6a4a';
    S.ell(7, 6, 5, 3, W); S.rect(3, 7, 9, 2, Sd); S.rect(10, 1, 3, 4, W); S.px(13, 3, W); S.px(10, 0, K); S.px(12, 0, K); S.px(12, 2, K); S.px(12, 5, B);
    const lg = v ? [[3, 0], [5, 1], [9, 1], [11, 0]] : [[3, 1], [5, 0], [9, 0], [11, 1]]; for (const [x, o] of lg) S.rect(x, 9 + o, 1, 3 - o, K); S.px(2, 5, Sd); S.px(1, 4, W); }, {o: '#2a2222'});
  mk('crow15', 7, 5, 3, 4, S => { S.rect(1, 1, 4, 3, '#1e1a24'); S.px(5, 1, '#1e1a24'); S.px(6, 2, '#c8a040'); S.px(4, 1, '#8a8ab0'); S.px(0, 2, '#1e1a24'); S.px(2, 4, '#3a3040'); S.px(4, 4, '#3a3040'); }, {outline: false});
  mk('hive15', 13, 16, 6, 15, S => { S.box(1, 15, 9, 9, 3, '#f4ecdc', '#e4dcc4', '#b8ae96'); S.rect(1, 9, 9, 1, '#c8bea8'); S.rect(1, 12, 9, 1, '#c8bea8'); S.box(0, 6, 11, 2, 3, '#a8a0a0', '#8a8484', '#6a6464'); S.rect(4, 13, 3, 1, '#2a2222'); },
    {o: '#3a3030', b: [[[-5, 1], [5, 1], [5, -4], [-5, -4]]]});
  mk('fire15', 16, 8, 8, 6, S => { for (let a = 0; a < 6.28; a += .55) S.ell(8 + Math.cos(a) * 6, 4 + Math.sin(a) * 2.6, 1.6, 1.2, H_(a * 10 | 0, 1, 50) < .5 ? '#9a9488' : '#7a7468'); S.ell(8, 4, 4, 1.6, '#2a2220'); S.px(7, 4, '#5a4a40'); S.px(9, 3, '#4a3a30'); }, {o: '#2a2622', s: ['blob', 0, 0, 8, 2]});
  mk('swag15', 16, 7, 8, 6, S => { S.ell(5, 3, 3, 2.6, '#6a7a4a'); S.rect(5, 1, 9, 5, '#7a8a56'); S.rect(5, 1, 9, 1, '#9aaa70'); S.ell(13, 3, 2, 2.6, '#5a6a3e'); S.rect(8, 1, 1, 5, '#8a5c34'); S.rect(11, 1, 1, 5, '#8a5c34'); }, {o: '#2a2a1a'});
  mk('hut15', 44, 40, 20, 38, S => { const W = '#c8a070', Wd = '#9a7048', R = '#8a8e96', Rl = '#b4b8c0', Rd = '#5a5e66';
    S.box(4, 32, 28, 16, 8, '#000001', W, Wd); for (let x = 4; x < 32; x += 3) S.rect(x, 16, 1, 16, '#a8804e');
    S.poly([[2, 18], [34, 18], [40, 10], [8, 10]], R); S.poly([[2, 18], [34, 18], [34, 16], [2, 16]], Rd); S.poly([[6, 12], [38, 12], [40, 10], [8, 10]], Rl);
    S.poly([[3, 17], [8, 10], [10, 10], [5, 17]], Rl);
    S.rect(8, 20, 8, 7, '#3a2a20'); S.rect(9, 21, 6, 5, '#e8c468'); S.rect(9, 21, 6, 1, '#fff0a0'); S.rect(12, 21, 1, 5, '#3a2a20');   // the window (glows at night)
    S.rect(22, 19, 7, 13, '#6e4a2e'); S.px(27, 26, '#d8b048');
    S.rect(36, 5, 2, 7, '#4a4a48'); S.rect(35, 4, 4, 1, '#2a2a2a');
    for (const x of [9, 27]) { S.ell(x, 34, 4, 4, '#2a2422'); S.ell(x, 34, 2, 2, '#8a6a4a'); S.px(x, 34, '#2a2422'); }
    S.line(30, 30, 40, 36, '#6e4a2e'); S.line(31, 31, 40, 37, '#3e2818');
  }, {o: '#2a1e1a', b: [[[-16, -2], [16, -2], [22, -12], [-10, -12]]], s: ['blob', 2, 0, 22, 4]});
  for (let v = 0; v < 2; v++) mk('stand15_' + v, v ? 11 : 13, v ? 21 : 26, v ? 5 : 6, v ? 20 : 25, S => { const w = v ? 7 : 8, hh = v ? 16 : 20;
    S.box(1, (v ? 20 : 25), w, hh, 3, '#c4beac', (x, y) => H_(x, y >> 1, 51 + v) < .2 ? '#7a9a4a' : '#9a9486', '#6a6458'); S.px(3, (v ? 10 : 12), '#5e5a50'); S.px(4, (v ? 14 : 16), '#5e5a50'); }, {o: '#2a2622', b: [[[-4, 1], [4, 1], [4, -3], [-4, -3]]]});
  mk('wash15', 46, 26, 23, 25, S => { const P = '#8a5c34';
    S.rect(2, 4, 2, 21, P); S.rect(42, 4, 2, 21, P); S.rect(1, 4, 4, 1, '#ab7644'); S.rect(41, 4, 4, 1, '#ab7644');
    for (let x = 4; x < 42; x++) S.px(x, 5 + Math.round(Math.sin((x - 4) / 38 * Math.PI) * 3), '#d8d0c0');
    const cl = [[8, '#e8e0d0', 6, 7], [16, '#d86a5a', 5, 9], [23, '#6a8ad0', 7, 6], [31, '#f2c848', 4, 5], [36, '#e8e0d0', 4, 4]];
    for (const [x, c, w, h] of cl) { const y0 = 6 + Math.round(Math.sin((x - 4) / 38 * Math.PI) * 3); S.rect(x, y0, w, h, c); S.px(x + 1, y0, '#ffffff'); S.rect(x + w - 1, y0 + 1, 1, h - 1, '#8a8270'); } }, {o: '#2a2222'});
  mk('stall15', 28, 24, 13, 23, S => { S.box(2, 22, 20, 9, 4, '#c8a06a', '#9a6e44', '#6e4a2e'); S.rect(2, 4, 2, 9, '#6e4a2e'); S.rect(20, 4, 2, 9, '#6e4a2e');
    S.poly([[0, 5], [24, 5], [27, 2], [3, 2]], '#e8e0d0'); for (let x = 0; x < 24; x += 4) S.poly([[x, 5], [x + 2, 5], [x + 5, 2], [x + 3, 2]], '#d84a3a');
    for (const [x, c] of [[4, '#c83a2e'], [7, '#e07a2a'], [10, '#58994a'], [13, '#c83a2e'], [16, '#f2c848']]) { S.ell(x + 1, 11, 2, 1.4, c); S.px(x, 10, '#ffffff'); }
    S.box(17, 13, 5, 3, 2, '#8a8e96', '#5a5e66', '#3a3e46'); S.px(19, 11, '#2a2a2a'); S.rect(5, 15, 9, 3, '#f4ecdc'); S.rect(6, 16, 7, 1, '#4a4a48'); }, {o: '#2a1e1a', b: [[[-11, 1], [11, 1], [11, -5], [-11, -5]]]});
  mk('boot15', 9, 20, 3, 19, S => { S.rect(2, 2, 3, 18, '#8a5c34'); S.rect(4, 2, 1, 18, '#563a22'); S.rect(2, 1, 3, 1, '#ab7644'); S.rect(4, 4, 3, 5, '#3a2a20'); S.rect(5, 9, 3, 2, '#3a2a20'); S.px(4, 4, '#6a5040'); }, {o: '#1e1612'});
  mk('peg15', 6, 12, 2, 11, S => { S.rect(2, 3, 1, 9, '#c8a06a'); S.rect(3, 3, 1, 9, '#8a6a44'); S.poly([[3, 1], [6, 2], [3, 4]], '#f08a2a'); S.px(4, 2, '#ffb060'); }, {o: '#3a2a1a'});
  mk('lantern15', 10, 26, 3, 25, S => { S.rect(2, 3, 2, 23, '#6e4a2e'); S.rect(3, 3, 1, 23, '#3e2818'); S.rect(2, 2, 6, 1, '#6e4a2e'); S.px(7, 3, '#3a3a3a'); S.rect(6, 4, 3, 4, '#3a3a3a'); S.rect(7, 5, 1, 2, '#ffd060'); S.px(7, 4, '#f2e8a0'); }, {o: '#1e1612'});
  mk('poster15', 12, 22, 5, 21, S => { S.rect(4, 2, 3, 20, '#8a5c34'); S.rect(6, 2, 1, 20, '#563a22'); S.rect(1, 4, 9, 9, '#f2ead6'); S.rect(2, 5, 7, 1, '#3a3030'); S.rect(3, 7, 5, 3, '#8a8478'); S.px(4, 8, '#f2ead6'); S.rect(2, 11, 6, 1, '#7a7468'); S.px(5, 3, '#c83a2e'); }, {o: '#2a1e1a'});
  mk('rod15', 22, 20, 6, 19, S => { S.line(3, 18, 20, 1, '#8a6a44'); S.line(20, 1, 20, 8, '#d8d0c0'); S.box(1, 19, 7, 6, 2, '#5a5e66', '#8a8e96', '#5a5e66'); S.rect(2, 13, 5, 1, '#6a9aa0'); S.px(6, 17, '#3a3a3a'); }, {o: '#2a2222'});
  mk('wagon15', 52, 34, 24, 33, S => { S.box(4, 26, 38, 6, 7, '#9a6e44', '#6e4a2e', '#4a2c18');
    for (const [x, y] of [[6, 20], [20, 20], [12, 13], [27, 13], [34, 20]]) { S.box(x, y, 12, 7, 5, '#e8d48a', '#d4b860', '#a8903e'); for (let i = 1; i < 12; i += 3) S.px(x + i, y - 3, '#b8a04a'); }
    for (const x of [10, 36]) { S.ell(x, 28, 5, 5, '#3e2818'); S.ell(x, 28, 3.6, 3.6, '#000001'); S.line(x - 3, 28, x + 3, 28, '#6e4a2e'); S.line(x, 25, x, 31, '#6e4a2e'); }
    S.line(42, 24, 51, 30, '#6e4a2e'); }, {o: '#2a1a10', b: [[[-20, -1], [20, -1], [24, -8], [-16, -8]]], s: ['blob', 2, 0, 24, 4]});
  mk('wire15', 22, 11, 10, 10, S => { S.ell(6, 6, 5, 3.4, '#8a8e96'); S.ell(6, 6, 3, 1.8, '#000001'); S.ell(6, 6, 4, 2.6, (x, y) => S.get(x, y) === '#000001' ? '#000001' : ((x + y) % 2) ? '#5a5e66' : '#8a8e96');
    S.line(11, 9, 21, 7, '#9a6e44'); S.line(11, 10, 21, 8, '#6e4a2e'); S.line(12, 7, 20, 5, '#9a6e44'); S.rect(16, 2, 2, 5, '#5a5a5a'); S.rect(14, 2, 6, 2, '#7a7a7a'); }, {o: '#2a2222'});
  mk('lily15_0', 7, 4, 3, 3, S => { S.ell(3.5, 2, 3, 1.6, '#4a9a4a'); S.px(5, 1, null); S.px(4, 1, null); S.px(2, 1, '#7ac25a'); }, {o: '#2a5a3a'});
  mk('lily15_1', 9, 5, 4, 4, S => { S.ell(4.5, 2.5, 4, 2, '#4a9a4a'); S.px(6, 1, null); S.px(5, 2, null); S.px(3, 2, '#f6eefc'); S.px(2, 2, '#f2a6b8'); S.px(3, 1, '#f2a6b8'); }, {o: '#2a5a3a'});
  mk('stone15', 7, 4, 3, 3, S => { S.ell(3.5, 2, 3, 1.6, '#9a9486'); S.rect(1, 1, 4, 1, '#c4beac'); }, {o: '#3a3a34'});
  mk('step15', 12, 6, 6, 5, S => { S.ell(6, 3, 5, 2.4, '#8a8476'); S.ell(5, 2.4, 4, 1.4, '#c4beac'); S.rect(2, 4, 8, 1, '#5e5a50'); }, {o: '#2a3a3a'});
  mk('lpitems15', 44, 18, 22, 1, S => {                                                     // lost things hanging off the branches
    const str = (x, y0, y1) => S.line(x, y0, x, y1, '#d8d0c0');
    str(4, 0, 6); S.rect(2, 7, 4, 5, '#c83a2e'); S.rect(2, 12, 2, 2, '#c83a2e');        // a single red glove
    str(12, 0, 4); S.ell(12, 6, 2, 2, '#c8a040'); S.px(12, 6, null); S.rect(13, 7, 1, 4, '#c8a040'); S.px(14, 10, '#c8a040');   // keys
    str(21, 0, 3); S.poly([[17, 4], [25, 4], [27, 8], [15, 8]], '#e8b440'); S.rect(19, 8, 4, 2, '#d8a030'); S.px(22, 5, '#fff0a0');   // a trumpet
    str(30, 0, 8); S.rect(28, 9, 5, 6, '#6a8ad0'); S.rect(28, 9, 5, 1, '#8aaaf0'); S.px(30, 11, '#f2c848');   // a little blue purse
    str(38, 0, 5); S.ell(38, 8, 3, 3, '#f2ead6'); S.px(38, 8, '#3a3030'); S.px(38, 7, '#3a3030');   // a clock face
    str(42, 0, 10); S.rect(41, 11, 3, 6, '#58994a');                                    // a green sock
  }, {o: '#2a1e1a'});
  mk('swing15', 10, 30, 5, 1, S => { S.line(3, 0, 3, 20, '#c8b890'); S.line(7, 0, 7, 20, '#c8b890'); S.ell(5, 23, 4.5, 3, '#2a2626'); S.ell(5, 23, 2.4, 1.4, '#000001'); S.rect(2, 21, 6, 1, '#4a4444'); }, {o: '#1a1616'});
  mk('cow15', 20, 13, 10, 12, S => { const W = '#e8e4f0', Sd = '#b8b4c8', K = '#5a5668';
    S.ell(9, 6, 7, 3.6, W); S.rect(3, 8, 12, 2, Sd); S.rect(15, 3, 4, 4, W); S.px(19, 5, Sd); S.px(15, 2, K); S.px(18, 2, K); S.px(18, 4, K);
    for (const x of [4, 6, 12, 14]) S.rect(x, 10, 1, 3, K); S.px(2, 5, Sd); S.px(1, 6, Sd); }, {o: '#3a3648'});
  mk('drywell15', 22, 14, 11, 12, S => { S.ell(11, 7, 10, 5, '#9a9486'); S.ell(11, 5.4, 8.6, 3.6, (x, y) => y < 5 ? '#c4beac' : '#9a9486'); S.ell(11, 6, 7, 3, '#141010');
    S.rect(2, 8, 18, 4, (i, j) => (i + (j >> 1) * 3) % 5 === 4 ? '#5e5a50' : j === 0 ? '#b4ae9c' : '#8a8476'); S.rect(3, 12, 16, 1, '#5e5a50'); },
    {o: '#2a2622', b: [[[-10, 1], [10, 1], [10, -9], [-10, -9]]], s: ['blob', 0, 0, 11, 2]});
  mk('shrine15', 14, 22, 6, 21, S => { S.rect(5, 10, 2, 12, '#6e4a2e'); S.rect(7, 10, 1, 12, '#3e2818'); S.box(2, 12, 8, 7, 3, '#9a6e44', '#6e4a2e', '#4a2c18'); S.rect(4, 7, 4, 4, '#1e1612');
    S.px(5, 9, '#f2c848'); S.px(6, 8, '#fff0a0'); S.poly([[1, 6], [11, 6], [13, 3], [3, 3]], '#8a3a2e'); S.rect(1, 6, 10, 1, '#5a2420'); S.px(3, 12, '#f2a6b8'); S.px(8, 12, '#c6a2ea'); }, {o: '#1e1612'});
  mk('sign15', 20, 18, 9, 17, S => { S.rect(8, 6, 2, 12, '#8a5c34'); S.rect(10, 6, 1, 12, '#563a22'); S.box(1, 10, 16, 6, 2, '#c8a06a', '#ab7644', '#6e4a2e'); S.rect(3, 6, 12, 1, '#3e2818'); S.rect(4, 8, 6, 1, '#3e2818'); }, {o: '#2a1a10'});
  mk('flowers15', 18, 8, 9, 7, S => { const C = [['#f2c848', '#e8a830'], ['#f6eefc', '#c6a2ea'], ['#e85a6a', '#f2a6b8']];
    for (let i = 0; i < 9; i++) { const x = 1 + H_(i, 1, 52) * 15 | 0, y = 1 + H_(i, 2, 52) * 3 | 0, c = C[i % 3]; S.px(x, y + 2, '#3b7c3a'); S.px(x, y + 3, '#3b7c3a'); S.px(x, y, c[0]); S.px(x - 1, y + 1, c[1]); S.px(x + 1, y + 1, c[1]); S.px(x, y + 1, '#f8e070'); } }, {outline: false});
  mk('bucket15', 9, 9, 4, 8, S => { S.box(1, 8, 5, 5, 2, '#3a6a7a', '#8a8e96', '#5a5e66'); S.line(1, 3, 3, 1, '#5a5e66'); S.line(3, 1, 6, 2, '#5a5e66'); }, {o: '#2a2a2a'});
  // a dead gum, white as bone: trunk lit on the left, shaded right, bare limbs
  mk('gum15', 44, 62, 22, 60, S => { const L = '#f0ece2', M = '#d4cec2', D = '#a8a296', K = '#7a7468';
    S.poly([[17, 60], [27, 60], [25, 40], [24, 26], [21, 26], [20, 40]], (x, y) => x < 21 ? L : x < 24 ? M : D);
    S.poly([[14, 61], [19, 57], [21, 61]], M); S.poly([[25, 57], [30, 61], [24, 61]], D);
    const limb = (x0, y0, x1, y1, w) => { for (let k = 0; k < w; k++) S.line(x0 + k, y0, x1 + k, y1, k === 0 ? L : k === w - 1 ? D : M); };
    limb(21, 30, 9, 12, 3); limb(23, 28, 33, 8, 3); limb(22, 27, 21, 3, 2); limb(12, 16, 4, 10, 2); limb(30, 13, 39, 9, 2); limb(9, 12, 7, 4, 1); limb(33, 9, 31, 2, 1); limb(21, 8, 26, 2, 1);
    for (const [x, y] of [[22, 44], [23, 50], [21, 36], [24, 33]]) S.px(x, y, K); S.px(22, 52, K); S.rect(19, 46, 1, 3, K); },
    {o: '#3a3430', s: ['blob', 0, 0, 10, 3]});
  return out;
}
// =====================================================================================================================
// ---- the stops along the roads ---------------------------------------------------------------------------------------------
// Each stop sits beside a road at a distance along it (so it follows the road if the road moves), set back from the edge; at load
// it checks its ground (grass, off every road and water, out of the deep woods) and shifts side or distance if it must.
Object.assign(ROLES, {fishkid: 'Kid', fencer: 'Fencer', surveyor: 'Surveyor', carter: 'Carter', camper: 'Traveller', drover2: 'Drover', v15: ''});
Object.assign(ITEMS, {keys15: {name: 'Somebody\'s keys', key: true, d: 'Off the lost-property tree. Three keys and a little brass fish. They don\'t open anything you own.'}});
const V15_ROADS = {}; for (const r of WL_ROADS) V15_ROADS[r.id] = polyOf(r.pts);
function v15RoadPt(id, s) { const R = V15_ROADS[id], p = polyPt(R, s), q = polyPt(R, Math.min(R.L, s + 6)), p0 = polyPt(R, Math.max(0, s - 6)), dx = q[0] - p0[0], dy = q[1] - p0[1], L = Math.hypot(dx, dy) || 1; return [p[0], p[1], -dy / L, dx / L]; }
function v15Ground(x, y, r = 10, wood = false) {
  if (x < 40 || y < 40 || x > WL.w - 40 || y > WL.h - 40 || inHole(x, y) || inCity(x, y) || inHavenW(x, y)) return false;
  for (const [dx, dy] of [[0, 0], [-r, 0], [r, 0], [0, -6], [-r, -6], [r, -6]]) { const X = x + dx, Y = y + dy, ss = segsNear(X - 1, Y - 1, X + 1, Y + 1, 40);
    if (wlClass(X, Y, ss) !== 0) return false; for (const s of ss) if (segD(X, Y, s.ax, s.ay, s.bx, s.by) < s.hw + (s.k === 'creek' ? 8 : 12)) return false; }
  return wood || wlForest(x, y, wlBiome(x, y)) < -.04;
}
const V15_CLEAR = [];   // stops set in the wood get a little clearing (the trees keep back), read by wlGen
const V15_STOPS = [];
let v15Seq = 0;
// kind: what it is; props: [sprite, dx, dy, flip?]; lines: looked-at lines (cycled; the boy's voice) or a function; folk: [id, row, dx, dy, lines]
function v15Fit(road, s, side, def, offs) {
  const [rx, ry, nx, ny] = v15RoadPt(road, s);
  for (const w of [false, true]) for (const off of offs || def.offs || [64, 74, 56, 86, 48, 98, 112]) for (const sd of [side, -side]) { const x = Math.round(rx + nx * off * sd), y = Math.round(ry + ny * off * sd);
    if (v15Ground(x, y, def.r || 12, w) && (def.props || []).every(([, dx, dy]) => v15Ground(x + dx, y + dy, 4, w))) return [x, y, off * sd, w]; }
  return null;
}
function v15Stop(road, s, side, kind, def, off) {
  const f = (off ? v15Fit(road, s, Math.sign(off), def, [Math.abs(off)]) : null) || v15Fit(road, s, side, def);
  if (!f) { console.warn('v15: no ground for', kind, road, s); return null; }
  if (f[3]) { V15_CLEAR.push([f[0], f[1] - 6, 60]); const [rx, ry] = v15RoadPt(road, s), L = Math.hypot(f[0] - rx, f[1] - ry);   // in the wood: a clearing, and a gap in the trees back to the road
    for (let u = 0; u < L; u += 12) V15_CLEAR.push([Math.round(rx + (f[0] - rx) * u / L), Math.round(ry + (f[1] - ry) * u / L), 18]); }
  return v15Place(f[0], f[1], kind, def);
}
function v15Place(x, y, kind, def) {
  const st = {id: 'v15_' + (v15Seq++), kind, x, y, def};
  for (const [spr, dx, dy, f] of def.props || []) WL_PLACES.push([spr, x + dx, y + dy, f ? 1 : 0]);
  for (const [lx, ly, r] of def.lamps || []) WL_LAMPS.push([x + lx, y + ly, r]);
  if (def.folk) for (const [id, row, dx, dy, lines, opt] of def.folk) { const f = cityFolk(id, 'wild', x + dx, y + dy, row, lines, opt || {}); if (opt && opt.when) f.when = opt.when; }
  if (def.lines || def.act) { const ix = x + (def.ix || 0), iy = y + (def.iy || 4);
    INTERACT.wild.push({x: ix, y: iy, r: def.ir || 20, label: def.label || 'to look', badge: [ix, iy - (def.bh || 26)], when: def.when,
      act() { ixInit(); const n = story.mem[st.id] = (story.mem[st.id] || 0) + 1; if (def.act) return def.act(n, st); const L = def.lines; say2([['boy', L[Math.min(n - 1, L.length - 1 - (def.loop ? 0 : 0)) % L.length]]]); }}); }
  V15_STOPS.push(st); return st;
}
const MILE15 = (txt, coin) => ({props: [['mile15', 0, 0], ['grass_farm_1', 8, 3]], r: 8, lines: coin ? null : txt, act: coin ? n => { if (n === 3 && !story.mem.mile15) { story.mem.mile15 = 1; invAdd('coin', 2); say2([['boy', 'Behind the stone, wedged in a crack: two coins somebody left for luck. You leave one. You take one. Then you take the other one too.']], () => saveGame('mile')); } else say2([['boy', txt[Math.min(n, txt.length) - 1]]]); } : null});
// ---- the kinds -------------------------------------------------------------------------------------------------------------------
const K15 = {
  haywagon: {props: [['wagon15', 0, 0], ['bale', -40, 6], ['flowers15', 30, 8]], r: 26, lines: ['A hay wagon left in the gateway, tyres sunk to the rims. Someone was going to come back for it.', 'The bales are warm on top and damp underneath, like a sleeping dog.']},
  deadtree: {props: [['gum15', 0, 0], ['rock15_3', 22, 6]], r: 16, lines: ['A dead gum, white as bone. A crow on the top branch watches you the whole way past.', 'The crow says something. It sounds rude.', 'The crow has gone. It left a bottle top on the branch, like a tip.'], crow: true},
  boot: {props: [['boot15', 0, 0], ['oldpost', -14, 0], ['oldpost', 14, 0], ['flowers15', 4, 8]], lines: ['A single boot on a fence post. Someone lost it, and someone else found it and wanted to help.', 'Still no second boot. Somewhere out there, someone is hopping.']},
  cart: {props: [['cart15', 0, 0], ['sack', 26, 6], ['sack', 34, 2, 1], ['sack', -22, 8]], r: 22, lines: ['A cart with a wheel off, nosed into the long grass. The sacks have split.', 'The axle has snapped clean through. Nobody has been back for it.', 'Somebody has written SORRY in the dust on the tailboard.']},
  shrine: {props: [['shrine15', 0, 0], ['cairn_1', 14, 4], ['bowl', -10, 4], ['flowers15', -2, 10]], lamps: [[0, -12, 14]], lines: ['A little roadside shrine on a post: a candle stub, a dried posy, a photo too faded to see. You add a stone to the pile at its foot.', 'Someone has been by since. A fresh flower, and your stone moved to the top.']},
  oi: {props: [['poster15', 0, 0], ['grass_hedge_1', 10, 4]], goat: true, lines: ['LOST: one goat. Answers to "Oi". Very good goat. Please don\'t feed it toast.', 'Same poster. Somebody has drawn the goat on it, from behind, leaving.', 'Underneath, in different writing: "Saw it Tuesday. It was leaving."']},
  restspot: {props: [['bench', 0, 0], ['lantern15', 18, -2], ['flowers15', -16, 6]], lamps: [[22, -22, 26]], r: 16, lines: ['A bench and a lantern on a hook. Someone lights it most nights for whoever comes this way late.', 'You sit a minute. The grass makes the sound of a long way off.']},
  swing: {props: [['oak_farm_2', 0, 0], ['swing15', 12, -40], ['flowers15', -20, 8]], r: 18, ix: 14, iy: 2, lines: ['A tyre swing on a rope. You have a go. It still swings like it means it.', 'The rope has been replaced. More than once, by the look of the knots.']},
  milkshed: {props: [['shed', 0, 0], ['bucket15', 24, 6], ['barrel', -26, 4]], r: 24, ix: -4, lines: ['A milking shed, the door propped open with a brick. It smells of warm milk and old hay.', 'A cat on the rail inside watches the bucket like it owes her money.']},
  fencemend: {props: [['wire15', -16, 4], ['oldpost', 10, 0], ['oldpost', 22, 0], ['oldpost', 34, 0], ['fencefrag', -40, 2]], r: 18, folk: [['fencer', 7, 0, 2, ['Fences don\'t fall down. Something always helps them.', 'Pass us that wire? No, the other... that\'s a stick. That\'s fine. Ta.', 'Six posts a day. Seven if nobody talks to me. ...That\'s six, then.']]]},
  sign: {props: [['sign15', 0, 0], ['rock15_1', 14, 4]], lines: ['BRIDGE OUT, says the sign. Someone has added, in chalk: MOSTLY.']},
  flowers: {props: [['flowers15', 0, 0], ['flowers15', 16, 5, 1], ['flowers15', -12, 7], ['rock15_4', 8, 9]], r: 18, lines: ['Wildflowers in a drift, humming with bees. One bumbles into your sleeve, says sorry, and goes on.', 'Paper daisies. They crackle when the wind gets in them.']},
  mailboxes: {props: [['mailbox', 0, 0], ['mailbox', 12, 2, 1], ['mailbox', -11, 3]], lines: ['Three letterboxes on a rail: a milk can, an old microwave, and a proper one. The microwave has the most mail in it.']},
  trough: {props: [['trough', -16, 0], ['grass_farm_2', 22, 4]], lines: ['A stone trough. A frog in it has made himself very comfortable.']},
  lantern: {props: [['lantern15', 0, 0], ['grass_hedge_0', 10, 3]], lamps: [[4, -20, 24]], lines: ['A lantern on a post, the glass sooty. Somebody tops up the oil. You never see who.']},
  stall: {props: [['stall15', 0, 0], ['crate_or', 20, 4], ['flowers15', -18, 6]], r: 18, lines: ['An honesty stall: eggs, lemons, a jar for coins. A sign: "Back in 5 min". The paper has gone yellow.', 'The coin jar has one button in it, and a note: "IOU".']},
  ute: {props: [['ute15', 0, 0], ['grass_wild_1', -34, 4], ['grass_wild_2', 34, 6]], r: 30, bh: 36, lines: ['A ute with its bonnet up, tyres flat, the paint gone chalky. The radio is on.', 'Music, faint, from no station you know. You turn the dial. Same song.', 'You switch it off. After a moment, it comes back on. Same song, a bit further along.']},
  drywell: {props: [['drywell15', 0, 0], ['rock15_2', 18, 4]], r: 14, lines: ['A dry well, capped with nothing. You drop a pebble. You never hear it land.']},
  hut: {props: [['hut15', 0, 0], ['woodpile', -34, 2], ['bucket15', 26, 4]], r: 26, lamps: [[-8, -16, 30]], sheep: true, lines: ['A shepherd\'s hut on iron wheels, the chimney cold. A pair of boots by the step, laces tied together.', 'Through the window: a bunk, a kettle, a calendar four years out of date, every day crossed off.']},
  lptree: {props: [['oak_gold_2', 0, 0], ['lpitems15', 0, -26]], r: 22, iy: 2, label: 'to look', act(n) {
    if (n === 1) return say2([['boy', 'A tree hung with lost things: a single glove, keys, a trumpet, a sock. A tag on the trunk: TAKE ONE, LEAVE ONE.']]);
    if (!story.mem.lp15 && inv.coins > 0) { story.mem.lp15 = 1; invAdd('coin', -1); invAdd('keys15'); return say2([['boy', 'You leave a coin on a string and take the keys. They don\'t open anything you own.']], () => saveGame('lptree')); }
    if (!story.mem.lp15) return say2([['boy', 'Take one, leave one. You haven\'t anything to leave. The trumpet will keep.']]);
    say2([['boy', 'Your coin is on its string now, turning in the wind with the rest.']]); }},
  hives: {props: [['hive15', 0, 0], ['hive15', 16, 3], ['hive15', -14, 5], ['flowers15', 6, 12]], r: 18, lines: ['Beehives at the orchard\'s edge. The hum is so even you could set a clock by it.']},
  marketcart: {props: [['flowercart', 0, 0], ['crate_or', 26, 4], ['c_crate_ap', 36, 2]], r: 24, folk: [['carter', 3, -24, 4, ['Taking the last of the apples in before the bells. You\'re not a tax man?', 'Horse knows the way. Horse is at home. So I push.', 'Kindlewick, love. Can\'t miss it. Big walls. Bells.']]]},
  washing: {props: [['wash15', 0, 0], ['bucket15', 28, 4]], r: 24, lines: ['Washing on a line out past the wall. One sock alone at the end, like it\'s been told off.']},
  mile3: MILE15(['HAVEN 3. The 3 has been chiselled over a 2.', 'Somebody has scratched a little arrow under it, pointing back the way you came.']),
  mile2: MILE15(['HAVEN 2. Underneath, smaller, in pencil: "ish".', 'You check the other side. "ish" there too.']),
  mile1: MILE15(['HAVEN 1. Nearly there. Probably.', 'You walk round the stone. Nothing. Just a good stone.'], true),
  milek: MILE15(['KINDLEWICK 9. Somebody has scratched out the 9 and written 10. Then 11.']),
  pegs: {props: [['peg15', -24, -2], ['peg15', 0, 0], ['peg15', 24, 2], ['peg15', 48, 4]], r: 14, lines: ['A line of survey pegs with orange flags. The numbers on them have been crossed out and written again, bigger each time.', 'You count the pegs. Then you count them again. One more.']},
};
// ---- where they go: along each road, in the long stretches with nothing (QA: the checker's emptiness method, qa/tools/plan.js)
// [road, s along it, side, kind, offset]: placed by qa/tools/opt.js so that each stop is its own encounter on the road (the checker's method)
const V15_PLAN = [
  ['main',  1211,  1,  'haywagon',  118], ['main',  1689,  1,  'mile3',  118], ['main',  1882,  -1,  'deadtree',  -112], ['main',  2077,  -1,  'boot',  -56], ['main',  2672,  1,  'flowers',  118], ['main',  2864,  1,  'cart',  118], ['main',  3060,  1,  'mile2',  56], ['main',  3256,  1,  'pegs',  112], ['main',  3455,  -1,  'shrine',  -118], ['main',  3649,  1,  'oi',  56], ['main',  3842,  1,  'trough',  118], ['main',  4241,  1,  'mile1',  118],
  ['swlane',  144,  -1,  'flowers',  -118], ['swlane',  1257,  -1,  'milkshed',  -118], ['swlane',  1452,  -1,  'fencemend',  -118], ['swlane',  1647,  -1,  'trough',  -56], ['swlane',  1839,  1,  'oi',  118], ['swlane',  2031,  1,  'sign',  118], ['swlane',  2222,  1,  'lantern',  118],
  ['j1w',  136,  -1,  'mailboxes',  -118], ['j1w',  328,  -1,  'shrine',  -118], ['j1w',  812,  1,  'restspot',  118], ['j1w',  1010,  1,  'stall',  56], ['j1w',  1207,  -1,  'boot',  -118], ['j1w',  1399,  -1,  'deadtree',  -118],
  ['j1e',  216,  1,  'flowers',  118],
  ['look',  231,  -1,  'trough',  -118], ['look',  423,  -1,  'lantern',  -118], ['look',  890,  -1,  'oi',  -118],
  ['cabin',  72,  1,  'shrine',  118], ['cabin',  264,  -1,  'flowers',  -100],
  ['oldroad',  248,  -1,  'sign',  -118], ['oldroad',  448,  1,  'restspot',  118], ['oldroad',  783,  1,  'mailboxes',  118], ['oldroad',  1169,  1,  'boot',  118],
  ['gate',  437,  1,  'deadtree',  118], ['gate',  1009,  1,  'flowers',  118],
  ['stones',  1237,  -1,  'trough',  -112], ['stones',  2220,  -1,  'lantern',  -118],
  ['swim',  236,  -1,  'shrine',  -118], ['swim',  428,  -1,  'flowers',  -118],
  ['orchard',  200,  1,  'restspot',  118],
  ['east',  347,  1,  'flowers',  118], ['east',  736,  1,  'ute',  118], ['east',  928,  1,  'drywell',  118], ['east',  1122,  1,  'hut',  118], ['east',  1314,  -1,  'lptree',  -56], ['east',  1510,  1,  'milek',  118], ['east',  1706,  1,  'oi',  118], ['east',  2837,  1,  'deadtree',  112], ['east',  4658,  1,  'lantern',  118], ['east',  4850,  1,  'restspot',  56], ['east',  5045,  1,  'flowers',  118], ['east',  5240,  1,  'shrine',  56], ['east',  5436,  -1,  'sign',  -118],
  ['lanetrail',  518,  1,  'boot',  118], ['lanetrail',  711,  1,  'sign',  56],
];
if (!(typeof window !== 'undefined' && window.V15_NOPLAN)) for (const [road, s, side, k, off] of V15_PLAN) v15Stop(road, s, side, k, K15[k], off);
// lanterns at the junctions (J1 to J4) and the old gate: warm pockets on the night roads
const V15_LANT = [J1, J2, J3, J4, [4300, 1050]];
for (const st of V15_STOPS) if (st.x > 7200 && !(st.def.lamps || []).length && !st.def.fire) V15_LANT.push([st.x + 2, st.y - 12, [0, 6, 12, 18]]);   // and a lantern by each stop on the long east road
for (const [k, x, y] of WL_PLACES.slice()) if (/^signpost/.test(k) && x > 6500 && x < 8560) V15_LANT.push([x, y, [14, 20, 26]]);   // the fingerposts out east get a lantern too
for (const [jx, jy, rs] of V15_LANT) { let done = false;
  for (const r of rs || [26, 34, 42, 52]) { for (let a = -.6; a < 6.2 && !done; a += .5) { const x = Math.round(jx + Math.cos(a) * r), y = Math.round(jy + Math.sin(a) * r * .7);
      if (v15Ground(x, y, 6)) { WL_PLACES.push(['lantern15', x, y]); WL_LAMPS.push([x + 4, y - 20, 26]); done = true; } } if (done) break; } }
// ---- authored by hand: people and places that sit where they belong rather than where a gap is
// the surveyor, on the long road east (1.S14): she measures it again and again
v15Stop('east', 560, 1, 'surveyor', {props: [['peg15', 18, 2], ['peg15', -30, -4]], r: 14, offs: [40, 50, 60, 30], folk: [['surveyor', 2, 0, 0, ['Don\'t step on my pegs, love. They\'re the only things out here that stay put.', 'It was four miles last spring. It\'s five now. Don\'t tell anyone.', 'I\'ve walked this road with the wheel three times. Three different answers. The wheel\'s fine. I checked the wheel.']]]});
// the kid fishing off the creek bank by the main bridge
v15Place(2716, 3512, 'fishkid', {props: [['rod15', 12, 0], ['bucket15', -12, 2]], folk: [['fishkid', 1, 0, 0, ['Shh. You\'ll scare them.', 'I haven\'t caught anything. I\'m not trying to. I just like holding the rod.', 'Dad says the creek used to be wider. Everything used to be wider, according to Dad.'], {face: -1}]]});
// the heath: a traveller's camp by the waystation (the fire is lit at night), standing stones in a row, the night drover
v15Place(6300, 1080, 'camp', {props: [['fire15', 0, 0], ['swag15', 18, -4], ['log_1', -26, 6]], fire: true, lamps: [[0, -4, 40]], folk: [['camper', 6, -16, -8, ['Sit, if you like. Fire\'s out by day, but it\'s the thought.', 'I walk the long road one way in spring and back in autumn. It\'s longer this year.', 'Mind the stones on the heath. They lean toward you when you\'re not looking. Only a bit.']]]});
v15Place(6150, 1240, 'stones', {props: [['stand15_0', 0, 0], ['stand15_1', 26, -6], ['stand15_0', 52, -10, 1], ['stand15_1', 80, -16], ['rock15_5', 40, 6]], r: 16, ix: 40, iy: -2, lines: ['Old standing stones in a line, all leaning the same way, as if they were listening for something.', 'Up close, someone has carved little marks on the faces: tallies, or birds, or both.']});
v15Place(6640, 1270, 'drover', {folk: [['drover2', 8, 0, 0, ['(He tips his hat. He doesn\'t say anything.)', '(The pale cattle don\'t make a sound. Not a hoof, not a breath.)', '(He tips his hat again, and looks off down the old stock route, east.)'], {when: () => v15Night() > .6}]], cattle: true});
// stepping stones over the creek west of the main bridge: a short cut from the paddock side to the windy road
const V15_STEPS = [[2470, 3584], [2482, 3570], [2476, 3556], [2488, 3542], [2482, 3528]];
for (const [x, y] of V15_STEPS) WL_PLACES.push(['step15', x, y]);
// the jetty: posts down into the water, the swimming hole's lily pads and stones in the shallows
for (let x = 1614; x <= 1686; x += 24) WL_PLACES.push(['bpost', x, 1503]);
for (const [x, y, k] of [[1460, 1470, 0], [1520, 1508, 1], [1430, 1500, 0], [1560, 1460, 1], [3080, 4230, 0], [3120, 4210, 1], [4080, 1170, 1], [4150, 1150, 0], [4040, 1190, 0], [6450, 1300, 1], [9600, 1720, 0]]) WL_PLACES.push(['lily15_' + k, x, y]);
for (const [x, y] of [[1400, 1530], [1610, 1530], [3050, 4250], [4220, 1200], [6420, 1330]]) WL_PLACES.push(['stone15', x, y]);
// the old 'ruin' sprites are redrawn in 3/4: the humming mound and the heath waystation; rocks and boulders get their 3/4 variants
for (const p of WL_PLACES) { if (p[0] === 'ruin') p[0] = p[1] === 4300 ? 'mound15' : 'waystn15'; else if (/^rock_\d$/.test(p[0])) p[0] = 'rock15_' + p[0].slice(5); else if (/^boulder_\d$/.test(p[0])) p[0] = 'boulder15_' + ((p[1] + p[2]) % 4); }
LOOKS.mound15 = ['A grassy mound with a stone door, spirals cut either side. It hums, very low, like a held note.', 'Bowls and flowers on the step. Nobody goes in.'];
LOOKS.waystn15 = ['Old stones fitted without mortar. A waystation, once: a roof for anyone on the long road.'];
{ const lk0 = lookKey; lookKey = s => s === 'mound15' || s === 'waystn15' ? s : lk0(s); }
// veg beds get a fork, a bucket or a scarecrow each
WL_PLACES.push(['bucket15', 2270, 4400], ['scarecrow', 7840, 1600], ['bucket15', 7690, 1660], ['bucket15', 1120, 4880], ['wheelbarrow', 9640, 1780]);
// ---- live bits: Oi the goat, the crow on the dead gum, the camp fire, the drover's pale cattle, the hut's sheep ---------------------
function v15Night() { return typeof chNight === 'function' ? chNight() : 0; }
for (const st of V15_STOPS) if (st.def.sheep) for (const [dx, dy] of [[-40, 30], [30, 34], [0, 52]]) { const x = st.x + dx, y = st.y + dy;
  WL_CRIT.push({k: 'sheep', x, y, hx: x, hy: y, r: 34, t: wlH(x, y, 90) * 5, face: wlH(x, y, 91) < .5 ? 1 : -1, tx: x, ty: y, f: 0, jump: 0}); }
const GOAT15 = {st: null, x: 0, y: 0, vx: 0, vy: 0, flee: 0, al: 0, seen: new Set(), t: 0, face: 1, calm: false};
const CROW15 = {};   // per stop: {gone, back}
function v15Step(dt) {
  if (scene !== 'wild') return; const G = GOAT15; G.t += dt;
  // Oi turns up at one of its posters near you and bounds off when you get close: always just leaving
  if (G.flee > 0) { G.flee -= dt; G.x += G.vx * dt; G.y += G.vy * dt; G.al = Math.max(0, G.flee / 1.2); if (G.flee <= 0) { G.seen.add(G.st.id); G.st = null; } }
  else { let best = null, bd = 520; for (const st of V15_STOPS) if (st.kind === 'oi' && !G.seen.has(st.id)) { const d = Math.hypot(st.x - hero.x, st.y - hero.y); if (d < bd) { bd = d; best = st; } }
    if (best !== G.st) { G.st = best; if (best) { G.x = best.x + 28; G.y = best.y + 6; G.al = 0; G.calm = false; G.face = hero.x > G.x ? 1 : -1; } }
    if (G.st) { G.al = Math.min(1, G.al + dt * 2); const d = Math.hypot(hero.x - G.x, hero.y - G.y);
      if (d < 70 && !G.calm) { const a = Math.atan2(G.y - hero.y, G.x - hero.x); G.vx = Math.cos(a) * 80; G.vy = Math.sin(a) * 36; G.face = G.vx > 0 ? 1 : -1; G.flee = 1.2; story.mem.oi15 = (story.mem.oi15 || 0) + 1;
        if (story.mem.oi15 === 1) say('A goat! It bounds off into the long grass.', 3); else if (story.mem.oi15 === 4) say('The goat stops and looks back at you, chewing. Then it leaves anyway.', 3); } } }
  // the crow on the dead gum hops up when you pass and comes back later; gone for good once you've looked three times
  for (const st of V15_STOPS) if (st.def.crow) { const C = CROW15[st.id] || (CROW15[st.id] = {gone: 0, al: 1}); if ((story.mem[st.id] || 0) >= 3) { C.al = 0; continue; }
    const d = Math.hypot(hero.x - st.x, hero.y - st.y); if (d < 34 && !C.gone) C.gone = 6; if (C.gone > 0) { C.gone -= dt; C.al = Math.max(0, C.al - dt * 3); if (C.gone <= 0 && d < 60) C.gone = 2; } else C.al = Math.min(1, C.al + dt); }
}
// (Oi is always just leaving: no stopping for a chat, every act. Story beat 1.S13.)
function v15Items(items_, a, b, t, n) {
  const G = GOAT15, near = (x, y) => Math.abs(x - hero.x) < 360 && Math.abs(y - hero.y) < 240;
  if (G.st && G.al > .02 && near(G.x, G.y)) { const hop = G.flee > 0 ? Math.abs(Math.sin(G.flee * 9)) * 4 : 0, fr = G.flee > 0 ? (Math.floor(G.t * 8) % 2) : (Math.floor(G.t * .7) % 5 === 0 ? 1 : 0);
    items_.push({x: G.x, y: G.y, hw: 6, hh: 12, d: () => { g.globalAlpha = G.al; wlSprAt('goat15_' + fr, Math.round(G.x), Math.round(G.y - hop), a, b, t, G.face < 0); g.globalAlpha = 1; }}); }
  for (const st of V15_STOPS) { if (!near(st.x, st.y)) continue;
    if (st.def.crow) { const C = CROW15[st.id]; if (C && C.al > .02) items_.push({x: st.x, y: st.y + 1, hw: 3, hh: 46, d: () => { g.globalAlpha = C.al; wlSprAt('crow15', st.x + 10, st.y - 52 - (C.gone > 0 ? Math.round((1 - C.al) * 10) : 0), a, b, t, false); g.globalAlpha = 1; }}); }
    if (st.def.fire) { const nk = v15Night(); if (nk > .3) items_.push({x: st.x, y: st.y + 1, hw: 5, hh: 8, d: () => { const k = Math.min(1, (nk - .3) * 2.5), x = st.x, y = st.y - 3;
      for (let i = 0; i < 7; i++) { const h = 2 + Math.round((Math.sin(anim * 9 + i * 1.9) + 1) * 2.2) - Math.abs(i - 3), c = h > 4 ? '#fff0a0' : h > 2 ? '#ffb040' : '#e05a20'; if (h <= 0) continue;
        g.globalAlpha = k; g.fillStyle = c; g.fillRect(x - 3 + i, y - h, 1, h); } g.globalAlpha = 1; glow(x, y - 3, 16, 'rgba(255,170,80,A)', .35 * k); if (Math.floor(anim * 3) % 4 === 0) { g.fillStyle = 'rgba(255,200,120,.8)'; g.fillRect(x + Math.round(Math.sin(anim) * 3), y - 9 - Math.floor(anim * 6) % 6, 1, 1); } }}); }
    if (st.def.cattle) { const nk = v15Night(); if (nk > .6) for (const [dx, dy, ph] of [[-34, -6, 0], [-60, 4, 1.7], [-48, 18, 3.1], [-80, -4, 4.4]]) { const x = st.x + dx + Math.round(Math.sin(anim * .15 + ph) * 3), y = st.y + dy;
      items_.push({x, y, hw: 9, hh: 12, d: () => { g.globalAlpha = Math.min(.85, (nk - .6) * 3); wlSprAt('cow15', x, y, a, b, t, ph > 2); g.globalAlpha = 1; }}); } } }
}
// the stepping stones: a dry line across the creek, stone to stone
function v15AfterGen() { for (let i = 0; i + 1 < V15_STEPS.length; i++) { const [x0, y0] = V15_STEPS[i], [x1, y1] = V15_STEPS[i + 1], L = Math.hypot(x1 - x0, y1 - y0);
    for (let s = 0; s <= L; s += 2) { const x = x0 + (x1 - x0) * s / L, y = y0 + (y1 - y0) * s / L; for (let dx = -4; dx <= 4; dx += 4) for (let dy = -4; dy <= 4; dy += 4) cgSet(Math.round(x + dx), Math.round(y + dy), 0); } } }
function v15Hooks() { return {V15_STOPS, V15_ROADS, K15, v15Fit, v15RoadPt, GOAT15, v15Night}; }
// night: the lamps, lanterns and fires out on the roads throw a warm pool on the ground (drawn under everything that stands)
function v15Pools(n, cx, cy) { if (n < .2) return; const k = Math.min(1, (n - .2) * 1.6);
  for (const [x, y, r] of WL_LAMPS) { if (x > 8560 && y < 2040) continue; if (Math.abs(x - cx - W / 2) > W / 2 + 90 || Math.abs(y - cy - H / 2) > H / 2 + 90) continue;
    const R = r * 2.1, gy = y + Math.min(26, r * .7); g.save(); g.translate(x, gy); g.scale(1, .5); const gr = g.createRadialGradient(0, 0, 0, 0, 0, R);
    gr.addColorStop(0, `rgba(255,176,96,${(.2 * k).toFixed(3)})`); gr.addColorStop(.55, `rgba(240,140,70,${(.09 * k).toFixed(3)})`); gr.addColorStop(1, 'rgba(240,140,70,0)');
    g.globalCompositeOperation = 'lighter'; g.fillStyle = gr; g.fillRect(-R, -R, R * 2, R * 2); g.restore(); g.globalCompositeOperation = 'source-over'; } }
function v15Recolour(x_) {
  const hsl = (r, g_, b) => { r /= 255; g_ /= 255; b /= 255; const mx = Math.max(r, g_, b), mn = Math.min(r, g_, b), l = (mx + mn) / 2, d = mx - mn; if (!d) return [0, 0, l];
    const s_ = d / (1 - Math.abs(2 * l - 1)); let h = mx === r ? ((g_ - b) / d) % 6 : mx === g_ ? (b - r) / d + 2 : (r - g_) / d + 4; return [(h * 60 + 360) % 360, s_, l]; };
  const rgb = (h, s_, l) => { const c = (1 - Math.abs(2 * l - 1)) * s_, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2; const [r, g_, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
    return [Math.round((r + m) * 255), Math.round((g_ + m) * 255), Math.round((b + m) * 255)]; };
  const CW = x_.canvas.width, tc = document.createElement('canvas'); tc.width = CW; tc.height = x_.canvas.height; const tg = tc.getContext('2d', {willReadFrequently: true}); tg.drawImage(x_.canvas, 0, 0);
  const all = tg.getImageData(0, 0, CW, tc.height), D = all.data;   // read from a copy (the atlas itself is never read back), one write
  for (const k in WL_IDX) { const plum = /^oak_plum_/.test(k), deep = /^oak_deep_/.test(k) || /^pine_spruce_/.test(k); if (!plum && !deep) continue;
    const [sx, sy, w, h] = WL_IDX[k].r;
    for (let yy = sy; yy < sy + h; yy++) for (let xx = sx; xx < sx + w; xx++) { const i = (yy * CW + xx) * 4, d = D; if (!d[i + 3]) continue; let [H, S, L] = hsl(d[i], d[i + 1], d[i + 2]); if (S < .12 || L < .08) continue;
      if (plum && H > 240 && H < 345) { H = 92 + (H - 240) * .12; S *= .72; L *= 1.02; }
      else if (deep && H > 150 && H < 215) { H = 138 + (H - 150) * .25; S *= .9; } else continue;
      const c = rgb(H, Math.min(1, S), Math.min(1, L)); d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; } }
  x_.putImageData(all, 0, 0);
}

// =====================================================================================================================
// v0.16 · ONE STYLE (v16.js). His note on v0.15: "with my grass and other parts of the outland, youve gone back to the
// splotchiness... it looks like camo print" / "fences should like this [ref]... this is again part of the 3/4 isometric view rule" /
// "similarly paths should look like this" / "some parts of the world dont feel consistent visually".
// So the outlands are brought onto the ranch and the haven's own look:
//   · ground: one calm grass tone per country (the ranch's own 639f44 by the farms, drifting gently darker toward the old woods),
//     hand-placed sprigs, flowers and pebbles; no noise patches, no worn-earth stains, no forest-shade blotches
//   · roads: smooth curves (centripetal Catmull-Rom through the old points), one clean fill, a dark bank lip on the far edge,
//     a crisp light lip on the near edge, a dark grass rim all round; wheel ruts as clean lines on the roads and tracks
//   · water: smooth banks, a clean foam line, glints as hand-placed dashes
//   · paving: flags laid in rows that step on the 3/4 diagonal, each with a lit top-left and a dark bottom-right edge
//   · fences: every run redrawn in 3/4 (chunky posts with a lit top and a dark side face, rails that step along the run and
//     cast a small shadow) for horizontal, vertical and diagonal runs; the grey wire fences, the gates, the pickets,
//     the bridge posts and the broken fence too
//   · the old top-down boulders and pebbles are swapped for the 3/4 ones (rock15 / boulder15)
// =====================================================================================================================
const V16_ATLAS_H = 230;
// ---- smooth roads and water: every polyline becomes a centripetal Catmull-Rom curve, cut into ~6 px pieces ----------------
function v16Smooth(P, step = 6) {
  if (P.length < 3) return P.map(p => p.slice());
  const out = [P[0].slice()], E = [[2 * P[0][0] - P[1][0], 2 * P[0][1] - P[1][1]], ...P, [2 * P[P.length - 1][0] - P[P.length - 2][0], 2 * P[P.length - 1][1] - P[P.length - 2][1]]];
  for (let i = 1; i < E.length - 2; i++) {
    const p0 = E[i - 1], p1 = E[i], p2 = E[i + 1], p3 = E[i + 2], L = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), n = Math.max(1, Math.round(L / step));
    const tj = (a, b) => Math.pow(Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-3, .5);
    const t0 = 0, t1 = t0 + tj(p0, p1), t2 = t1 + tj(p1, p2), t3 = t2 + tj(p2, p3);
    for (let k = 1; k <= n; k++) { const t = t1 + (t2 - t1) * k / n;
      const L_ = (a, b, ta, tb) => [(tb - t) / (tb - ta) * a[0] + (t - ta) / (tb - ta) * b[0], (tb - t) / (tb - ta) * a[1] + (t - ta) / (tb - ta) * b[1]];
      const A1 = L_(p0, p1, t0, t1), A2 = L_(p1, p2, t1, t2), A3 = L_(p2, p3, t2, t3), B1 = L_(A1, A2, t0, t2), B2 = L_(A2, A3, t1, t3), C = L_(B1, B2, t1, t2);
      out.push(k === n ? p2.slice() : C); } }
  return out;
}
{ const roads = [];
  // the main road meets the ranch's own track (10-14 px wide at x 2448-2462 on the ranch picture's top edge) and the haven's own
  // path (50 px wide at x 2390-2439 on the haven picture's bottom edge): it narrows / widens into each over its last ~100 px
  const taper = (r, y, hw) => r.id !== 'main' ? hw : y > 4560 ? hw - 4 * wlClamp((y - 4560) / 100, 0, 1) : y < 830 ? hw + 14 * wlClamp((830 - y) / 80, 0, 1) : hw;
  for (const r of WL_ROADS) { const pts = r.id === 'main' ? r.pts.map((p, i) => i === 0 ? [2455, 4668] : i === r.pts.length - 2 ? [2412, 800] : i === r.pts.length - 1 ? [2414, 744] : p) : r.id === 'east' ? r.pts.map((p, i) => i === r.pts.length - 1 ? [9200, 1996] : p) : r.pts;
    const S = v16Smooth(pts); for (let i = 0; i < S.length - 1; i++) roads.push({ax: S[i][0], ay: S[i][1], bx: S[i + 1][0], by: S[i + 1][1], hw: taper(r, (S[i][1] + S[i + 1][1]) / 2, WL_HW[r.k]), k: r.k, road: r.id}); }
  for (const [P, hw] of [[WL_CREEK, WL_CREEK_HW], [WL_RIVER, 20]]) { const S = v16Smooth(P, 8); for (let i = 0; i < S.length - 1; i++) roads.push({ax: S[i][0], ay: S[i][1], bx: S[i + 1][0], by: S[i + 1][1], hw, k: 'creek'}); }
  WL_SEGS.length = 0; for (const s of roads) WL_SEGS.push(s); }
// the class of one ground pixel (v0.15's classes, but every edge is a clean shape: no noise wobble on roads, water or ponds)
function wlClass(x, y, segs) {
  if (inHole(x, y)) return 5;
  if (x >= LANE.x0 && x < LANE.x1 && y >= LANE.yb - 8 && y < LANE.y1) return 8;
  if ((x > 2700 && x < 3300 && y > 600 && y < 700) || (x > 8900 && x < 10000 && y > 690 && y < 2000)) { const pv = paveAt(x, y); if (pv) return pv.k === 'cob' ? 9 : 10; }
  for (const p of WL_PLANKS) if (x >= p[0] && x <= p[2] && y >= p[1] && y <= p[3]) return 4;
  let road = 99, water = 99;
  for (const s of segs) { const d = segD(x, y, s.ax, s.ay, s.bx, s.by) - s.hw; if (s.k === 'creek') { if (d < water) water = d; } else if (d < road) road = d; }
  for (const p of WL_PONDS) { const dx = x - p.x, dy = y - p.y; if (Math.abs(dx) > p.rx * 1.2 || Math.abs(dy) > p.ry * 1.2) continue; const a = Math.atan2(dy / p.ry, dx / p.rx), lobe = 1 + .05 * Math.sin(3 * a + p.x * .01) + .03 * Math.sin(5 * a + p.y * .01);   // a hand-drawn shape: two gentle lobes, never noise
    const e = Math.sqrt((dx / p.rx) ** 2 + (dy / p.ry) ** 2) / lobe; const d = (e - 1) * Math.min(p.rx, p.ry); if (d < water) water = d; }
  if (water < 0) { if (road < 0 && Math.hypot(x - WASHED[0], y - WASHED[1]) > 26) return 4; return 2; }
  if (road < 0) return 1;
  for (const f of WL_FIELDS) if (x >= f.x0 && x < f.x1 && y >= f.y0 && y < f.y1) {
    if (f.k === 'wheat') { const e = Math.min(x - f.x0, f.x1 - 1 - x, y - f.y0), rag = 1 + (wlH(x >> 2, y >> 3, 91) * 4 | 0);   // a hand-cut ragged edge (per 4 px), not noise
      if (e < rag - 1) return 0; if (y - f.y0 < 2 && ((x - f.x0 + 1) % 4) !== 2) return 0; return 6; }
    return f.k === 'orchard' ? 7 : 3; }
  return 0;
}
// ---- the grass: one tone per country (+ the sprigs' light and dark), drifting smoothly; the ranch's own green by the farms -------
const WL_PAL16 = [   // base, sprig light, sprig dark / rim, forest floor
  ['639f44', '7cb944', '4f8a3a', '4a8238'], ['619c43', '79b543', '4d873a', '467e36'], ['72a046', '8cb850', '5c8a3a', '527c36'],
  ['5a9640', '72ae4a', '467e38', '3e7236'], ['4c8644', '62a052', '3a6e3c', '33623a']].map(r => r.map(hexC));
function wlPal16(t) { const i = Math.min(3, Math.floor(t)), k = t - i; return WL_PAL16[0].map((_, j) => WL_PAL16[i][j].map((v, c) => Math.round(v + (WL_PAL16[i + 1][j][c] - v) * k))); }
// a sprig: hand-drawn little grass marks on a jittered 11 x 9 grid (four shapes, light or dark), never a repeated stamp row
const SPRIGS = [[[0, 0], [1, -1], [2, 0]], [[0, 0], [0, -1], [2, 0], [3, -1]], [[0, 0], [1, -1], [1, -2], [2, 0], [3, -1]], [[0, 0], [2, -1], [1, 0]]];
function sprig16(x, y) {
  const cx = Math.floor(x / 11), cy = Math.floor(y / 9), h = wlH(cx, cy, 133); if (h > .3) return 0;
  const tx = cx * 11 + 2 + (wlH(cx, cy, 134) * 6 | 0), ty = cy * 9 + 3 + (wlH(cx, cy, 135) * 4 | 0), sh = SPRIGS[(wlH(cx, cy, 136) * 4) | 0], dx = x - tx, dy = y - ty;
  for (const [a, b] of sh) if (a === dx && b === dy) return h < .12 ? 2 : 1;
  return 0;
}
// a pebble: two light pixels on one dark (rare, hand-placed feel)
function pebble16(x, y) {
  const cx = Math.floor(x / 37), cy = Math.floor(y / 29), h = wlH(cx, cy, 141); if (h > .22) return 0;
  const tx = cx * 37 + 4 + (wlH(cx, cy, 142) * 28 | 0), ty = cy * 29 + 4 + (wlH(cx, cy, 143) * 20 | 0), dx = x - tx, dy = y - ty;
  if (dy === 0 && (dx === 0 || dx === 1)) return 1; if (dy === 1 && (dx === 0 || dx === 1)) return 2; return 0;
}
// a pebble on a path: a lit stone and its dark underside
function pathPeb16(x, y) {
  const cx = Math.floor(x / 23), cy = Math.floor(y / 17), h = wlH(cx, cy, 151); if (h > .28) return 0;
  const tx = cx * 23 + 3 + (wlH(cx, cy, 152) * 16 | 0), ty = cy * 17 + 3 + (wlH(cx, cy, 153) * 10 | 0), dx = x - tx, dy = y - ty;
  if (dy === 0 && dx >= 0 && dx <= (h < .1 ? 1 : 0)) return 1; if (dy === 1 && dx >= 0 && dx <= (h < .1 ? 1 : 0)) return 2; return 0;
}
// paths: one clean fill (the ranch's own dirt), its lips and its rut lines; the old country's trails a touch darker, same family
const P16 = {fill: hexC('c7a165'), lit: hexC('d3af71'), side: hexC('aa844d'), lip: hexC('7e5d35'), rut: hexC('b48e56'), peb: hexC('ece0c4'), pebd: hexC('8e6c42')};
const P16W = {fill: hexC('bc9a62'), lit: hexC('cca86c'), side: hexC('a07c48'), lip: hexC('6e5232'), rut: hexC('a2844e'), peb: hexC('d8ccb4'), pebd: hexC('7a6040')};
// paving: flags laid in rows that step on the 3/4 diagonal (each row shifted 3 px), each flag with a lit top and left, a dark
// bottom and right, one flat fill (two stone tones, picked per flag, never noise)
function cityFlag(x, y) {
  const row = Math.floor(y / 7), r = y - row * 7, off = (row * 3) % 12, u = ((x + off) % 12 + 12) % 12, col = Math.floor((x + off) / 12), h = hvH(col, row, 33) % 10;
  const fill = h < 6 ? LANE_SS[3] : LANE_SS[2];
  if (r === 6 || u === 11) return LANE_SS[1];                 // the joint (dark)
  if (r === 5 || u === 10) return [fill[0] * .86 | 0, fill[1] * .86 | 0, fill[2] * .86 | 0];   // the flag's shaded bottom / right lip
  if (r === 0 || u === 0) return LANE_SS[4];                  // its lit top / left lip
  return fill;
}
// ---- one ground chunk (day colours) ---------------------------------------------------------------------------------------------
function wlChunkDay(ci, cj) {
  const S_ = WL.CH, x0 = ci * S_, y0 = cj * S_, P = 10, CW = S_ + 2 * P, CHh = S_ + 2 * P;
  const segs = segsNear(x0 - 14, y0 - 14, x0 + S_ + 14, y0 + S_ + 14, 8);
  const cls = new Uint8Array(CW * CHh);
  for (let j = 0; j < CHh; j++) for (let i = 0; i < CW; i++) cls[j * CW + i] = wlClass(x0 + i - P, y0 + j - P, segs);
  const C = (i, j) => cls[(j + P) * CW + i + P];
  const id = new ImageData(S_, S_), d = id.data;
  const rsegs = segs.filter(s => s.k === 'road' || s.k === 'track');
  for (let j = 0; j < S_; j++) for (let i = 0; i < S_; i++) {
    const x = x0 + i, y = y0 + j, c = C(i, j), o = (j * S_ + i) * 4; let col = null;
    if (c === 5) { d[o + 3] = 0; continue; }
    if (c === 8) { col = laneCol(x, y); d[o] = col[0]; d[o + 1] = col[1]; d[o + 2] = col[2]; d[o + 3] = 255; continue; }
    const t = wlBiome(x, y), wild = t > 3.2;
    if (c === 0 || c === 7) {
      const pal = wlPal16(t), deep = false;   // v0.16: one calm tone everywhere (no forest-floor patches: the canopies and their shadows give the depth)
      col = deep ? pal[3] : pal[0];
      const sp = sprig16(x, y); if (sp) col = sp === 1 ? (deep ? pal[2] : pal[1]) : pal[2];
      if (!deep) { const pb = pebble16(x, y); if (pb) col = pb === 1 ? [0xb4, 0xae, 0x9c] : [0x6a, 0x64, 0x58]; }
      // the dark rim: round every path, under every bank, field, wheat and plank edge (a clean 1-2 px band)
      const up = C(i, j - 1), up2 = C(i, j - 2), lf = C(i - 1, j), rt = C(i + 1, j), dn = C(i, j + 1);
      const hard = q => q === 1 || q === 9 || q === 10;
      if (hard(up) || hard(lf) || hard(rt) || hard(dn)) col = pal[2];
      else if (hard(up2)) col = [pal[2][0] + pal[0][0] >> 1, pal[2][1] + pal[0][1] >> 1, pal[2][2] + pal[0][2] >> 1];
      if (up === 2 || up === 3) col = pal[2];
      if (up2 === 6 && up === 6) col = pal[2]; else if (up === 6 || up2 === 6) col = [Math.max(0, pal[2][0] - 10), Math.max(0, pal[2][1] - 12), Math.max(0, pal[2][2] - 6)];
      if (c === 0 && (up === 4 || up2 === 4)) col = pal[2];
      if (c === 7 && ((x >> 2) + (y >> 2)) % 9 === 0 && wlH(x >> 2, y >> 2, 3) < .3) col = pal[1];
      if (!deep && t < 3) { const fl = wlFlower(x, y); if (fl) col = fl; }
      col = holeTint(col, pal[0], x, y);
    } else if (c === 1) {
      const Q = wild ? P16W : P16; col = Q.fill;
      const pq = q => q === 1 || q === 4 || q === 5, upP = pq(C(i, j - 1)), dnP = pq(C(i, j + 1)), lfP = pq(C(i - 1, j)), rtP = pq(C(i + 1, j));
      if (rsegs.length) { let bd = 99, bs = null; for (const s of rsegs) { const dd = segD(x, y, s.ax, s.ay, s.bx, s.by); if (dd < bd) { bd = dd; bs = s; } }   // two clean wheel ruts
        if (bs && Math.abs(bd - bs.hw * .45) < .6) col = Q.rut; }
      const pb = pathPeb16(x, y); if (pb) col = pb === 1 ? Q.peb : Q.pebd;
      if (!upP) col = Q.lip;                                          // the far bank's dark lip
      else if (!dnP) col = Q.lit;                                     // the near edge: a crisp light lip
      else if (!lfP || !rtP) col = Q.side;
    } else if (c === 2) {
      const a1 = C(i, j - 1) !== 2, a2 = C(i, j - 2) !== 2, a3 = C(i, j - 3) !== 2, a4 = C(i, j - 4) !== 2;
      const W_ = WL_WATER;
      const b1 = C(i, j + 1) !== 2, b2 = C(i, j + 2) !== 2, b3 = C(i, j + 3) !== 2, b4 = C(i, j + 4) !== 2;
      const nearPl = C(i, j - 1) === 4 || C(i, j - 2) === 4 || C(i, j - 3) === 4, shPl = C(i - 1, j) === 4 || C(i - 2, j) === 4 || C(i - 3, j) === 4 || C(i, j - 4) === 4 || C(i, j - 5) === 4 || C(i, j - 6) === 4;
      const st = wlH(x >> 2, (y + (x >> 2)) >> 1, 93) < .45;
      col = a1 ? WL_BANKN[0] : a2 ? WL_BANKN[1] : a3 ? WL_WSH : a4 ? WL_FOAM : W_[0];
      if (nearPl) col = C(i, j - 1) === 4 ? WL_PLANK[1] : C(i, j - 2) === 4 ? [0x4a, 0x2c, 0x18] : [0x2a, 0x1a, 0x0e];
      else if (!a1 && !a2 && b1) col = st ? WL_STONEB[2] : WL_BANKS[2];
      else if (!a1 && !a2 && b2) col = st ? WL_STONEB[1] : WL_BANKS[1];
      else if (!a1 && !a2 && b3) col = st ? WL_STONEB[0] : WL_BANKS[0];
      else if (!a1 && !a2 && b4) col = W_[3];
      else if (shPl && !a1) col = WL_WSH;
      if (!a1 && !a2 && !a3 && !a4 && !b1 && !b2 && !b3 && !b4 && !nearPl && !shPl) {
        const sideL = C(i - 1, j) !== 2, sideR = C(i + 1, j) !== 2;
        if (sideL && C(i - 1, j) !== 4) col = WL_BANKN[1]; else if (sideR) col = WL_FOAM;
        else { const deep = C(i, j - 9) === 2 && C(i, j + 6) === 2 && C(i - 8, j) === 2 && C(i + 8, j) === 2; col = deep ? W_[1] : W_[0]; if (wild && deep) col = W_[3];
          const gx = Math.floor(x / 19), gy = Math.floor(y / 11), gh = wlH(gx, gy, 17);   // glints: short hand-placed dashes
          if (gh < .35) { const tx = gx * 19 + 3 + (wlH(gx, gy, 18) * 10 | 0), ty = gy * 11 + 3 + (wlH(gx, gy, 19) * 6 | 0); if (y === ty && x >= tx && x < tx + 3 + (gh < .15 ? 2 : 0)) col = W_[2]; } }
      }
    } else if (c === 3) {
      const F_ = WL_FIELDS.find(q => x >= q.x0 && x < q.x1 && y >= q.y0 && y < q.y1), r = F_ ? (y - F_.y0) % 9 : y % 9;
      col = r === 0 ? [0x9a, 0x72, 0x48] : r === 1 ? WL_SOIL[2] : r < 4 ? WL_SOIL[0] : r < 6 ? [0x4a, 0x32, 0x1c] : WL_SOIL[1];
      if (C(i, j - 1) !== 3) col = [0x9a, 0x72, 0x48]; if (C(i, j + 1) !== 3 || C(i, j + 2) !== 3) col = [0x3a, 0x26, 0x16]; else if (C(i, j + 3) !== 3) col = [0x5a, 0x3c, 0x22];
    } else if (c === 6) {
      const F_ = WL_FIELDS.find(q => x >= q.x0 && x < q.x1 && y >= q.y0 && y < q.y1); col = wheatCol(x, y, F_);
      if (C(i, j + 1) !== 6) col = [0x5a, 0x40, 0x1c]; else if (C(i, j + 2) !== 6 || C(i, j + 3) !== 6 || C(i, j + 4) !== 6) col = ((x + (y >> 1)) % 3 === 0) ? [0x8a, 0x6a, 0x2a] : ((x % 3) === 1 ? [0xc0, 0x9a, 0x3e] : [0xa8, 0x86, 0x34]);
    } else if (c === 9 || c === 10) {
      const ox = x % 1792, oy = y;
      if (c === 10) { col = cityFlag(x, y); const pv = q => q === 9 || q === 10;
        if (!pv(C(i, j + 1))) col = LANE_CB[0]; else if (!pv(C(i, j + 2))) col = LANE_CB[1]; else if (!pv(C(i, j + 3))) col = LANE_CB[4];
        else if (!pv(C(i - 1, j)) || !pv(C(i + 1, j)) || !pv(C(i, j - 1))) col = LANE_CB[3]; }
      else { const q = laneCobble(ox, oy); col = q[0] === 'c' ? LANE_CB[+q[1]] : LANE_SS[+q[1]]; }
      if (C(i, j - 1) !== c && C(i, j - 1) !== 9 && C(i, j - 1) !== 10) col = LANE_DK;
    } else if (c === 4) {
      const r = y % 4; col = r === 3 ? WL_PLANK[3] : r === 0 ? WL_PLANK[2] : (x * 13 + (y >> 2) * 7) % 23 === 0 ? WL_PLANK[1] : WL_PLANK[0];
      if (C(i, j + 1) !== 4) col = WL_PLANK[3];
      if (C(i - 1, j) === 2 || C(i - 1, j) === 0) col = WL_PLANK[3]; else if (C(i - 2, j) === 2) col = WL_PLANK[2];
      if (C(i + 1, j) === 2 || C(i + 1, j) === 0) col = WL_PLANK[3]; else if (C(i + 2, j) === 2) col = WL_PLANK[1];
    }
    d[o] = col[0]; d[o + 1] = col[1]; d[o + 2] = col[2]; d[o + 3] = 255;
  }
  return id;
}
// ---- fences in 3/4 ------------------------------------------------------------------------------------------------------------------
// palettes: o outline, d dark (shade side), m mid, l lit side, c the lit top cap; rails r1 lit top / r2 underside
const FPAL = {
  rail: {o: '#41331d', d: '#7e512c', m: '#a56f3b', l: '#cb924c', c: '#e3b26a', r1: '#cb924c', r2: '#8e5c30', H: 13, rails: [4, 9], kind: 'rail'},
  old: {o: '#2a2626', d: '#5a524e', m: '#7e7470', l: '#a39a90', c: '#c8c0b2', r1: '#c4c8d0', r2: '#5a5e66', H: 13, rails: [5, 10], kind: 'wire'},
  picket: {o: '#5a5048', d: '#b8b0a0', m: '#e2dccc', l: '#f6f0e0', c: '#fffaf0', r1: '#e2dccc', r2: '#9a9284', H: 11, rails: [6], kind: 'rail'},
};
const FSH = 'rgba(20,34,12,.30)';   // the small shadow a rail or a post casts on the grass
function v16Paint(x_, X0, Y0, Wd) {
  const out = {}; let cx = 0, cy = 0, rowH = 0;
  const mk = (name, w, h, ax, ay, fn, extra) => {
    const buf = new Array(w * h).fill(null);
    const S = {px(x, y, c) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < w && y < h) buf[y * w + x] = c; },
      sh(x, y) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < w && y < h && !buf[y * w + x]) buf[y * w + x] = FSH; },
      rect(x, y, ww, hh, c) { for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) S.px(x + i, y + j, c); }};
    fn(S);
    if (cx + w > Wd) { cx = 0; cy += rowH + 2; rowH = 0; }
    if (cy + h > V16_ATLAS_H) console.warn('v16: atlas full at', name);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = buf[y * w + x]; if (!c) continue; x_.clearRect(X0 + cx + x, Y0 + cy + y, 1, 1); x_.fillStyle = c; x_.fillRect(X0 + cx + x, Y0 + cy + y, 1, 1); }
    out[name] = {r: [X0 + cx, Y0 + cy, w, h], a: [ax, ay], b: [], s: null, g: false, pix: true, noSh: true, ...(extra || {})};
    cx += w + 2; rowH = Math.max(rowH, h);
  };
  // a post, foot at (px, py): 3 px wide (lit / mid / shade side) inside a dark outline, a lit top cap two rows deep
  const post = (S, px, py, F, Hh = F.H, shadow = true) => {
    if (shadow) { for (let k = 0; k < 3; k++) { S.sh(px + 2 + k, py); S.sh(px + 3 + k, py + 1); } }
    S.rect(px - 2, py - Hh - 1, 5, Hh + 2, F.o);
    for (let y = py - Hh; y <= py; y++) { S.px(px - 1, y, F.l); S.px(px, y, F.m); S.px(px + 1, y, F.d); }
    S.px(px - 1, py - Hh, F.c); S.px(px, py - Hh, F.c); S.px(px + 1, py - Hh, F.l); S.px(px - 1, py - Hh + 1, F.c); S.px(px, py - Hh + 1, F.l);
    if (F.kind === 'rail' && F !== FPAL.picket) S.px(px, py - Hh + 5, F.d);   // a knot
  };
  // a picket: 3 px plank with a pointed lit top
  const picket = (S, px, py, F) => { S.sh(px + 2, py + 1); S.sh(px + 3, py + 1);
    S.rect(px - 2, py - F.H + 1, 5, F.H, F.o); S.px(px, py - F.H, F.o); S.px(px - 1, py - F.H, F.o); S.px(px + 1, py - F.H, F.o); S.px(px, py - F.H - 1, F.o);
    for (let y = py - F.H + 1; y < py; y++) { S.px(px - 1, y, F.l); S.px(px, y, F.m); S.px(px + 1, y, F.d); } S.px(px, py - F.H, F.c); S.px(px - 1, py - F.H + 1, F.c); };
  // the rails from post A (ax, ay) to the next post (ax + sx, ay + sy): they step along the run, lit on top, dark under, with a shadow
  const rails = (S, ax, ay, sx, sy, F) => {
    const shallow = Math.abs(sx) >= Math.abs(sy);
    for (const hgt of F.rails) {
      const wire = F.kind === 'wire';
      if (shallow) { const n = Math.abs(sx), dir = Math.sign(sx);
        const ys = []; for (let c = 0; c <= n; c++) ys.push(ay - hgt + Math.round(sy * c / n) + (wire ? (c > n * .25 && c < n * .75 ? 1 : 0) : 0));
        for (let c = 1; c < n; c++) { const x = ax + c * dir, fy = ay + Math.round(sy * c / n); S.sh(x + 1, fy + 1 + (hgt > 6 ? 1 : 0)); }
        if (!wire) for (let c = 1; c < n; c++) { const x = ax + c * dir, y = ys[c], yp = ys[c - 1]; for (let yy = Math.min(y, yp) - 1; yy <= Math.max(y, yp) + 2; yy++) S.px(x, yy, F.o); }
        for (let c = 1; c < n; c++) { const x = ax + c * dir, y = ys[c]; if (wire) { S.px(x, y, F.r1); S.px(x, y + 1, F.r2); } else { S.px(x, y, F.r1); S.px(x, y + 1, F.r2); } } }
      else { const n = Math.abs(sy), dir = Math.sign(sy);
        // a run going back (N-S): the rail is seen from above, a lit top strip with its shade side; its shadow falls to the right
        for (let r = 1; r < n; r++) { const y = ay - hgt + r * dir, x = ax + Math.round(sx * r / n); S.sh(x + 5, y + hgt - 1); S.sh(x + 6, y + hgt - 1); }
        if (hgt !== F.rails[F.rails.length - 1]) continue;   // seen from above the rails stack: one strip
        // the rail is nailed to the posts' east face: a strip beside the posts (lit top, shade side), its shadow just east of it
        for (let r = 0; r <= n; r++) { const y = ay - hgt + r * dir, x = ax + 3 + Math.round(sx * r / n); if (!wire) { S.px(x - 1, y, F.o); S.px(x + 2, y, F.o); S.px(x, y, F.r1); S.px(x + 1, y, F.r2); } else { S.px(x, y, F.r1); S.px(x + 1, y, F.r2); } } } }
  };
  // every fence section the map needs (one sprite per distinct step), a lone post, and the gate posts
  const steps = new Set();
  for (const F of WL_FENCES) for (let i = 0; i < F.pts.length - 1; i++) for (const st of fenceSteps16(F.pts[i], F.pts[i + 1], F.k)) steps.add(F.k + ':' + st.sx + ':' + st.sy);
  for (const key of steps) { const [k, sx_, sy_] = key.split(':'), sx = +sx_, sy = +sy_, F = FPAL[k];
    const xa = Math.min(0, sx) - 3, xb = Math.max(0, sx) + 6, ya = Math.min(0, sy) - F.H - 3, yb = Math.max(0, sy) + 3, w = xb - xa + 1, h = yb - ya + 1;
    mk('f16_' + key, w, h, -xa, -ya, S => { const ax = -xa, ay = -ya; rails(S, ax, ay, sx, sy, F); post(S, ax, ay, F); }); }
  for (const k of ['rail', 'old']) mk('f16post_' + k, 9, FPAL[k].H + 6, 3, FPAL[k].H + 3, S => post(S, 3, FPAL[k].H + 3, FPAL[k]));
  mk('f16gatepost', 11, 22, 4, 19, S => { const F = {...FPAL.rail, H: 16}; post(S, 4, 19, F); S.px(4, 1, F.o); S.px(3, 2, F.c); S.px(4, 2, F.c); S.px(5, 2, F.l); });
  mk('f16bpost', 8, 10, 2, 7, S => post(S, 2, 7, {...FPAL.rail, H: 6}));
  // the locked gate on the dam paddock: two tall posts, three rails, a brace, a chain and a padlock
  mk('f16locked', 34, 22, 15, 19, S => { const F = FPAL.rail, ax = 2, bx = 28, fy = 19;
    for (let x = ax + 1; x < bx; x++) { S.sh(x + 1, fy + 1); }
    for (const h of [3, 8, 13]) { for (let x = ax + 1; x < bx; x++) { S.px(x, fy - h - 1, F.o); S.px(x, fy - h, F.r1); S.px(x, fy - h + 1, F.r2); S.px(x, fy - h + 2, F.o); } }
    for (let k = 0; k < 24; k++) { const x = ax + 2 + k, y = fy - 3 - Math.round(k * .42); S.px(x, y, F.d); }
    post(S, ax, fy, {...F, H: 16}); post(S, bx, fy, {...F, H: 16});
    S.rect(14, 8, 3, 4, '#5a5e66'); S.px(15, 9, '#c8ccd8'); S.px(15, 7, '#8a8e96'); S.px(14, 7, '#8a8e96'); S.px(16, 7, '#8a8e96'); });
  // a run of pickets (Kindlewick's cottage fronts), 64 wide, front-on, lit tops, a rail behind, a shadow under
  mk('f16picket', 68, 16, 33, 13, S => { const F = FPAL.picket, fy = 13;
    for (let x = 1; x < 66; x++) { S.px(x, fy - 7, F.o); S.px(x, fy - 6, F.r1); S.px(x, fy - 5, F.r2); S.px(x, fy - 4, F.o); S.sh(x + 1, fy + 1); }
    for (let x = 3; x < 66; x += 5) picket(S, x, fy, F); });
  // the broken fence by the empty cabin: one good post, a leaning one, a fallen one; a rail still up, a rail hanging
  mk('f16frag', 40, 22, 6, 18, S => { const F = FPAL.rail, fy = 18;
    for (let x = 7; x < 20; x++) { S.px(x, fy - 10, F.o); S.px(x, fy - 9, F.r1); S.px(x, fy - 8, F.r2); S.px(x, fy - 7, F.o); S.sh(x + 1, fy + 1); }
    for (let k = 0; k < 14; k++) { const x = 20 + k, y = fy - 9 + Math.round(k * .55); S.px(x, y - 1, F.o); S.px(x, y, F.r1); S.px(x, y + 1, F.r2); S.px(x, y + 2, F.o); }
    for (let x = 8; x < 18; x++) { S.px(x, fy - 5, F.o); S.px(x, fy - 4, F.r1); S.px(x, fy - 3, F.r2); S.px(x, fy - 2, F.o); }
    post(S, 6, fy, F); post(S, 19, fy, {...F, H: 11});
    for (let x = 30; x < 38; x++) { S.px(x, fy - 2, F.o); S.px(x, fy - 1, F.l); S.px(x, fy, F.d); S.px(x, fy + 1, F.o); S.sh(x + 1, fy + 2); } S.px(37, fy - 1, F.c); });
  // ---- rocks and boulders, redrawn like the ranch's own: a chunky block with a flat foot, a lit top plane, a mid front face, a
  // dark right side, dark edge lines between the faces, a warm dark outline (replaces v0.15's egg-shaped rock15 / boulder15)
  const RK = {o: '#3e3222', hi: '#d8d0aa', top: '#b8b496', fr: '#98937c', fr2: '#86826c', sd: '#6e6a5a', base: '#5a5648', moss: '#7a9a4a', moss2: '#5a7a3a'};
  const rock16 = (name, w, h, seed, mossy) => { const v = WL_IDX[name] || {};
    mk(name, w + 2, h + 2, (w >> 1) + 1, h, S => { const cx_ = w / 2 + 1, cy_ = h / 2 + 1, chip = wlH(seed, 1, 7) < .5;
      const inside = (x, y) => { const nx = (x + .5 - cx_) / (w / 2), ny = (y + .5 - cy_) / (h / 2), e = ny > 0 ? 6 : 2.4; if (Math.abs(nx) ** 2.6 + Math.abs(ny) ** e > 1) return false;
        if (chip && nx > .55 && ny < -.45) return false; if (!chip && nx < -.6 && ny < -.5) return false; return true; };
      const ridge = x => Math.round(1 + h * .42 - (x - cx_) * .18), side = y => Math.round(w * .64 + 1 + (y - h * .5) * .12);
      for (let y = 0; y < h + 2; y++) for (let x = 0; x < w + 2; x++) { if (!inside(x, y)) continue;
        const yr = ridge(x), xs = side(y); let c;
        if (y < yr) c = (y < yr - Math.max(2, h * .22) && x < cx_) ? RK.hi : RK.top;
        else if (x >= xs) c = RK.sd; else c = y > h - 1 ? RK.fr2 : RK.fr;
        if (y >= h) c = RK.base;
        if ((y === yr && x > 2 && x < xs) || (x === xs && y >= yr && y < h)) c = RK.o;   // the edge lines
        if (mossy && y < yr - 1 && wlH(x >> 1, y, seed + 3) < .55 && x < xs) c = wlH(x, y, seed + 4) < .5 ? RK.moss : RK.moss2;
        S.px(x, y, c); }
      // the outline
      const add = []; for (let y = -1; y < h + 3; y++) for (let x = -1; x < w + 3; x++) if (!inside(x, y) && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => inside(x + dx, y + dy))) add.push([x, y]);
      for (const [x, y] of add) S.px(x, y, RK.o);
    }, {b: v.b || [], s: v.s || ['blob', 1, 0, (w >> 1) + 1, 2], pix: false, noSh: false}); };
  [[10, 7], [14, 9], [12, 8], [17, 10], [9, 6], [15, 8]].forEach(([w, h], i) => rock16('rock15_' + i, w, h, 200 + i, i % 3 === 1));
  [[30, 20], [24, 17], [34, 22], [22, 15]].forEach(([w, h], i) => rock16('boulder15_' + i, w, h, 220 + i, i !== 2));
  // the seam where the main road meets the ranch's own track: the ranch picture's top row closes its track with an outline; one row of
  // the track drawn over it so the two run on without a line
  { const row = ['639f44', '7e5d35', 'd3af71', 'aa844d', 'd3af71', 'd3af71', 'd3af71', 'd3af71', 'd3af71', 'd3af71', 'aa844d', 'aa844d', 'd3af71', '7e5d35', '8ac155'];
    mk('seam16', 15, 1, 0, 0, S => row.forEach((c, i) => S.px(i, 0, '#' + c))); }
  // ---- small toadstools at the ranch's scale (the old ones stood as tall as the boy's head)
  const MU = [['#c8403a', '#e86a5a'], ['#c87a3a', '#e8a860'], ['#b89a6a', '#dcc08a']];
  MU.forEach(([cap, lit], v) => mk('mush16_' + v, 9, 9, 4, 7, S => { S.sh(5, 8); S.sh(6, 8); S.sh(7, 8);
    S.rect(3, 4, 3, 4, '#3e3222'); S.px(4, 5, '#f0e6d0'); S.px(4, 6, '#d8ccb0'); S.px(4, 7, '#d8ccb0');
    S.rect(1, 1, 7, 4, '#3e3222'); S.rect(2, 0, 5, 1, '#3e3222'); S.rect(2, 1, 5, 3, cap); S.px(3, 1, lit); S.px(2, 2, lit); S.px(4, 1, lit); if (v === 0) { S.px(5, 2, '#f6eee0'); S.px(3, 3, '#f6eee0'); } S.rect(1, 4, 7, 1, '#3e3222'); }));
  return out;
}
// the posts along one fence run: rounded positions, the step to the next post per section (a handful of distinct steps)
function fenceSteps16(A, B, k) {
  const [ax, ay] = A, [bx, by] = B, L = Math.hypot(bx - ax, by - ay), steep = Math.abs(by - ay) > Math.abs(bx - ax);
  const n = Math.max(1, Math.round(L / (steep ? 22 : 12))), pts = [];
  for (let q = 0; q <= n; q++) pts.push([Math.round(ax + (bx - ax) * q / n), Math.round(ay + (by - ay) * q / n)]);
  const out = []; for (let q = 0; q < n; q++) out.push({x: pts[q][0], y: pts[q][1], sx: pts[q + 1][0] - pts[q][0], sy: pts[q + 1][1] - pts[q][1], last: false});
  out.push({x: pts[n][0], y: pts[n][1], sx: 0, sy: 0, last: true}); return out;
}
// v0.16: one diagonal run (the wheat at the neighbour's, fenced along its south-east side down to the lane's verge)
WL_FENCES.push({k: 'rail', pts: [[1442, 4646], [1530, 4704], [1640, 4672]]});
// the swimming hole reaches the jetty (it stood on dry grass), and the road to Kindlewick runs on under the gate's arch
WL_PONDS.push({x: 1628, y: 1492, rx: 34, ry: 12});
// place every run (replaces v0.15's flat rail / railv / old / oldv sprites; keeps their names, so the breakable ones still break)
function v16Fences() {
  wlAdd('seam16', WL_HOLES.ranch.x + 448, WL_HOLES.ranch.y);
  for (const F of WL_FENCES) for (let i = 0; i < F.pts.length - 1; i++) {
    const [ax, ay] = F.pts[i], [bx, by] = F.pts[i + 1], L = Math.hypot(bx - ax, by - ay), P_ = fenceSteps16(F.pts[i], F.pts[i + 1], F.k);
    const gapAt = (x, y) => (F.gaps || []).some(([gx, gy, gr]) => Math.hypot(x - gx, y - gy) <= gr + 6);
    for (let q = 0; q < P_.length; q++) { const p = P_[q], x = p.x, y = p.y;
      if (gapAt(x, y)) { if ((F.gaps || []).some(([gx, gy, gr]) => gr > 0 && Math.abs(Math.hypot(x - gx, y - gy) - gr - 6) < 6)) { const o = wlAdd(F.k === 'old' ? 'oldpost' : 'gatepost', x, y); if (o) o.I = WL_IDX[F.k === 'old' ? 'f16post_old' : 'f16gatepost']; } continue; }
      if (p.last && i < F.pts.length - 2) continue;   // the corner post comes with the next leg
      const nextGap = !p.last && gapAt(x + p.sx, y + p.sy), key = p.last || nextGap ? 'f16post_' + F.k : 'f16_' + F.k + ':' + p.sx + ':' + p.sy;
      const o = wlAdd(F.k === 'old' ? 'old' : 'rail', x, y, {tag: 'fence'}); if (o) o.I = WL_IDX[key] || WL_IDX['f16post_' + F.k]; koSet(x, y, 8);
      if (!p.last) for (let q2 = 0; q2 < Math.hypot(p.sx, p.sy); q2 += 2) cgSet(Math.round(x + p.sx / Math.hypot(p.sx, p.sy) * q2), Math.round(y + p.sy / Math.hypot(p.sx, p.sy) * q2)); } }
}
// after the atlas: the old flat props point at their 3/4 drawings (names kept, collision shapes kept)
function v16Alias() {
  const swap = (from, to) => { const A_ = WL_IDX[from], B_ = WL_IDX[to]; if (!A_ || !B_) return; WL_IDX[from] = {...B_, b: A_.b && A_.b.length ? A_.b : B_.b}; };
  for (let k = 0; k < 4; k++) swap('rock_' + k, 'rock15_' + [0, 1, 3, 4][k]);
  swap('boulder_0', 'boulder15_0'); swap('boulder_1', 'boulder15_2');
  swap('picket', 'f16picket'); swap('fencefrag', 'f16frag'); swap('locked', 'f16locked'); swap('bpost', 'f16bpost'); swap('gatepost', 'f16gatepost');
  for (let v = 0; v < 3; v++) swap('mush_' + v, 'mush16_' + v);
  swap('oldpost', 'f16post_old'); swap('railpost', 'f16post_rail'); swap('rail', 'f16_rail:12:0'); swap('old', 'f16_old:12:0');
}
// ---- the old east gate, in 3/4 (shut: three rails, a brace, the wire; open: swung back toward you) -----------------------------------
function drawGate(a, b, t) {
  const n = NIGHTNESS[a] * (1 - t) + NIGHTNESS[b] * t, [gx, gy] = FK.gate, C = n > .5 ? GATE_N : GATE_C;
  const cap = n > .5 ? '#c4c0e0' : '#e3b26a', lit = n > .5 ? C.lit : '#cb924c', mid = n > .5 ? C.wood : '#a56f3b', dk = n > .5 ? C.dark : '#7e512c', o = C.o;
  const R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  const post = x => { R(x + 2, gy, 4, 2, 'rgba(20,34,12,.3)'); R(x - 2, gy - 23, 5, 25, o); R(x - 1, gy - 22, 1, 23, lit); R(x, gy - 22, 1, 23, mid); R(x + 1, gy - 22, 1, 23, dk); R(x - 1, gy - 22, 2, 2, cap); R(x + 1, gy - 22, 1, 1, lit); };
  post(gx - 16);
  if (!story.called) {
    R(gx - 13, gy + 1, 29, 1, 'rgba(20,34,12,.3)');
    for (const ry of [gy - 18, gy - 11, gy - 4]) { R(gx - 14, ry - 1, 29, 4, o); R(gx - 14, ry, 29, 1, lit); R(gx - 14, ry + 1, 29, 1, mid); }
    g.fillStyle = dk; for (let k = 0; k < 26; k++) g.fillRect(gx - 13 + k, gy - 4 - Math.round(k * .55), 2, 1);
    g.fillStyle = C.wire; for (let k = 0; k < 5; k++) g.fillRect(gx + 11 + (k % 2), gy - 15 + k * 2, 3, 1);
    R(gx - 5, gy - 16, 10, 7, C.sign); R(gx - 5, gy - 16, 10, 1, o); R(gx - 5, gy - 10, 10, 1, o); R(gx + 5, gy - 15, 1, 6, dk);
  } else {
    for (const ry of [gy - 18, gy - 11, gy - 4]) for (let k = 0; k < 16; k++) { const x = gx - 15 - k, y = ry + Math.round(k * .5);
      R(x, y - 1, 1, 4, o); R(x, y, 1, 1, lit); R(x, y + 1, 1, 1, mid); }
    for (let k = 0; k < 16; k++) R(gx - 14 - k, gy + 2 + Math.round(k * .5), 1, 1, 'rgba(20,34,12,.3)');
    R(gx - 34, gy - 11, 5, 21, o); R(gx - 33, gy - 10, 1, 19, lit); R(gx - 32, gy - 10, 2, 19, mid); R(gx - 33, gy - 10, 2, 1, cap);
    g.fillStyle = C.wire; g.fillRect(gx - 31, gy - 12, 2, 1); g.fillRect(gx - 30, gy - 11, 1, 2);
  }
  post(gx + 16);
}
// the outlands' woods, scrub and long grass recoloured into the ranch's green family (no teal, plum, grey-olive or ochre canopies)
function v16Recolour(x_) {
  const hsl = (r, g_, b) => { r /= 255; g_ /= 255; b /= 255; const mx = Math.max(r, g_, b), mn = Math.min(r, g_, b), l = (mx + mn) / 2, d = mx - mn; if (!d) return [0, 0, l];
    const s_ = d / (1 - Math.abs(2 * l - 1)); let h = mx === r ? ((g_ - b) / d) % 6 : mx === g_ ? (b - r) / d + 2 : (r - g_) / d + 4; return [(h * 60 + 360) % 360, s_, l]; };
  const rgb = (h, s_, l) => { const c = (1 - Math.abs(2 * l - 1)) * s_, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2; const [r, g_, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
    return [Math.round((r + m) * 255), Math.round((g_ + m) * 255), Math.round((b + m) * 255)]; };
  const CW = x_.canvas.width, tc = document.createElement('canvas'); tc.width = CW; tc.height = x_.canvas.height; const tg = tc.getContext('2d', {willReadFrequently: true}); tg.drawImage(x_.canvas, 0, 0);
  const all = tg.getImageData(0, 0, CW, tc.height), D = all.data, done = new Set();
  const RX = /^(oak_(wild|deep|wood|scrub|gold|plum)|pine_(wildpine|spruce|scrubpine)|bush_(wild|wood|scrub)|grass_(wild|wood|scrub))_/;
  for (const k in WL_IDX) { if (!RX.test(k)) continue; const [sx, sy, w, h] = WL_IDX[k].r, key = sx + ',' + sy; if (done.has(key)) continue; done.add(key);
    const gold = /^oak_gold|^grass_scrub/.test(k);
    for (let yy = sy; yy < sy + h; yy++) for (let xx = sx; xx < sx + w; xx++) { const i = (yy * CW + xx) * 4; if (!D[i + 3]) continue; let [H, S, L] = hsl(D[i], D[i + 1], D[i + 2]);
      if (S < (/^grass_/.test(k) ? .03 : .1) || L < .07 || H < 35 || H > 200) continue;           // outlines, trunks and blossoms keep their colour
      if (gold) { H = 84 + (H - 49) * .35; S = Math.min(1, S * 1.05); L = Math.max(.12, L * .94); } else { H = 116 + (H - 116) * .3; S = Math.min(1, Math.max(S, .3)); L = Math.min(.8, L * 1.12 + .015); }
      const c = rgb((H + 360) % 360, S, L); D[i] = c[0]; D[i + 1] = c[1]; D[i + 2] = c[2]; } }
  x_.putImageData(all, 0, 0);
}
function v16Hooks() { return {get WATL() { return WATL; }, WL_IDX, wlClass, WL_SEGS, WL_FENCES}; }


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
jobs.push(Promise.all([load(A.wspr.img), load(A.wspr.glow)]).then(([a_, b_]) => { wlBuildAtlas(a_, b_); wlGen(); wlCritters(); v15AfterGen(); }));
for (const z of ['sacral']) { img[z] = {bg: {}, atlas: {}}; for (const m of STATES) jobs.push(load(A[z].bg[m]).then(i => img[z].bg[m] = i), load(A[z].atlas[m]).then(i => img[z].atlas[m] = i)); }
for (const r of ['bar', 'curio', 'hear', ...ROOMS12]) { img[r] = {}; jobs.push(load(A[r].bg).then(i => img[r].bg = i), load(A[r].atlas).then(i => img[r].atlas = i)); }
for (const m of [...STATES, 'in']) jobs.push(load(A.ranger[m]).then(i => PARTY_IMG.ranger[m] = i), load(A.folk[m]).then(i => FOLKIMG[m] = i), load(A.folk2[m]).then(i => FOLKIMG2[m] = i));
for (const m of STATES) jobs.push(load(A.dogRun[m]).then(i => DOGIMG[m] = i));
Promise.all(jobs).then(() => { snapCam(); window.__scape = {hero, gran, granGo, granNext, GRAN_SPOTS, GRAN_NIGHT, granPath, granOk, chickens, crate, dogS, setPunch, pose(st, pt) { setPunch(st); hero.punch = pt; hero.hold = pt > 0; hero.hitDone = true; }, get cam() { return cam; }, get W() { return W; }, get free() { return free; }, get scene() { return scene; }, setLook, setPrompt, set hour(h) { hour = h; }, set entries(v) { entries = v; },
  // v0.7 hooks
  rune, spirits: () => spirits, orbs, shots, breakRune, startDodge, keys, get hearts() { return hearts; }, set hearts(v) { hearts = v; }, get orbCount() { return orbCount; },
  set freeze(v) { FREEZE = v; }, get H() { return H; }, get k() { return cv.clientWidth / W; },
  setScene(name, x, y, dir = 0) { const was = scene; scene = name; hero.x = x; hero.y = y; hero.dir = dir; pending = null; fade = 0; parts.length = 0; uiSync(); fit(); snapCam(); placeCompanions(true); if (was !== name) sceneEntered(was); },
  slip, fx, SKILLS, ENCOUNTERS, perfectSlip, landOnSpirit, get hitstop() { return hitstop; }, set hitstop(v) { hitstop = v; },
  // v0.9 hooks: moves, the fight's numbers, and a headless fixed-step runner for the playtest bot
  MOVES, startMove, moveLog, punchPose, stats, SPIRIT_KINDS, overextend, daze, get atkTok() { return atkTok; }, HMAX, get shakeT() { return shakeT; }, set shakeT(v) { shakeT = v; },
  get SIM() { return SIM; }, set SIM(v) { SIM = v; }, update, resetFight() { spirits = makeSpirits(); orbs.length = 0; shots.length = 0; hearts = HMAX; orbCount = 0; atkTok = null; tokCd = 0;
    for (const k in stats) stats[k] = 0; slip.meter = 1; slip.on = false; hero.down = 0; hero.inv = 0; quietShown = false; story.dungeon1Done = false; },
  sim(sec, dt, bot) { const n = Math.round(sec / dt); for (let i = 0; i < n; i++) { if (bot) bot(); update(dt); } },
  openNow() { rune.state = 'open'; rune.sink = rune.slide = rune.bgK = 1; },
  // v0.8 hooks
  story, npcs: () => NPCS, cat: () => CAT, koi: () => KOI, talkTo, talkClose, get talking() { return talk.on; }, havenPrompt}; Object.defineProperties(window.__scape, Object.getOwnPropertyDescriptors(storyHooks())); Object.defineProperties(window.__scape, Object.getOwnPropertyDescriptors(wlHooks())); Object.defineProperties(window.__scape, Object.getOwnPropertyDescriptors(v16Hooks())); Object.defineProperties(window.__scape, Object.getOwnPropertyDescriptors(s13Hooks())); if (typeof h2Hooks === 'function') Object.defineProperties(window.__scape, Object.getOwnPropertyDescriptors(h2Hooks())); if (typeof ix13Hooks === 'function') Object.defineProperties(window.__scape, Object.getOwnPropertyDescriptors(ix13Hooks())); Object.defineProperties(window.__scape, Object.getOwnPropertyDescriptors(v14Hooks())); Object.defineProperties(window.__scape, Object.getOwnPropertyDescriptors(chores14Hooks())); Object.defineProperties(window.__scape, Object.getOwnPropertyDescriptors(v15Hooks())); requestAnimationFrame(t => { last = t; step(t); }); });
}
</script>
