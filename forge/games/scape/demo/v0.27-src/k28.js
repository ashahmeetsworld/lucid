// =====================================================================================================================
// v0.27.2 (k28.js, after k27). His notes 8 Dec: the crate, the dog across water, the water sound, pack bars after the dam.
// =====================================================================================================================

// ---- 1. the crate: every Space press near the lid is a thump, whatever the tap speed and whatever side you stand.
// (Before: fast taps were swallowed by the combo buffer, and a hen or the lunge could eat a hit.) Three thumps, each within
// 1.4 s of the last, knock it open. The fist itself no longer hits the lid, so nothing counts twice.
const CRATE28 = {q: [], n: 0};
function crate28Near() {
  return scene === 'out' && story.day === 1 && !crate.broken && !(crate.cave > 0) && crate.hp > 0 && !hero.dodge && !cut && !convo && !(talk && talk.on)
    && Math.hypot(hero.x - crate.x, (hero.y - crate.y) * 1.2) < 28; }
function crate28Thump() {
  if (!(scene === 'out' && !crate.broken && !(crate.cave > 0) && crate.hp > 0)) return;
  crate.hp -= 1; crate.shake = .22; shakeT = .08; CRATE28.n++;
  for (let i = 0; i < 5; i++) puff(crate.x + (Math.random() - .5) * 10, crate.y - 6 - Math.random() * 6, (Math.random() - .5) * 60, -Math.random() * 30, 'rgba(200,140,80,A)', 0, 0, .5, 1);
  if (crate.hp <= 0) { crate.cave = .45; shakeT = .2; } }
addEventListener('keydown', e => { if ((e.code === 'Space' || e.code === 'KeyK') && !e.repeat && crate28Near()) CRATE28.q.push(.09); }, true);   // lands as the fist goes out
{ const pp1 = punchPose; punchPose = function () { const P = pp1();
    if (P && P.live && !hero.hitDone && scene === 'out' && story.day === 1 && !crate.broken && crate.hp > 0 && Math.hypot(hero.x - crate.x, (hero.y - crate.y) * 1.2) < 30) hero.hitDone = true;   // the key press did the thump
    return P; }; }
{ const cs1 = choresStep; choresStep = function (dt, rdt) {
    for (let i = CRATE28.q.length - 1; i >= 0; i--) { CRATE28.q[i] -= (rdt || dt); if (CRATE28.q[i] <= 0) { CRATE28.q.splice(i, 1); crate28Thump(); } }
    return cs1(dt, rdt); }; }

// ---- 2. the dog and party never stay stuck across water or a wall: when the straight line to their spot is blocked they follow
// the boy's own footsteps (the trail), and if that still gets them nowhere for 2 s they hop to a free spot on the trail.
const FOL28 = new Map();
function fol28Who(o) { if (scene !== 'wild' && scene !== 'out') return false; if (typeof f14fight === 'function' && f14fight()) return false;
  if (o === dogC) return dogC.on && !dogC.dead && (dogC.st === 'heel' || dogC.st === 'lead' || dogC.st === 'ahead') && !(dogC.wait > 0);
  return party.includes(o) && o.mode14 === 'go' && !(o.wait > 0) && !o.down22; }
function fol28Via(o, tx, ty) {
  for (let i = trail14.length - 1; i >= 0; i--) { const [x, y, s] = trail14[i]; if (s !== scene) break;
    if (Math.hypot(x - o.x, y - o.y) > 5 && f14clear(o.x, o.y, x, y)) return [x, y, i]; }
  return null; }
