<script>
{
const CYCLE_MINUTES = 15;          // one full day and night, in real minutes (try 60)
const START_HOUR = 16.5;
const TUTORIAL_ENTRIES = 2;        // full "Press Enter to go in" for the first entries, then just the Enter key
let LOOK = 'dry', PROMPT = 2;         // world look A/B/C (keys 1 2 3), prompt design 0/1/2 (key P)
const PROMPTS = ['tag', 'warm', 'cap'], PROMPT_NAMES = ['Parchment tag', 'Warm bubble', 'Chunky keycap'], LOOK_NAMES = {dry: 'Dry outlands', green: 'Green countryside'};
const A = __ASSETS__;
let W = 480, H = 270;          // view size: set by fit() so the boy is ~4x on a 1080p TV and the screen fills the window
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
    {x0: 30, x1: 66, y0: 91, y1: 101, to: 'barn', at: [160, 160], dir: 1, kind: 'press', badge: [47, 56]}]},
  house: {w: 320, h: 180, doors: [{x0: 148, x1: 172, y0: 139, y1: 180, to: 'out', at: [207, 118], dir: 0, kind: 'auto'}]},
  barn: {w: 320, h: 180, doors: [{x0: 140, x1: 180, y0: 164, y1: 180, to: 'out', at: [47, 97], dir: 0, kind: 'auto'}]},
};
let scene = 'out', fade = 0, pending = null, entries = 0;
const img = {out: {dry: {bg: {}, atlas: {}}, green: {bg: {}, atlas: {}}}, house: {}, barn: {}}, sheet = {};
const hero = {x: 190, y: 140, dir: 0, walk: 0, moving: false, punch: 0};
let pWas = false;
const DIRV = [[0, 1], [0, -1], [-1, 0], [1, 0], [-1, 1], [1, 1], [-1, -1], [1, -1]];
const cam = {x: 0, y: 0};
const keys = {};
let hour = START_HOUR, last = performance.now(), anim = 0, aWas = false;
const motes = Array.from({length: 34}, () => ({x: Math.random() * W, y: Math.random() * H, s: .5 + Math.random(), p: Math.random() * 6}));
const flies = Array.from({length: 22}, () => ({x: Math.random() * 480, y: 140 + Math.random() * 150, p: Math.random() * 6, v: Math.random() * 6}));
const bulbs = []; for (let x = 66; x < 170; x += 7) bulbs.push([x + 120, 49 + 32 + (x < 124 ? Math.floor(5 * Math.sin((x - 66) / (58 / Math.PI)) ** 2) : Math.floor(4 * Math.sin((x - 124) / (46 / Math.PI)) ** 2))]);
const FIRE = [218, 176], MILL = [432, 66];
function mixAt(h) { for (let i = 0; i < KEYS.length - 1; i++) { const [h0, a] = KEYS[i], [h1, b] = KEYS[i + 1]; if (h >= h0 && h <= h1) { const t = h1 === h0 ? 0 : (h - h0) / (h1 - h0); return [a, b, a === b ? 0 : t]; } } return ['night', 'night', 0]; }
function layer(imgs, a, b, t, fn) { g.globalAlpha = 1; fn(imgs[a]); if (t > 0) { g.globalAlpha = t; fn(imgs[b]); } g.globalAlpha = 1; }
function glow(x, y, r, col, a) { if (a <= 0) return; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, col.replace('A', a.toFixed(3))); gr.addColorStop(1, col.replace('A', '0')); g.globalCompositeOperation = 'lighter'; g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); g.globalCompositeOperation = 'source-over'; }
const DIRS = {'0,1': 0, '0,-1': 1, '-1,0': 2, '1,0': 3, '-1,1': 4, '1,1': 5, '-1,-1': 6, '1,-1': 7};
const S = () => SCENES[scene], D = () => scene === 'out' ? A.out[LOOK] : A[scene];
const free = (x, y) => { const s = S(); return x > 4 && x < s.w - 4 && y > 8 && y < s.h - 1 && ![[x - 4, y], [x + 4, y], [x - 4, y - 2], [x + 4, y - 2], [x, y]].some(([px, py]) => D().block.some(p => inPoly(px, py, p))); };
const doorAt = () => S().doors.find(d => hero.x >= d.x0 && hero.x <= d.x1 && hero.y >= d.y0 && hero.y <= d.y1);
function go(d) { if (pending) return; pending = d; }
function step(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now; anim += dt;
  hour = (hour + dt * (keys.t ? 40 : 1) * 24 / (CYCLE_MINUTES * 60)) % 24;
  // fade between scenes
  if (pending) { fade = Math.min(1, fade + dt * 3.5); if (fade >= 1) { const d = pending; if (d.to !== 'out') entries++; scene = d.to; hero.x = d.at[0]; hero.y = d.at[1]; hero.dir = d.dir; pending = null; snapCam(); } }
  else if (fade > 0) fade = Math.max(0, fade - dt * 3.5);
  let ix = (keys.right ? 1 : 0) - (keys.left ? 1 : 0), iy = (keys.down ? 1 : 0) - (keys.up ? 1 : 0);
  if (keys.punch && !pWas && !hero.punch && !pending) hero.punch = .0001;
  pWas = !!keys.punch;
  if (hero.punch) { hero.punch += dt / .3; if (hero.punch >= 1) hero.punch = 0; }
  if (pending || hero.punch) ix = iy = 0;
  hero.moving = !!(ix || iy);
  if (hero.moving) {
    hero.dir = DIRS[ix + ',' + iy];
    const k = (ix && iy) ? .7071 : 1, sp = (keys.run ? 72 : 44) * dt;
    const nx = hero.x + ix * k * sp, ny = hero.y + iy * k * sp;
    if (free(nx, ny)) { hero.x = nx; hero.y = ny; } else if (free(nx, hero.y)) hero.x = nx; else if (free(hero.x, ny)) hero.y = ny;
    hero.walk += dt * (keys.run ? 12 : 8);
  } else hero.walk = 0;
  const d = doorAt();
  if (d && d.kind === 'auto' && iy > 0) go(d);                 // open doorways and cave mouths: walk straight through
  if (d && d.kind === 'press' && keys.a && !aWas) go(d);        // doors: press Enter
  aWas = !!keys.a;
  const [tx, ty] = camT();
  cam.x += (tx - cam.x) * Math.min(1, dt * 4); cam.y += (ty - cam.y) * Math.min(1, dt * 4);
  draw(d); requestAnimationFrame(step);
}
function camT() { const s = S(); return [s.w <= W ? (s.w - W) / 2 : Math.max(0, Math.min(s.w - W, hero.x - W / 2)), s.h <= H ? (s.h - H) / 2 : Math.max(0, Math.min(s.h - H, hero.y - 14 - H / 2))]; }
function snapCam() { [cam.x, cam.y] = camT(); }
const hc = document.createElement('canvas'); hc.width = 16; hc.height = 28; const hg = hc.getContext('2d');
function drawHero(sheets, a, b, t, warm) {
  const hx = Math.round(hero.x), hy = Math.round(hero.y);
  const col = hero.moving ? 2 + (Math.floor(hero.walk) % 4) : hero.punch ? 0 : Math.floor(anim * 1.6) % 2;
  hg.clearRect(0, 0, 16, 28); hg.globalCompositeOperation = 'source-over';
  hg.globalAlpha = 1; hg.drawImage(sheets[a], col * 16, hero.dir * 28, 16, 28, 0, 0, 16, 28);
  if (t > 0) { hg.globalAlpha = t; hg.drawImage(sheets[b], col * 16, hero.dir * 28, 16, 28, 0, 0, 16, 28); hg.globalAlpha = 1; }
  // warm light from nearby fires and lamps, stronger on the side facing the light
  for (const [lx, ly, k] of warm) { if (k < .02) continue;
    const gr = hg.createLinearGradient(lx < hx ? 0 : 16, 0, lx < hx ? 16 : 0, 0);
    gr.addColorStop(0, `rgba(255,170,80,${Math.min(.6, k).toFixed(3)})`); gr.addColorStop(1, `rgba(255,140,60,${(Math.min(.6, k) * .3).toFixed(3)})`);
    hg.globalCompositeOperation = 'source-atop'; hg.fillStyle = gr; hg.fillRect(0, 0, 16, 28); }
  hg.globalCompositeOperation = 'source-over';
  if (!hero.punch) { g.drawImage(hc, hx - 8, hy - 27); return; }
  // punch: a quick lean and a fist thrown the way he faces, with a whoosh at full reach
  const [dx, dy] = DIRV[hero.dir], pt = hero.punch, ext = Math.round(Math.sin(Math.PI * Math.min(1, pt * 1.25)) * 8);
  const lean = pt < .2 ? -1 : pt < .7 ? 1 : 0;
  // fist position: sideways punches from the chest, up punches above the head, down punches low in front
  const fx = hx + dx * (4 + ext) + (dx === 0 ? 5 : 0);
  const fy = dy < 0 ? hy - 24 - Math.round(ext * .7) : dy > 0 ? hy - 9 + Math.round(ext * .6) : hy - 13;
  g.drawImage(hc, hx - 8 + dx * lean, hy - 27 + dy * lean);
  g.fillStyle = '#3a2418'; g.fillRect(fx - 3, fy - 3, 7, 7); g.fillStyle = '#e8b890'; g.fillRect(fx - 2, fy - 2, 5, 5);
  g.fillStyle = '#fff0dc'; g.fillRect(fx - 2, fy - 2, 2, 1); g.fillStyle = '#b8805a'; g.fillRect(fx - 2, fy + 2, 5, 1);
  if (pt > .28 && pt < .78) { const k = 1 - Math.abs(pt - .53) / .25; g.fillStyle = `rgba(255,248,226,${(.9 * k).toFixed(2)})`;
    // swoosh arc trailing the fist
    for (let i = -2; i <= 2; i++) { const ax = dx ? fx - dx * (4 + Math.abs(i)) : fx + i * 2, ay = dy ? fy - dy * (4 + Math.abs(i)) : fy + i * 2; g.fillRect(ax, ay, 2 - (Math.abs(i) > 1), 1 + (Math.abs(i) < 1)); }
    if (pt > .44 && pt < .64) { const ix = fx + (dx || 0) * 5, iy = fy + (dy || 0) * 5; g.fillRect(ix - 3, iy, 2, 1); g.fillRect(ix + 2, iy, 2, 1); g.fillRect(ix, iy - 3, 1, 2); g.fillRect(ix, iy + 2, 1, 2); } }
}
function occluders(list, atl, a, b, t) {
  const hx = hero.x, hy = hero.y; let hid = 0;
  for (const [ax, ay, w, h, ox, oy, foot] of list) {
    if (hx + 8 < ox || hx - 8 > ox + w || hy < oy || hy - 28 > oy + h) continue;
    if (hy < frontY(foot, hx)) { layer(atl, a, b, t, im => g.drawImage(im, ax, ay, w, h, ox, oy, w, h)); if (oy < hy - 20 && h > 30) hid++; }
  }
  if (hid) { g.globalAlpha = .38; g.drawImage(hc, Math.round(hx) - 8, Math.round(hy) - 27); g.globalAlpha = 1; }   // see him through tall canopies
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
function bubble(d, cx, cy) {
  if (!d) { if (bubState) { bub.style.display = 'none'; bubState = ''; } return; }
  const full = entries < TUTORIAL_ENTRIES, st = (full ? 'full' : 'solo') + PROMPT;
  if (st !== bubState) { bub.innerHTML = full ? '<span>Press</span><b>Enter</b><span>to go in</span>' : '<b>Enter</b>'; bub.className = PROMPTS[PROMPT] + (full ? '' : ' solo'); bub.style.display = 'flex'; bubState = st; }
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
function setLook(L) { if (!A.out[L]) return; LOOK = L; uiSync(); }
function setPrompt(i) { PROMPT = (i + 3) % 3; bubState = ''; uiSync(); }
function uiSync() {
  document.querySelectorAll('[data-look]').forEach(b => b.setAttribute('aria-pressed', b.dataset.look === LOOK));
  document.querySelectorAll('[data-prompt]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.prompt === PROMPT));
  const el = document.getElementById('lookname'); if (el) el.textContent = LOOK_NAMES[LOOK];
}
function draw(door) {
  const [a, b, t] = mixAt(hour);
  const n = NIGHTNESS[a] * (1 - t) + NIGHTNESS[b] * t;
  const cx = Math.round(cam.x), cy = Math.round(cam.y);
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  const fl = .82 + .18 * Math.sin(anim * 9.1) * Math.sin(anim * 5.3 + 1);
  if (scene === 'out') {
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
    drawHero(sheet, a, b, t, [[FIRE[0], FIRE[1], fk * f2 * .75 * Math.max(0, 1 - dist(FIRE[0], FIRE[1] - 4) / 46)], [210, 100, n * .5 * fl * Math.max(0, 1 - dist(210, 100) / 34)], [67, 72, n * .4 * Math.max(0, 1 - dist(67, 72) / 24)]]);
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
    } else { glow(160, 44, 30, 'rgba(255,190,90,A)', .35 * fl); }
    const near = scene === 'house' ? [[204, 72, .7 * fl * Math.max(0, 1 - Math.hypot(hero.x - 204, hero.y - 84) / 60)], [147, 56, .45 * Math.max(0, 1 - Math.hypot(hero.x - 147, hero.y - 90) / 55)], [248, 66, .3 * Math.max(0, 1 - Math.hypot(hero.x - 248, hero.y - 80) / 30)]] : [[160, 44, .4 * Math.max(0, 1 - Math.hypot(hero.x - 160, hero.y - 60) / 80)]];
    const hx = Math.round(hero.x), hy = Math.round(hero.y);
    g.fillStyle = 'rgba(30,14,10,.35)'; g.beginPath(); g.ellipse(hx, hy + 1, 7, 2, 0, 0, Math.PI * 2); g.fill();
    drawHero({in: sheet.in}, 'in', 'in', 0, near);
    occluders(A[scene].occl, oneA, 'in', 'in', 0);
    if (scene === 'house') beams(a, b, t, n);
  }
  bubble(scene === 'out' && door && door.kind === 'press' && !pending ? door : null, cx, cy);
  if (fade > 0) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = `rgba(5,6,12,${fade.toFixed(3)})`; g.fillRect(0, 0, W, H); }
  const hh = Math.floor(hour), mm = Math.floor((hour - hh) * 60);
  clockEl.textContent = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`; phaseEl.textContent = scene === 'out' ? PHASE(hour) : (scene === 'house' ? 'inside, home' : 'inside, the barn');
}
const clockEl = document.getElementById('clock'), phaseEl = document.getElementById('phase');
function fit() {
  const vw = window.innerWidth, vh = window.innerHeight;
  const k = Math.max(1, Math.round(vh / 270));                 // ~4x at 1080p, like the TV reference
  W = Math.min(A.out[LOOK] ? 480 : 480, Math.ceil(vw / k)); H = Math.min(300, Math.ceil(vh / k));
  cv.width = W; cv.height = H; g.imageSmoothingEnabled = false;
  cv.style.width = W * k + 'px'; cv.style.height = H * k + 'px';
  if (typeof snapCam === 'function' && img.out[LOOK].bg.day) snapCam();
}
addEventListener('resize', fit); fit();
const MAP = {ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', KeyT: 't', Space: 'punch', KeyK: 'punch', ShiftLeft: 'run', ShiftRight: 'run', Enter: 'a', NumpadEnter: 'a'};
addEventListener('keydown', e => { const k = MAP[e.code]; if (k) { keys[k] = true; e.preventDefault(); }
  if (e.code === 'Digit1') setLook('dry'); if (e.code === 'Digit2') setLook('green'); if (e.code === 'KeyP' && !e.repeat) setPrompt(PROMPT + 1);
  if (e.code === 'KeyF' && !e.repeat) { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); }
  if (e.code === 'KeyH' && !e.repeat) document.body.classList.toggle('help'); });
document.querySelectorAll('[data-look]').forEach(b => b.addEventListener('click', () => { setLook(b.dataset.look); b.blur(); }));
document.querySelectorAll('[data-prompt]').forEach(b => b.addEventListener('click', () => { setPrompt(+b.dataset.prompt); b.blur(); }));
uiSync();
addEventListener('keyup', e => { const k = MAP[e.code]; if (k) keys[k] = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
document.querySelectorAll('#pad button, #abtn, #pbtn').forEach(b => { const k = b.dataset.k;
  b.addEventListener('pointerdown', e => { keys[k] = true; b.setPointerCapture(e.pointerId); });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => b.addEventListener(ev, () => keys[k] = false)); });
const jobs = [];
for (const s of STATES) { jobs.push(load(A.hero[s]).then(i => sheet[s] = i)); for (const L of ['dry', 'green']) jobs.push(load(A.out[L].bg[s]).then(i => img.out[L].bg[s] = i), load(A.out[L].atlas[s]).then(i => img.out[L].atlas[s] = i)); }
jobs.push(load(A.hero.in).then(i => sheet.in = i));
for (const r of ['house', 'barn']) jobs.push(load(A[r].bg).then(i => img[r].bg = i), load(A[r].atlas).then(i => img[r].atlas = i));
Promise.all(jobs).then(() => { snapCam(); window.__scape = {hero, get cam() { return cam; }, get W() { return W; }, get free() { return free; }, get scene() { return scene; }, setLook, setPrompt, set hour(h) { hour = h; }, set entries(v) { entries = v; }}; requestAnimationFrame(t => { last = t; step(t); }); });
}
</script>
