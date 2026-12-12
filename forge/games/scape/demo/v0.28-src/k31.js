// =====================================================================================================================
// v0.28 (k31.js, after k30). Day 3, his calls 12 Dec: a day well spent with the dog. Playful exploring, each thing leading to the
// next; errands mixed with fun; Grandma gets a bit more of herself before she's gone, with no hints; she suggests the swim after a
// long week; from then the light holds at the edge of dusk until you're at the dam (no waiting it out till morning).
// Chain: her morning talk (no errands... but there IS her bucket) -> he waits at the low gate -> he leads west past the lean-to ->
// the empty farm's shed: her bucket, and he rolls in something awful -> home: her bucket, the state of him, a sit on the porch ->
// "take him down for a swim" -> the dam.
// =====================================================================================================================
const D3C = {gateBk: 0, rollT: -1};
const D3_GATE = [24, 272];                                       // the low gate, inside the ranch yard (the W exit)
const LEAD_D3 = polyOf([[904, 3728], [760, 3712], [640, 3684], [540, 3668], [452, 3654], [360, 3640], [352, 3632]]);
const LEAD_D3_STOPS = [[868, 3696, 'fork'], [640, 3684, 'fork'], [352, 3632, 'end']].map(([x, y, k]) => ({x, y, k, s: polyProj(LEAD_D3, x, y).s}));
const D3_SHED = [336, 3626];
const d3s31 = () => story.day === 3 && story.d3am && !story.d3talk && !story.dogGone ? (story.d3s31 || 0) : -1;

// her morning: his original line stays first; then a little more of her (no warnings, no plans, nothing that points anywhere)
GRAN_D3AM.splice(0, GRAN_D3AM.length,
  ['gran', 'No errands today. You\'ve done enough running about.'],
  ['gran', 'Take him out, will you, love? He\'s been at me since sun-up, looking at me like I owe him money.'],
  ['boy', 'Where to?'],
  ['gran', 'Wherever he says. He\'s the one with the plans.'],
  ['gran', 'Oh, and if you pass the empty place out west, my good bucket\'s in their shed. Their girl borrowed it.'],
  ['gran', 'Nineteen years ago. I\'ve been meaning to ask.']);

{ const gt0 = granTalk13; granTalk13 = function () { const S = story, k = d3s31();
    if (k >= 1 && k < 2 && S.d3am) { aWas = true; aTap = false; return say2([['gran', ['Go on. He\'s wearing a groove in that gate.', 'He\'ll show you. Follow your nose. Well, his.', 'He\'ll show you. He always does.'][(D3C.nag = ((D3C.nag || 0) + 1)) % 3]]]); }
    if (k === 2) { aWas = true; aTap = false; return d3Home31(); }
    if (k === 3) { aWas = true; aTap = false; return talkOpen('In a minute, love.', 'gran'); }
    return gt0(); }; }

// 1 -> the low gate: he goes and sits there, tail going, and woofs when you look away
{ const dl0 = dogLead; dogLead = function (dt, hd) { const k = d3s31();
    if (k === 1 && !stick.on && dogC.on) {
      if (scene === 'wild' && !D3C.magpie && lead.scene === 'd3' && lead.stop === 0 && lead.st === 'wait' && (D3C.wreckT || 0) < 10) {   // at the wreck he won't come on till you've looked (or a while has passed)
        const [wx, wy] = [868, 3696]; D3C.wreckT = (D3C.wreckT || 0) + (Math.hypot(hero.x - wx, hero.y - wy) < 70 ? dt : 0); lead.bk += dt;
        dogC.tx = wx + 6; dogC.ty = wy + 6; dogC.face = 889 > dogC.x ? 1 : -1; if (lead.bk > 2.6) woof(); dogC.st = 'lead'; return true; }
      if (scene === 'wild' && typeof v19Lead === 'function') { const h = story.haven1; story.haven1 = false;
        try { return v19Lead(dt, hd, LEAD_D3, LEAD_D3_STOPS, 'd3'); } finally { story.haven1 = h; } } }
    if (D3C.joke > 0 && !cut && !convo && (D3C.joke -= dt) <= 0) say('Behind you, a happy grunt. He\'s found something dead to roll in. He is delighted.', 4);
    if (k === 2 && D3C.rollT >= 0 && scene === 'wild') {   // he rolls in it: belly up in the dust by the farmhouse, legs going
      D3C.rollT += dt; dogMove(D3_SHED[0] - 60, D3_SHED[1] + 10, 90, dt); dogC.face = Math.sin(D3C.rollT * 9) > 0 ? 1 : -1;
      if (Math.random() < dt * 8) puff(dogC.x + (Math.random() - .5) * 12, dogC.y - 3, (Math.random() - .5) * 30, -Math.random() * 18, 'rgba(150,120,80,A)', 0, 0, .6, 1);
      if (D3C.rollT > 2.6) D3C.rollT = -1; dogC.st = 'lead'; return true; }
    return dl0(dt, hd); }; }