function fol28Hop(o) {
  const hd = q => Math.hypot(q[0] - hero.x, q[1] - hero.y);
  let best = null;
  for (let i = trail14.length - 1; i >= 0; i--) { const q = trail14[i]; if (q[2] !== scene) break; const d = hd(q);
    if (d > 26 && d < 90 && f14free(q[0], q[1]) && f14clear(q[0], q[1], hero.x, hero.y) && (!best || !f14OnScreen(q[0], q[1]))) { best = q; if (!f14OnScreen(q[0], q[1])) break; } }
  if (!best) for (let r = 26; r <= 70 && !best; r += 11) for (let a = 0; a < 6.28; a += .5) { const x = hero.x + Math.cos(a) * r, y = hero.y + Math.sin(a) * r * .7;   // no good footprint: any free spot near him
    if (f14free(x, y) && f14clear(x, y, hero.x, hero.y)) { best = [x, y]; break; } }
  if (!best) return false;
  if (f14OnScreen(o.x, o.y)) for (let i = 0; i < 6; i++) puff(o.x, o.y - 4, (Math.random() - .5) * 40, -Math.random() * 20, 'rgba(220,200,160,A)', 0, 0, .5, 1);
  o.x = best[0]; o.y = best[1]; o.vx = o.vy = 0;
  for (let i = 0; i < 6; i++) puff(o.x, o.y - 4, (Math.random() - .5) * 40, -Math.random() * 20, 'rgba(220,200,160,A)', 0, 0, .5, 1);
  return true; }
{ const fm0 = f14Move; f14Move = function (o, tx, ty, dt, vmax, stopR) {
    if (fol28Who(o) && !f14free(o.x, o.y)) { const s = (o.in28 || 0) + dt; o.in28 = s; if (s > .5) { o.in28 = 0; fol28Hop(o); } } else o.in28 = 0;   // inside something solid, in any state: out
    if (o === dogC && dogC.on && !dogC.dead && !(dogC.wait > 0) && (scene === 'wild' || scene === 'out') && !(typeof f14fight === 'function' && f14fight()) && /^(rest|sit|sniff|sniffGo)$/.test(dogC.st)) {   // settled down but cut off from the boy
      const r = o.r28 || (o.r28 = {t: 0, cut: false, s: 0}); r.t -= dt; if (r.t <= 0) { r.t = .3; r.cut = !f14clear(o.x, o.y, hero.x, hero.y); }
      if (r.cut && Math.hypot(hero.x - o.x, hero.y - o.y) > 70) { r.s += dt; if (r.s > 2.5) { r.s = 0; if (fol28Hop(o)) { dogC.st = 'heel'; dogC.mode14 = 'go'; } } } else r.s = 0; }
    if (!(vmax > 0) || !fol28Who(o) || (o === dogC && dogC.st !== 'heel') || Math.hypot(tx - o.x, ty - o.y) < 12) { FOL28.delete(o); return fm0(o, tx, ty, dt, vmax, stopR); }
    let m = FOL28.get(o); if (!m) { m = {t: 0, via: null, best: 1e9, stuck: 0}; FOL28.set(o, m); }
    m.t -= dt;
    const leads = false;   // leading the way: keep his own target, only rescue him if water cuts him off from the boy
    if (m.t <= 0) { m.t = .25; m.via = leads || f14clear(o.x, o.y, tx, ty) ? null : fol28Via(o, tx, ty); m.cut = !f14clear(o.x, o.y, hero.x, hero.y); }
    const hd = Math.hypot(hero.x - o.x, hero.y - o.y);
    const td = Math.hypot(tx - o.x, ty - o.y);
    if (m.cut && hd > 60 && (!leads || td > 20)) m.stuck += dt; else m.stuck = 0;     // cut off from the boy (water, a wall) for 2 s: hop over
    if (m.stuck > 2 && hd > 60) { m.stuck = 0; m.best = 1e9; if (fol28Hop(o)) return 0; }
    if (m.via) { const r = fm0(o, m.via[0], m.via[1], dt, vmax, 2); if (Math.hypot(m.via[0] - o.x, m.via[1] - o.y) < 6) m.t = 0; return r + Math.hypot(tx - m.via[0], ty - m.via[1]); }
    return fm0(o, tx, ty, dt, vmax, stopR); }; }

// ---- 3. water you can hear: the sound sits on the new land's water, louder as you near it, panned to where it is.
const WATER28 = {t: 0, d: 1e9, pan: 0};
function water28() {
  const n = performance.now(); if (n - WATER28.t < 250) return [WATER28.d, WATER28.pan]; WATER28.t = n;
  let bd = 1e9, bx = 0;
  if (scene === 'wild' && typeof bits21 === 'function') {
    const R = 140;
    for (let dy = -R; dy <= R; dy += 8) for (let dx = -R; dx <= R; dx += 8) { const d = Math.hypot(dx, dy); if (d >= bd) continue;
      const x = (hero.x + dx) | 0, y = (hero.y + dy) | 0; if (x < 0 || y < 0 || x >= WL.w || y >= WL.h) continue;
      if (bits21(x, y) & 1) { bd = d; bx = dx; } } }
  WATER28.d = bd; WATER28.pan = bd < 1e9 ? Math.max(-.8, Math.min(.8, bx / 120)) : 0; return [WATER28.d, WATER28.pan]; }

// ---- 4. (removed 12 Dec, his call: night packs stay exactly as before the 3-bar change)
window.__k28 = {ev: s => eval(s)};

// ---- 5. the way to the stones (his note 8 Dec: "a little too easy to find"): the overgrown track gives out in the trees.
// Near the junction it's a faint, broken track; the last stretch into the stones is gone under the forest floor. The dog
// knows: near the stones, before the rune is broken, he stops, looks that way and gives a low woof.
const STONES28 = [2664, 2690];
const KEEP28 = new WeakMap();
function keep28(s) { let k = KEEP28.get(s); if (k !== undefined) return k;
  k = true; if (s.k === 'overgrown' && Math.hypot(s.bx - STONES28[0], s.by - STONES28[1]) < 480) { const d = Math.hypot(s.ax - STONES28[0], s.ay - STONES28[1]);
    if (d < 330) k = false; else { s.hw = 2.5; k = ((s.ax / 7) | 0) % 5 < 2; } }   // broken into patches, then nothing
  KEEP28.set(s, k); return k; }
{ const sn0 = segsNear; segsNear = function (...a) { return sn0(...a).filter(keep28); }; }
{ let t28 = 4; const sa1 = storyAfter; storyAfter = function (wdt) { const r = sa1(wdt);
    try { if (scene === 'wild' && dogC.on && !dogC.dead && !story.dungeon1Done && !cut && !convo && (dogC.st === 'heel' || dogC.st === 'rest' || dogC.st === 'sit')) {
        const d = Math.hypot(hero.x - 2664, hero.y - 2472);
        if (d < 420 && d > 120) { t28 -= Math.min(.1, wdt || .016); if (t28 <= 0) { t28 = 6 + Math.random() * 3; dogC.bark = .6; dogC.face = 2664 > dogC.x ? 1 : -1; dogC.lookF = dogC.face; dogC.t = 0; } }
        else t28 = Math.min(t28, 2.5); } } catch (e) {}
    return r; }; }
// the stones' own picture had a dirt spur out of the south gate, down through the trees: grass it over below the gate
function stones28Paint() {
  const C = img.circle; if (!C || !C.bg || !C.bg.day || C.paint28) return; C.paint28 = true;
  const w = C.bg.day.width, h = C.bg.day.height, x0 = 248, x1 = 312, y0 = 302;
  const tan = (d, i) => d[i] - d[i + 1] > 8 && d[i] - d[i + 2] > 30;
  const mk = src => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g2 = c.getContext('2d'); g2.drawImage(src, 0, 0); return [c, g2]; };
  const [dc, dg] = mk(C.bg.day), D = dg.getImageData(0, 0, w, h).data, mask = new Uint8Array(w * h);
  for (let y = y0; y < h; y++) for (let x = x0; x < x1; x++) if (tan(D, (y * w + x) * 4)) mask[y * w + x] = 1;
  { const m2 = mask.slice(); for (let y = y0; y < h; y++) for (let x = x0; x < x1; x++) if (mask[y * w + x]) for (let e = -3; e <= 3; e++) m2[y * w + x + e] = 1; mask.set(m2); }   // and its shaded edges
  const fix = src => { if (!src) return src; const [c, g2] = mk(src), I = g2.getImageData(0, 0, w, h), d = I.data;
    for (let y = y0; y < h; y++) for (let x = x0; x < x1; x++) { if (!mask[y * w + x]) continue;
      let sx = -1; for (let r = 1; r < 24 && sx < 0; r++) { const s = ((x + y) & 1) ? 1 : -1; if (!mask[y * w + x + s * r]) sx = x + s * r; else if (!mask[y * w + x - s * r]) sx = x - s * r; }
      if (sx < 0) continue; const j = (y * w + x) * 4, k = (y * w + sx) * 4; d[j] = d[k]; d[j + 1] = d[k + 1]; d[j + 2] = d[k + 2]; }
    g2.putImageData(I, 0, 0); return c; };
  for (const m of Object.keys(C.bg)) C.bg[m] = fix(C.bg[m]);
  if (C.bgOpen) for (const m of Object.keys(C.bgOpen)) C.bgOpen[m] = fix(C.bgOpen[m]); }
{ const sa2 = storyAfter; storyAfter = function (wdt) { try { stones28Paint(); } catch (e) { console.error(e); } return sa2(wdt); }; }