// in the yard he goes and sits at the low gate (the plain dog step would snap him back to your side: he's further than it allows)
{ const ds0 = dogStep; dogStep = function (dt) {
    if (d3s31() === 1 && scene === 'out' && dogC.on && !dogC.dead && !stick.on && !pending && !cut && !convo && Math.hypot(hero.x - D3_GATE[0], hero.y - D3_GATE[1]) > 60) {
      dogC.t += dt; dogC.bark = Math.max(0, dogC.bark - dt); D3C.gateBk += dt; dogC.st = 'lead';
      const m = dogMove(D3_GATE[0] + 6, D3_GATE[1], 80, dt);
      if (m < 3) { dogC.moving = false; dogC.face = hero.x > dogC.x ? 1 : -1; if (D3C.gateBk > 4) { D3C.gateBk = 0; woof(); } }
      return; }
    return ds0(dt); }; }
// she's sent you out with him: the gates are open (the old rule held you in all day 3 until her dusk talk)
{ const og0 = outGate13; outGate13 = function (side) { if (d3s31() >= 1) return null; return og0(side); }; }
// the empty farm's shed: her bucket (MINE scratched in the bottom), and the dog finds something dead to roll in
INTERACT.wild.push({x: D3_SHED[0], y: D3_SHED[1], r: 22, label: 'to look in the shed', badge: [D3_SHED[0], D3_SHED[1] - 34], when: () => d3s31() === 1,
  act() { say2([['boy', 'Dust, a bike with no wheels, a calendar from a year nobody wrote on.'], ['boy', 'And a good tin bucket, hung up neat. Scratched in the bottom: MINE.']],
    () => { story.d3s31 = 2; D3C.rollT = 0; questSync(); saveGame('d3bucket');
      D3C.joke = .5; }); }});

// on the way: he stops at the first wreck and won't come on. On day 3 there's a magpie nesting in its steering wheel.
{ const L = INTERACT.wild.find(o => o.label === 'to look' && o.x === 889 && o.y === 3653);
  if (L) { const a0 = L.act; L.act = function (n) { if (d3s31() === 1 && !D3C.magpie) { D3C.magpie = true;
      return say2([['boy', 'A magpie has built in the ute\'s steering wheel. She\'s lined the nest with bus tickets, all from the same day.'], ['boy', 'He and the magpie look at each other for a long time. Neither of them blinks first.']]); }
    return a0.call(this, n); }; } }

// 2 -> home: her bucket, the state of him, a sit on the porch; then the swim
function d3Home31() { story.d3s31 = 3;
  say2([['gran', 'My bucket! Nineteen years. I\'d given up on her.'], ['gran', 'And what\'s HE been in? Oh, the stink of him. Don\'t you come near my steps.'],
    ['gran', 'Your grandfather\'s dog did that every shearing. Then the pair of them would go down the dam and come back pleased as punch.'],
    ['gran', 'Sit with me a minute first. You\'re pink. Sun\'s been at you.']],
  () => { runCut([{at: 0, fn: () => { talkClose(); document.body.classList.add('carding'); }}, {at: 0, dur: 1.0, during: k => { cardDim = k; }},
      {at: 1.2, fn: () => { cardText = 'The afternoon goes by on the porch. She shells peas. He sleeps on your foot and smells terrible.'; }},
      {at: 5.6, fn: () => { cardText = ''; hour = Math.max(hour, 17.1); }},
      {at: 5.8, dur: 1.2, during: k => { cardDim = 1 - k; if (k > .5) document.body.classList.remove('carding'); }},
      {at: 7.2, fn: () => { cardDim = 0; document.body.classList.remove('carding');
        say2([['gran', 'Light\'s going gold. Long week, that was.'], ['gran', 'Take him down the dam for a swim before tea. You\'ve both earned it.']], () => beat('d3talk')); }}]); }); }

// the day waits for you; and once she's said the swim, the light holds at the edge of dusk until you're at the dam
{ const ve0 = v17Every; v17Every = function (dt) { const S = story;
    if (S.day === 3 && !S.dogGone && !S.ambush) {
      if (S.d3am && !S.d3talk && (S.d3s31 || 0) < 3 && hour > 16.9) hour = 16.9;
      if (S.d3talk && !DAM27.ready && hour > 17.9) hour = 17.9; }
    return ve0(dt); }; }