// ---- 6. more of the world gives to a punch (his note 8 Dec: "more stuff needs to be punchable and breakable").
// Mushrooms, ferns and reeds go like tall grass; hay bales and buckets break like crates; and the old-world stops (wrecks,
// camps, the bus, the mall, the overpass, sheds, the lighthouse) get a few pots, crates, barrels and sacks to rummage.
// They're added at the end of the place list, so saved breaks keep pointing at the same things.
WL_PLACES.push(
  ['crate_or', 286, 3938], ['pots', 349, 4014], ['barrel', 320, 4011],          // the school bus and its tins
  ['sack', 893, 3672], ['crate_or', 870, 3586], ['pots', 838, 3398],            // the wrecks by the road home
  ['barrelfl', 1104, 3010], ['crate_or', 1026, 3003],                            // the car at the top of the haven stair
  ['pots', 800, 3482], ['bucket', 772, 3472],                                    // the lean-to
  ['crate_or', 1032, 3962], ['barrel', 266, 3512],                               // the tyre stack, the chain gate
  ['crate_or', 866, 1574], ['barrelfl', 836, 1664], ['pots', 914, 1680], ['sack', 786, 1694],   // the swallowed mall's car park
  ['pots', 4730, 2118], ['barrel', 4708, 2133],                                  // the lighthouse
  ['crate_or', 4154, 2670], ['barrelfl', 4104, 2675],                            // under the overpass
  ['sack', 1481, 2192], ['pots', 1431, 2197],                                    // the shed by the haven road
  ['crate_or', 376, 1234], ['pots', 326, 1239],                                  // the cabin in the woods
  ['bale', 1248, 3356], ['bale', 1929, 3054], ['bucket', 4296, 1506]);           // farm bits
const BRK28 = /^(bale|bucket15|mush_|fern15_|reeds_)/;
{ const bo0 = brkOk; brkOk = function (o) { if (bo0(o)) return true; return BRK28.test(o.s) && !(typeof PK22_BOX !== 'undefined' && /^(bale|bucket15)/.test(o.s) && PK22_BOX.slice(0, 2).some(([x0, y0, x1, y1]) => o.x > x0 && o.x < x1 && o.y > y0 && o.y < y1)); }; }
{ const bh0 = brkHit; brkHit = function (o) {
    if (/^(mush_|fern15_|reeds_)/.test(o.s)) { o.tag = 'grass'; const r = bh0(o); if (/^mush_/.test(o.s) && Math.random() < .5) puff(o.x, o.y - 4, 0, -14, 'rgba(230,220,200,A)', 0, 0, .8, 2); return r; }   // a squashed mushroom lets out a little puff of spores
    const r = bh0(o);
    if (/^bale/.test(o.s)) { for (let i = 0; i < 14; i++) puff(o.x + (Math.random() - .5) * 14, o.y - 8, (Math.random() - .5) * 80, -10 - Math.random() * 40, 'rgba(232,200,110,A)', 0, 40, .9, 2); }
    return r; }; }

// ---- 8. day 3 (his call 12 Dec, "Both"): a quiet wrong day at home, then Grandma sends you for the sheep at dusk ------------------
// morning: no errand, just keep him company; small signs come (nothing attacks); then the afternoon goes long and she sends you down
const D3_28 = {t: 0, k: 0, skipT: 0};
const GRAN_D3AM = [['gran', 'No errands today. You\'ve done enough running about.']];   // his original day 3 line (12 Dec: my invented extras removed)
GRAN_D3.splice(0, GRAN_D3.length, ['gran', 'Love. The sheep haven\'t come up from the dam paddock.'], ['gran', 'They always come up by four. Always.'],
  ['gran', 'Bring them in before dark? Take him with you. Roast\'s on at six.']);
const D3SIGNS28 = [];   // 12 Dec: the invented daytime signs are out; day 3 waits for him to shape it
{ const gt0 = granTalk13; granTalk13 = function () { const S = story;
    if (S.day === 3 && !S.dogGone && !S.d3talk) { aWas = true; aTap = false;
      if (!S.d3am) return say2(GRAN_D3AM, () => { S.d3am = true; D3_28.t = 0; questSync(); saveGame('d3am'); });
      if (hour < 16.5) return talkOpen(['Roast at six.'][0], 'gran');
      return say2(GRAN_D3, () => beat('d3talk')); }
    return gt0(); }; }
function d3Step28(dt) { const S = story;
  if (!(S.day === 3 && S.d3am && !S.d3talk && !S.dogGone) || cut || convo || TITLE || hour >= 16.5) return;
  if (scene !== 'out' && scene !== 'wild') return;
  D3_28.t += dt;
  if (D3_28.k < D3SIGNS28.length) { if (D3_28.t > (D3_28.k ? 20 : 6)) { D3_28.t = 0; const k = D3_28.k++; say(D3SIGNS28[k], 3.6); if (k === 2) v17Audio('growl'); } return; }
  if (D3_28.t > 25) d3Skip28(); }
function d3Skip28() {   // the afternoon goes by (no waiting about): a card, then late light
  D3_28.t = -999;
  runCut([{at: 0, fn: () => { talkClose(); document.body.classList.add('carding'); }}, {at: 0, dur: 1.0, during: k => { cardDim = k; }},
    {at: 1.2, fn: () => { cardText = 'The day passes.'; }},
    {at: 4.6, fn: () => { cardText = ''; hour = Math.max(hour, 16.8); }},
    {at: 4.8, dur: 1.2, during: k => { cardDim = 1 - k; if (k > .5) document.body.classList.remove('carding'); }},
    {at: 6.2, fn: () => { cardDim = 0; document.body.classList.remove('carding'); questSync(); saveGame('d3pm'); }}]); }
{ const q0 = questText; questText = function () { const S = story;
    if (S.day === 3 && !S.dogGone && !S.d3talk) { if (!S.d3am) return q0(); return hour >= 16.5 ? 'Grandma\'s on the porch.' : 'No errands today.'; }
    return q0(); }; }
// at the dam with the errand: the sheep are bunched at the far fence; the light goes while you're there (about 20 s), then the bank
{ const ss1 = signStep; signStep = function (dt) { const S = story;
    if (S.day === 3 && S.d3talk && !S.ambush && dogC.on && scene === 'wild' && !cut && !convo && !DAM27.ready && Math.hypot(hero.x - DAM.x, hero.y - DAM.y) < 420) {
      DAM27.ready = true; DAM27.said = true; DAM27.rate = Math.max(.05, (18.3 - hour) / 20);
    }
    if (DAM27.ready && DAM27.rate && hour < 18.3 && S.day === 3 && S.d3talk && !S.ambush && dogC.on && scene === 'wild' && !cut && !convo) hour += dt * (DAM27.rate - .28);   // k27 then adds .28/s: net = the 20 s pace
    return ss1(dt); }; }

// ---- 9. night things only where they can reach you; the Ranger only speaks / is heard when he's on screen (his 12 Dec glitch) ----------
function walk28(x0, y0, x1, y1) { const d = Math.hypot(x1 - x0, y1 - y0), n = Math.ceil(d / 5);
  for (let i = 1; i < n; i++) { const x = x0 + (x1 - x0) * i / n, y = y0 + (y1 - y0) * i / n; if (Math.hypot(x - x0, y - y0) < 6 || Math.hypot(x - x1, y - y1) < 6) continue; if (wlBlock(x | 0, y | 0)) return false; }
  return true; }
function rng28OnScreen() { const R = party.find(q => q.id === 'ranger'); return !!R && Math.abs(R.x - hero.x) < 220 && Math.abs(R.y - hero.y) < 125; }
{ const ns0 = nightStep; nightStep = function (dt) {
    const P = NIGHT17.pack, spawnFrame = nightActive() && !cut && !convo && !P.some(m => m.st !== 'still') && NIGHT17.cd - dt <= 0 && !lightAt(hero.x, hero.y);
    const s1 = NIGHT17.said, s2 = NIGHT17.said2, off = !rng28OnScreen(); if (off) { NIGHT17.said = true; NIGHT17.said2 = true; }
    const la0 = lightAt; if (spawnFrame) lightAt = (x, y) => la0(x, y) || !walk28(hero.x, hero.y, x, y);
    try { ns0(dt);   // a spawn that landed nowhere reachable tries other directions at once (not a 40-70 s wait)
      if (spawnFrame) for (let k = 0; k < 8 && !NIGHT17.pack.some(m => m.st !== 'still'); k++) { NIGHT17.cd = 0; ns0(0); }
    } finally { lightAt = la0; if (off) { NIGHT17.said = s1; NIGHT17.said2 = s2; } } }; }
{ const pa0 = pk22Alert; pk22Alert = function (p) {   // a pack across water or a cliff edge can't see you
    if (!p.list.some(s => s.state !== 'calm' && walk28(hero.x, hero.y, s.x, s.y))) return; return pa0(p); }; }
{ const ve0 = v17Every; v17Every = function (dt) { d3Step28(dt); return ve0(dt); }; }
if (window.__k28) Object.assign(window.__k28, {D3_28, d3Skip28, walk28, rng28OnScreen});