d3Step28 = function () {};   // the old "the day passes" card after 25 s is gone: the chain carries the day now
{ const ss0 = say2; say2 = function (lines, done) {   // her morning talk starts the chain
    if (lines === GRAN_D3AM) return ss0(lines, () => { if (done) done(); if (story.day === 3 && !story.d3s31) { story.d3s31 = 1; story.hasDog = true; dogC.on = true; questSync(); } });
    return ss0(lines, done); }; }
{ const q0 = questText; questText = function () { const k = d3s31();
    if (k === 1) return scene === 'out' ? 'He\'s waiting at the low gate.' : 'Out west, wherever he says.';
    if (k === 2) return 'Home. Her bucket, and the state of him.';
    if (story.day === 3 && story.d3talk && !story.ambush && !DAM27.ready) return 'A swim at the dam before tea.';
    return q0(); }; }
window.__k31 = {ev: s => eval(s)};
// ---- invisible walls (his rule 12 Dec: no wall where you can see a clear way through). The deep woods were made solid on an
// 8 px grid wherever the land says "forest", but on the new land many of those spots are open ground with a lone bare tree or
// none at all. Now a forest cell stays solid only where trees are actually drawn close together (3+ trunks within 40 px);
// trunks, rocks, props and water keep their own blocks.
const IW31 = {done: false, cleared: 0};
function iw31Fix() {
  if (IW31.done || typeof WL_READY === 'undefined' || !WL_READY) return; IW31.done = true;
  const B = 40, key = (i, j) => j * 1000 + i;
  const near = []; for (const o of WL_OBJ) if (o.tag === 'tree') near.push(o);
  const grid = new Map(); for (const o of near) { const k = key((o.x / B) | 0, (o.y / B) | 0); if (!grid.has(k)) grid.set(k, []); grid.get(k).push(o); }
  const dense = (x, y) => { let n = 0; const i = (x / B) | 0, j = (y / B) | 0; for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) for (const o of grid.get(key(i + a, j + c)) || []) if (Math.hypot(o.x - x, o.y - y) < 40 && ++n >= 3) return true; return false; };
  // what real things block (trunks, bushes, rocks, solid props): drawn into a scratch copy, so clearing never touches them
  const keep = WL_CG.slice(); WL_CG.fill(0);
  for (const o of WL_OBJ) {
    if (o.I.b && o.I.b.length && !/^grass|^bloom|^reeds/.test(o.s)) for (const p of o.I.b) cgPoly(p, o.x, o.y, o.f);
    if (o.tag === 'tree') { if (o.s.startsWith('pine')) cgEll(o.x, o.y - 2, 7, 4); else cgEll(o.x, o.y - 2, 10, 5); }
    else if (o.tag === 'bush') cgEll(o.x, o.y - 2, 8, 3);
    else if (/^rock|^stump|^log|^boulder|^cairn/.test(o.s) && !(o.I.b && o.I.b.length)) cgEll(o.x, o.y - 2, Math.max(4, o.I.r[2] / 2 - 2 | 0), 3); }
  const solid = WL_CG.slice(); WL_CG.set(keep);
  for (let y = 4; y < WL.h; y += 8) for (let x = 4; x < WL.w; x += 8) {
    if (koAt(x, y) || pgAt(x, y) || inHole(x, y)) continue;
    if (!(wlForest(x, y, wlBiome(x, y)) > .07) || dense(x, y)) continue;
    for (const [dx, dy] of [[-4, -4], [0, -4], [-4, 0], [0, 0]]) { const X = x + dx, Y = y + dy, i = (Y >> 2) * CGW + (X >> 2); if (i < 0 || i >= WL_CG.length || !WL_CG[i] || solid[i]) continue;
      const ss = WL_SEGS_NEAR_CELL(X + 2, Y + 2); if (ss && wlWet(X + 2, Y + 2, ss)) continue; WL_CG[i] = 0; IW31.cleared++; } }
}
{ const ve1 = v17Every; v17Every = function (dt) { iw31Fix(); return ve1(dt); }; }
// the woods drawn along the very edge of the land are a wall, not a lawn: the last strip before the edge was walkable on top of
// the canopy (south edge by the bus road, 12 Dec sweep). Solid within 56 px of the edge, except where a road runs out.
{ const wb = wlBlock; wlBlock = function (x, y) {
    if (scene === 'wild' && (y > WL.h - 56 || y < 40 || x < 40 || x > WL.w - 40) && !c21Road(x | 0, y | 0)) return true;
    return wb(x, y); }; }