// ---- 10. the rooster's moment owns the keycap: nothing else (the crate's Space) may draw over the Shift prompt (his 12 Dec catch)
{ const kp0 = kcPlace; kcPlace = function () { if (typeof QTE27 !== 'undefined' && QTE27.on) kcWant = {key: 'Shift', x: hero.x, y: hero.y - 34}; return kp0(); }; }

// ---- 11. the jump menu follows the booklet (his ask 12 Dec): milestone > episode > beat, headers aren't selectable ---------------
const JG28 = [
  [1, 'The ranch step', [[1, 'Three days at the ranch', [0, 1, 2]], [2, 'The spirit wood', [3]], [3, 'When things get crazy', [4, 5, 6]]]],
  [2, 'Haven 1', [[4, 'No papers', [7, 8]], [5, 'The fire under the wall', [9]]]],
  [3, 'The road and Pond Country', [[7, 'The swallowed mall', [10]], [8, 'The humming mound', [11]], [9, 'The scratched name', [12]]]],
  [4, 'The road east', [[10, 'The open gate', [13]]]],
  [5, 'Kindlewick', [[13, 'Lanterns', [14]]]],
  [6, 'Beyond Kindlewick', [[15, 'The grey orchard', [15]], [16, 'The old one on the fells', [16]]]]];
{ const st = document.createElement('style'); st.textContent = '#jump27 .mh28{margin:14px 0 2px;font:600 13px/1.2 "Pixelify Sans",sans-serif;color:#ffd36b;letter-spacing:.04em;text-transform:uppercase}' +
    '#jump27 .eh28{margin:6px 0 1px 10px;font:600 14px/1.2 "Pixelify Sans",sans-serif;color:#cdbfa8}#jump27 button.b28{margin-left:20px;width:calc(100% - 20px);font-size:14px}';
  document.head.appendChild(st); }
jump27Open = function () {
  let el = jump27.el; if (!el) { el = jump27.el = document.createElement('div'); el.id = 'jump27'; document.body.appendChild(el); }
  const mine = (() => { try { return !!localStorage.getItem(MINE27) && !!localStorage.getItem(ACT27); } catch (e) { return false; } })();
  el.innerHTML = '<div class="box"><h3>Jump to a story beat</h3><p>For testing. Your own save is kept aside and comes back with "Back to my own save".</p></div>';
  const box = el.firstChild, btns = [];
  const head = (cls, txt) => { const d = document.createElement('div'); d.className = cls; d.textContent = txt; box.appendChild(d); };
  const add = (m, txt, cls) => { const b = document.createElement('button'); b.dataset.m = m; b.textContent = txt; if (cls) b.className = cls; box.appendChild(b); btns.push(b);
    b.addEventListener('click', () => { menuI = btns.indexOf(b); menuGo(m); }); b.addEventListener('mouseenter', () => { menuI = btns.indexOf(b); menuSync(); }); };
  if (mine) add('jmine', 'Back to my own save', 'mine');
  for (const [mn, mt, eps] of JG28) { head('mh28', 'Milestone ' + mn + ' · ' + mt);
    for (const [en, et, js] of eps) { head('eh28', 'Episode ' + en + ' · ' + et); for (const k of js) if (JUMP27[k]) add('j' + k, JUMP27[k][1], 'b28'); } }
  add('jback', 'Back');
  jump27.saved = MENU.splice(0, MENU.length, ...btns); jump27.i0 = menuI; menuI = 0; el.classList.add('on'); menuSync();
};
