// ===== kr2b.js · Part B · EPISODE 4, "THE CRACKS" ================================================================================
// He asks after her; everyone is kind and nobody has seen her. A crack opens under the pond while he's in town, runs ahead of him down
// the lane, splits a step, passes the great tree's sawn-off limb and stops at an empty house with a painted-over sign. The families
// board it up and say it's nothing. Whose house it was stays open. Replaces the old visiting hour (k32) from the gate onward.
// State, in the save: S17().v37 = {told, asks:{id:1}, crack:0..5, koi:0..3, cl:px, split, seen, board, done4, ...ep 5's own}
//   crack 1 = the first tremor · 2 = the pond is dry · 3 = the crack is running · 4 = it has reached the house · 5 = the wall is down
// ===============================================================================================================================
const act37 = () => { const s = S17(); return m2On() && !story.ranger && !s.vouched && !E32().paid && !e37().done5; };       // eps 4 and 5
const ep4On = () => act37() && !e37().done4;
const asks37 = () => Object.keys(e37().asks || {}).length;
const V37b = {koiT: 0, carry: -1, quake: 0, busy: false, headV: 0, dust: []};
const calm37 = () => !cut && !convo && !talk.on;
seventh37 = () => { const e = e37(); return e.board || gap37Seen() ? 2 : (e.crack || 0) >= 4 ? 1 : 0; };

// ---- the gate: by day, with her token, they wave him in; nothing else about the gate changes until the wall comes down
{ const go0 = v17GateOpen; v17GateOpen = function () { if (act37()) return !e37().done4 && !!e37().told && hour > 5 && hour < 19.5; return go0(); }; }
function told37() { const e = e37(); if (e.told) return; e.told = 1; S17().atGate = true; RNG17.st = 'off';
  say2([['guard17', 'Morning, egg lad. No eggs?'], ['boy', 'I\'m looking for her. Has she come through?'], ['guard17', 'Your gran? Not past me. You?'], ['guard17b', 'Not past me either. And I\'d know. She always tells me to stand up straight.'],
    ['guard17', 'In you go, lad. Ask about. Somebody will have seen her.']], () => { questSync(); saveGame('r2-told'); }); }
{ const gs0 = gateScene; gateScene = function () { if (act37()) return e37().done4 ? null : told37(); return gs0(); }; }
{ const gt0 = gateTalk; gateTalk = function (f, who) { const e = e37(), me = who ? 'guard17b' : 'guard17';
    if (!act37()) return gt0(f, who);
    if (e.done4) return guard5Talk(f, who);
    if (!e.told) return told37();
    if (e.board) return say2([[me, 'Safe home, lad. Straight there, mind.']]);
    if ((e.crack || 0) >= 1) return say2([[me, ['That? Carts. Big carts.', 'Walls do that. Old walls. It\'s how you know they\'re old.'][f.line++ % 2]]]);
    return say2([[me, ['Any luck? Ask the grocer. She knows everybody\'s business.', 'Go on through, lad. You don\'t need to show me.'][f.line++ % 2]]]); }; }
// the outside stall
act1Of(grocer, () => { if (!act37()) return null; const e = e37();
  return () => say2(e.done4 ? [['grocer17', ['Nothing to sell, love. They\'ve stopped the carts. I live in there and I had to be asked twice.', 'It\'ll blow over. It usually does.'][grocer.line++ % 2]]]
    : [['grocer17', ['Your gran? Not today, love. Ask my sister, inside. She\'s got her jar put by.', 'She\'ll be somewhere. She\'s always somewhere, your gran.'][grocer.line++ % 2]]]); });

// ---- asking round the square
const ASK37 = {
  vendor: [['boy', 'Has my gran been in?'], ['vendor', 'Your gran? Not since the eggs, love.'], ['vendor', 'She\'s never late for her plums. Look, there\'s her jar. I\'ve had it put by since Tuesday.'], ['vendor', 'No, leave it there. She\'ll want to tell me off about the lid herself.']],
  sitter: [['boy', 'Have you seen my gran?'], ['sitter', 'Not today. She has that chair. By the wall, out of the wind.'], ['sitter', 'Nobody\'s ever told her it\'s hers. It\'s just that nobody else sits in it.'], ['sitter', 'It\'s been empty all week, now you say.']],
  sweeper: [['boy', 'Has my gran come past?'], ['sweeper', 'I only see feet, down here. I know everyone by their feet.'], ['sweeper', 'Hers I\'d have seen. Left boot squeaks.'], ['sweeper', 'No. No squeak. I\'d have looked up.']],
  gardener: [['boy', 'Has my gran been up?'], ['gardener', 'She told me my roses were sulking. Last month, this was. She was right, too.'], ['gardener', 'I haven\'t seen her since. I\'ll ask everyone. I\'ll ask them twice.']]};
const AGAIN37 = {
  vendor: ['Her jar\'s still here. I\'ll keep it as long as it takes.', 'Have you eaten? You\'ve got the look of someone who hasn\'t.'],
  sitter: ['I keep looking at that chair. Now you\'ve got me doing it.', 'She\'ll turn up. She\'ll turn up and want that chair.'],
  sweeper: ['Still listening for the squeak.', 'I\'ll shout if I hear her. I\'ve got a good shout.'],
  gardener: ['I asked. Then I asked again. Nobody yet.', 'People do turn up. You\'d be surprised.']};
const SHOOK37 = {
  vendor: ['That was a cart, love. A heavy one.', 'Nothing fell off my shelves. So that\'s nothing, then.'],
  sitter: ['My tea went over. I didn\'t touch it.', 'It does that. Every few years. We don\'t make a thing of it.'],
  sweeper: ['That\'s not dirt. I tried to sweep it. It\'s a crack.', 'I\'ll put some petals over it. There. Lovely.'],
  gardener: ['The roots don\'t like it. I don\'t like it either, but nobody asks me.', 'We\'ll get the pond filled. It\'ll be as if it never happened.']};
{ const tt0 = talkTo; talkTo = function (id) { if (!act37() || !e37().told) return tt0(id); const e = e37();
    if (id === 'cat') return tt0(id); aWas = true; aTap = false;
    if (id === 'door') return say2([['boy', (e.crack || 0) >= 4 ? 'Locked. Voices behind it, all being very polite.' : 'Locked. Through the glass, a long table with six chairs.']]);
    const n = NPCS.find(q => q.id === id); if (!ASK37[id]) return tt0(id);
    if (e.crack === 2) return id === 'gardener' ? say2([['gardener', 'The fish! Get them in the tub, love. The tub, by the lamp!']]) : say2([[id, id === 'vendor' ? 'Oh, the poor fish. Quick, love, you\'ve got the arms for it.' : id === 'sweeper' ? 'I\'ve only got a broom! I can\'t sweep a fish!' : 'Well, somebody should do something.']]);
    if ((e.crack || 0) >= 3) return say2([[id, SHOOK37[id][n.line++ % 2]]]);
    e.asks = e.asks || {};
    if (!e.asks[id]) return say2(ASK37[id], () => { e.asks[id] = 1; const k = asks37(); questSync(); saveGame('r2-ask'); if (k === 1) shake37(); else if (k >= 3) drain37(); });
    return say2([[id, (e.crack && n.line % 3 === 2 ? SHOOK37[id][0] : AGAIN37[id][n.line % 2])]], () => { n.line++; }); }; }
// the first tremor: small enough to explain away
function shake37() { const e = e37(); runCut([
    {at: .5, fn: () => { shakeT = .5; v17Audio('thud'); for (const q of NPCS) { q.bang = 1; q.hop = .25; } e.crack = 1; }},
    {at: 1.5, fn: () => { v17Audio('drip'); say('The ground jumps, once. The water in the pond is lower than it was.', 3.2); }},
    {at: 2.2, fn: () => { questSync(); saveGame('r2-shake'); }}]); }
// the pond goes: what's left on the bottom are the fish, and a crack
function drain37() { const e = e37(); V37b.busy = true; runCut([
    {at: .4, fn: () => { shakeT = .9; v17Audio('thud'); for (const q of NPCS) q.bang = 1.2; }},
    {at: .9, dur: 1.8, during: k => { V37b.low = k; if (Math.random() < .3) shakeT = Math.max(shakeT, .12); }},
    {at: 1.1, fn: () => { v17Audio('growl'); }},
    {at: 2.8, fn: () => { e.crack = 2; e.koi = 0; e.fish = [0, 0, 0]; V37b.low = 0; v17Audio('drip'); }},
    {at: 3.4, fn: () => { V37b.busy = false; questSync(); saveGame('r2-drain'); say2([['gardener', 'The pond! The water\'s gone straight down!'], ['gardener', 'The fish, love, quick! There\'s a tub by the lamp!']]); }}]); }

// ---- the fish: scoop one, carry it, put it in the tub. Nothing to fail, nothing to time.
const TUB37 = [384, 352], FISH37 = [[304, 324], [334, 316], [322, 333]];
FISH37.forEach(([x, y], i) => INTERACT.haven.push({x, y, r: 48, label: 'to scoop it up', badge: [x, y - 12], when: () => ep4On() && e37().crack === 2 && V37b.carry < 0 && !((e37().fish || [])[i]) && calm37(),
  act() { e37().fish[i] = 1; V37b.carry = i; v17Audio('drip'); questSync(); }}));
INTERACT.haven.push({x: TUB37[0], y: TUB37[1] + 6, r: 32, label: 'to let it go', badge: [TUB37[0], TUB37[1] - 20], when: () => ep4On() && V37b.carry >= 0, act() { const e = e37(); e.fish[V37b.carry] = 2; V37b.carry = -1; e.koi = e.fish.filter(k => k === 2).length; v17Audio('drip'); questSync();
  if (e.koi >= 3) { e.cl = 0; say2([['gardener', 'All of them. Oh, well done. Well done, you.'], ['gardener', 'It\'s only a pond. We\'ll have it filled by the weekend. You\'d never know.'], ['boy', 'The crack doesn\'t stop at the edge of the pond.']], () => { e.crack = 3; questSync(); saveGame('r2-koi'); }); }
  else saveGame('r2-koi'); }});
// ---- the crack: one line on the ground, in outland coordinates, drawn in the square's own scene and outside it
const UP37 = new Set([1, 6, 7]);                                   // facing away: what he's carrying is in front of him
{ const lg0 = loadGame; loadGame = function () { V37b.carry = -1; V37b.pan = null; V37b.fall = 0; V37b.run = 0; V37b.busy = false; return lg0.apply(this, arguments); }; }
const CRK37 = (() => { const P = [[949, 2528], [992, 2533], [1040, 2526], [1100, 2538], [1172, 2529], [1236, 2535], [1306, 2527], [1392, 2539], [1476, 2528], [1566, 2538], [1652, 2527], [1716, 2514], [1731, 2486], [1726, 2442], [1734, 2402], [1722, 2386], [1676, 2383], [1636, 2370], [1612, 2356], [1634, 2362], [1666, 2364], [1690, 2358], [1692, 2346]];
  let seed = 37; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, out = []; let L = 0;
  for (let i = 0; i < P.length - 1; i++) { const [x0, y0] = P[i], [x1, y1] = P[i + 1], d = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(d / 5));
    for (let j = 0; j < n; j++) { const t = j / n, ux = (x1 - x0) / d, uy = (y1 - y0) / d, w = (rnd() - .5) * 5; out.push([x0 + (x1 - x0) * t - uy * w, y0 + (y1 - y0) * t + ux * w, L + d * t, rnd()]); } L += d; }
  out.push([...P[P.length - 1], L, 0]); out.L = L; out.stair = 0; for (const p of out) if (!out.stair && p[1] < 2445 && p[0] > 1700) out.stair = p[2]; return out; })();
const crkLen37 = () => { const e = e37(), c = e.crack || 0; return c < 3 && !gap37Seen() ? 0 : c === 3 ? Math.min(CRK37.L, e.cl || 0) : CRK37.L; };
// segs from length a to b, shifted by (ox, oy): a dark split with a lit lower lip and small side cracks
function crkDraw37(ox, oy, n, y0 = -1e9, y1 = 1e9, x0 = -1e9) { const L = crkLen37(); if (L <= 0) return; const dk = n > .5 ? '#07060e' : '#2a1a16', lip = n > .5 ? 'rgba(120,130,170,.35)' : 'rgba(255,240,200,.55)', dk2 = n > .5 ? 'rgba(7,6,14,.7)' : 'rgba(60,38,28,.75)';
  for (let i = 0; i < CRK37.length - 1; i++) { const p = CRK37[i], q = CRK37[i + 1]; if (p[2] > L) break; if (p[1] < y0 || p[1] >= y1 || p[0] < x0) continue;
    const m = Math.max(1, Math.ceil(Math.max(Math.abs(q[0] - p[0]), Math.abs(q[1] - p[1])))), th = p[2] > L - 14 ? 1 : p[3] > .35 ? 3 : 2;
    for (let j = 0; j < m; j++) { const x = Math.round(p[0] + (q[0] - p[0]) * j / m + ox), y = Math.round(p[1] + (q[1] - p[1]) * j / m + oy); g.fillStyle = lip; g.fillRect(x, y + th - 1, 1, 1); g.fillStyle = dk; g.fillRect(x, y - 1, 1, th); }
    if (p[3] > .72) { const s = p[3] > .86 ? 1 : -1, k = 5 + Math.round(p[3] * 7); g.fillStyle = dk2; for (let j = 1; j < k; j++) g.fillRect(Math.round(p[0] + ox + j * (.7 + p[3] * .4)), Math.round(p[1] + oy + s * j * .55), 1, 1); } } }
{ const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { vw(items_, a, b, t, n); if (!K37.ready || (scene !== 'wild' && scene !== 'haven') || crkLen37() <= 0 || (scene === 'wild' ? hero.x < 1000 || hero.y > 2960 : hero.x < 360)) return;
    for (const [y0, y1] of [[2500, 2600], [2470, 2500], [2440, 2470], [2410, 2440], [2375, 2410], [2300, 2375]]) items_.push({x: 1480, y: y0 - 12, hw: 400, hh: 200, d: () => crkDraw37(0, 0, n, y0, y1, 1234)});
    if (e37().split || (e37().crack || 0) > 3 || gap37Seen()) items_.push({x: 1731, y: 2396, hw: 24, hh: 60, d: () => k37Draw('split37', 1731, 2440, a, b, t)}); }; }
{ const dk0 = drawKoi; drawKoi = function (n) { const e = e37(), c = e.crack || 0, [a, b, t] = mixAt(hour), dry = act37() && c >= 2 && K37.ready;
    if (!K37.ready || !act37() || c < 1) dk0(n);
    else if (c < 2) { const lo = Math.min(1, .3 + .7 * (V37b.low || 0)); k37Draw('pondfloor37', 320, 322, a, b, t); g.save(); g.beginPath(); HV.water.forEach(([x, y], i) => { const X = 320 + (x - 320) * (1 - .22 * lo), Y = 323 + (y - 322) * (1 - .3 * lo) + 3 * lo; i ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.closePath(); g.clip();
      const w = n > .5 ? ['#1c3a4c', '#2a5266'] : ['#3f8a94', '#6ab4b4']; g.globalAlpha = 1 - .5 * (V37b.low || 0); g.fillStyle = w[0]; g.fillRect(286, 300, 68, 46); g.fillStyle = w[1]; for (let i = 0; i < 6; i++) g.fillRect(296 + (i * 23 + Math.floor(anim * 3) * 2) % 46, 308 + i * 5, 6, 1); g.globalAlpha = 1; dk0(n); g.restore(); }
    else { k37Draw('pondfloor37', 320, 322, a, b, t); if (dry && c === 2) FISH37.forEach(([x, y], i) => { if (!(e.fish || [])[i]) k37Draw('koi37_' + i + (Math.sin(anim * 9 + i * 2) > .2 ? 1 : 0), x, y - (Math.sin(anim * 9 + i * 2) > .8 ? 2 : 0), a, b, t); }); }
    crkDraw37(-597, -2198, n); }; }
{ const ai0 = actorItems; actorItems = function (a, b, t) { const out = ai0(a, b, t) || []; const e = e37();
    if (crkLen37() > 0) out.push({x: 500, y: 344, hw: 155, hh: 20, d: () => {}});               // empty, but it makes the square lay its trees, lamps and carts back over the crack
    if (scene === 'haven' && act37() && (e.crack || 0) >= 2) out.push({x: TUB37[0], y: TUB37[1], hw: 18, hh: 18, d: () => { const k = e.koi || 0; k37Draw('tub37_' + (k ? 1 : 0), TUB37[0], TUB37[1], a, b, t); }});
    return out; }; }
{ const hb0 = havenBlock; havenBlock = function (x, y) { if (act37() && (e37().crack || 0) >= 2 && Math.abs(x - TUB37[0]) < 15 && y > TUB37[1] - 8 && y < TUB37[1] + 2) return true; return hb0(x, y); }; }
{ const dh0 = drawHero; drawHero = function (sheets, a, b, t, warm) { const r = dh0(sheets, a, b, t, warm); if (V37b.carry < 0 || scene !== 'haven' || UP37.has(hero.dir)) return r; const y = hero.y - 3 - (Math.sin(anim * 10) > .3 ? 1 : 0); k37Draw('koi37_' + V37b.carry + (Math.sin(anim * 10) > 0 ? 1 : 0), hero.x + (hero.dir === 2 ? -4 : hero.dir === 3 ? 4 : 0), y, a, b, t); return r; }; }

// ---- it runs ahead of him, in jumps, whenever he catches it up
function crk37Step(dt) { const e = e37(); if (!ep4On() || e.crack !== 3 || cut || convo) return;
  const wx = scene === 'haven' ? hero.x + 597 : hero.x, wy = scene === 'haven' ? hero.y + 2198 : hero.y; if (scene !== 'haven' && scene !== 'wild') return;
  let best = 1e9, at = 0; for (const p of CRK37) { if (p[2] > (e.cl || 0) + 60) break; const d = Math.hypot(p[0] - wx, p[1] - wy); if (d < best) { best = d; at = p[2]; } }
  const top = scene === 'wild' && wy < 2394 && wx > 1380;                                               // he took the hill path instead: it's already on its way up the stair
  if (best > 90 && (e.cl || 0) > 40 && !top) return;
  const want = top ? CRK37.L : Math.min(CRK37.L, Math.max(e.cl || 0, at + 130)); if (want > (e.cl || 0) && (V37b.run || want >= CRK37.L || want > (e.cl || 0) + 60)) { if (!V37b.run) { V37b.run = 1; v17Audio('thud'); shakeT = Math.max(shakeT, .15); } e.cl = Math.min(want, (e.cl || 0) + dt * (top ? 420 : 190));
    if (e.cl >= want) { V37b.run = 0; saveGame('r2-crack'); } }
  if (!e.split && e.cl > CRK37.stair) { e.split = 1; v17Audio('crate'); shakeT = .5; if (Math.hypot(wx - 1731, wy - 2430) < 170 && wy > 2400) say('A step splits, right across.', 1.8); }
  if (!e.limb && scene === 'wild' && e.split && Math.hypot(wx - 1624, wy - 2374) < 44) { e.limb = 1; say('It bends in under the big tree. Then it goes on.', 2.6); }
  if (e.cl >= CRK37.L - 1) { e.crack = 4; e.cl = CRK37.L; V37b.run = 0; v17Audio('thud'); shakeT = .7; questSync(); saveGame('r2-house'); } }

// ---- the seventh house
const FND37 = [['fnd37a', 1666, 2374, 6, false, 1], ['fnd37b', 1740, 2372, 11, true, -1], ['fnd37c', 1612, 2382, 7, true, 1]].map(([id, x, y, row, two, face]) => { const f = npc17(id, 'wild', x, y, row, two, () => ep4On() && !!e37().seen, () => fndTalk37(f), {face}); f.still = true; return f; });
Object.assign(ROLES, {fnd37a: 'Old neighbour', fnd37b: 'Neighbour', fnd37c: 'Neighbour with the hammer'});
function fndTalk37(f) { const L = {fnd37a: ['There. Good as new. You\'d never know.', 'Get home before dark, sweetheart. Your gran will be wondering where you are.'], fnd37b: ['Have another biscuit. Have two.', 'It\'s nobody\'s, pet. It\'s never been anybody\'s.'], fnd37c: ['Eleven nails. I counted. I always count.', 'That\'ll hold. The last lot did.']}[f.id]; say2([[f.id, L[f.line++ % 2]]]); }
look37('wild', 1690, 2356, 26, [1690, 2300], () => { const e = e37(), c = e.crack || 0;
  if (!act37() || c < 4 || e.board) return say2([['boy', e.board || gap37Seen() ? 'Planks, right across. New nails. You can still see a bit of the door.' : ['Nobody home. It\'s the only house up here with nothing on the step.', 'There\'s a sign, but it\'s been painted over. More than once.'][(V37b.h7 = (V37b.h7 || 0) + 1) % 2]]]);
  say2([['boy', 'The crack goes in under the door. It comes out again in the wall, and goes up it as high as you can see.'], ['boy', 'The paint\'s come off the sign, too. There\'s something under it. Somebody\'s mark, like the ones on the other houses.']], () => { e.seen = 1; boardUp37(); }); });
function boardUp37() { const e = e37(); for (const f of FND37) f.hop = .3; v17Audio('crate');
  say2([['fnd37a', 'Come away from there, love. You\'ll get dust on you.'], ['boy', 'Whose house is it?'], ['fnd37b', 'Nobody\'s, pet. It\'s never been anybody\'s.'], ['boy', 'There\'s a sign under the paint.'], ['fnd37c', 'Old paint. Old house. It settles, every few years.'], ['boy', 'It came all the way from the pond.'], ['fnd37a', 'It\'s nothing. We\'ll have it tidy by tonight.']],
    () => card32('They fetch planks. Everybody brings a few nails. Somebody gives you a biscuit. You hold the ladder till the light goes gold, and nobody says what it\'s for.', () => { e.board = 1; hour = 17.6; }, () => say2([['fnd37a', 'There. Good as new.'], ['fnd37a', 'Get home before dark, sweetheart. Your gran will be wondering where you are.']], () => { questSync(); saveGame('r2-board'); }))); }

// ---- out through the gate at dusk: behind him, the wall over the roots comes down
function end4_37() { const e = e37(); if (e.crack === 5) return; V37b.busy = true; hero.moving = false; runCut([
    {at: .2, fn: () => { v17Audio('growl'); shakeT = .5; }}, {at: .6, fn: () => { V37b.pan = [GAP37.x, GAP37.y - 6]; }}, {at: 2.1, fn: () => { v17Audio('crate'); shakeT = .7; V37b.fall = anim; }},
    {at: 2.7, fn: () => { v17Audio('thud'); shakeT = 1; e.crack = 5; }}, {at: 5.4, fn: () => { V37b.pan = null; }},
    {at: 6.6, fn: () => { V37b.fall = 0; V37b.busy = false; card32('You don\'t go home to bed. You walk the road until it\'s light.', () => { e.done4 = 1; const s = S17(); s.hd = (s.hd || 0) + 1; hour = 7.6; hearts = HMAX; hero.x = 890; hero.y = 2988; hero.dir = 1; snapCam(); }, () => { questSync(); saveGame('r2-ep5'); }); }}]); }
{ const c0 = camT; camT = function () { const q = V37b.pan; if (!q || scene !== 'wild') return c0(); return [Math.round(q[0] - W / 2), Math.round(q[1] - H / 2)]; }; }
// the wall coming down: stones drop, dust goes up and hangs
function fall37() { const t = anim - V37b.fall; if (!V37b.fall || t < 0 || t > 4.2) return; const X = GAP37.x, Y = GAP37.y, n = chNight();
  for (let i = 0; i < 16; i++) { const q = t - (i % 5) * .13; if (q < 0 || q > 1.1) continue; const x = X - 34 + (i * 41) % 68, y = Math.min(Y + 6 + (i % 4) * 4, Y - 34 + (i * 7) % 16 + q * q * 150); g.fillStyle = '#3a3230'; g.fillRect(Math.round(x), Math.round(y), 7, 6); g.fillStyle = i % 2 ? '#a89a7c' : '#8a7e68'; g.fillRect(Math.round(x) + 1, Math.round(y) + 1, 5, 4); }
  const disc = (x, y, r, c) => { g.fillStyle = c; for (let j = -r; j <= r; j++) { const w = Math.round(Math.sqrt(r * r - j * j)); g.fillRect(x - w, y + j, w * 2 + 1, 1); } };      // hard-edged puffs, in the game's own pixels
  const P = chNight() > .5 ? ['#3c4468', '#4c5678', '#606a8c'] : ['#a8987a', '#c8b894', '#e6dab8'];
  for (let i = 0; i < 38; i++) { const a = i * 2.4, born = .2 + (i % 6) * .07, q = t - born, life = 1.5 + (i * 7 % 10) * .16; if (q < 0 || q > life) continue; const u = q / life, d = (8 + (i * 13) % 36) * (.45 + Math.min(1, q * 1.4) * .75), r = Math.round((6 + (i * 5) % 9) * Math.min(1, q * 6) * (1 - u * u)); if (r < 1) continue;
    const x = Math.round(X + Math.cos(a) * d * 1.25), y = Math.round(Y - 14 + Math.sin(a) * d * .62 - q * 7 * (1 + i % 3)); disc(x, y + 1, r, P[0]); disc(x, y, r, P[1]); if (r > 3) disc(x - (r >> 2), y - (r >> 2), r >> 1, P[2]); } g.globalAlpha = 1; }
{ const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { vw(items_, a, b, t, n); if (V37b.fall) items_.push({x: GAP37.x, y: GAP37.y + 40, hw: 60, hh: 100, d: fall37}); }; }

{ const sa = story13After; story13After = function (dt) { sa(dt); if (!act37()) return; const e = e37();
    if (ep4On()) { if (hour > 17 && !e.board) hour = 17; if (e.board && hour > 18.8) hour = 18.8; if (hour < 5.2) hour = 5.2;      // the day waits for him
      if (V37b.carry >= 0 && scene !== 'haven') { if (e.fish) e.fish[V37b.carry] = 0; V37b.carry = -1; }
      if (e.crack === 2 && V37b.carry < 0 && e.fish && calm37()) e.fish.forEach((k, i) => { if (k === 1) e.fish[i] = 0; });               // a save made mid-carry puts the fish back
      if (!e.told && calm37() && scene === 'wild' && Math.hypot(hero.x - GATE17.x, hero.y - GATE17.y - 40) < 80) return told37();       // also picks up a save made in the old visiting hour
      crk37Step(dt);
      if (e.board && !V37b.busy && calm37() && scene === 'wild' && hero.y > GATE17.y + 24 && hero.y < 3100) end4_37(); }
    ep5Step37(dt); }; }
{ const q0 = questText; questText = function () { if (!act37()) return q0(); const e = e37(); if (e.done4) return quest5_37();
    if (!e.told) return 'Somebody up at the haven will have seen her.';
    const c = e.crack || 0; if (c < 2) return asks37() ? 'Keep asking. Somebody will have seen her.' : 'Ask round the square. Somebody will have seen her.';
    if (c === 2) return V37b.carry >= 0 ? 'Into the tub. Gently.' : 'The fish. The tub\'s by the lamp.';
    if (c === 3) return 'It hasn\'t stopped. Where\'s it going?';
    if (!e.board) return 'It stops at that house.';
    return 'Nobody\'s seen her. It\'s getting dark.'; }; }

// ---- the old visiting-hour people stay home until their own episodes are rebuilt
function hush37(f, fn) { const w0 = f.when; f.when = () => fn() && (!w0 || w0()); for (const q of INTERACT[f.scene]) if (typeof q.x === 'function' && Math.abs(q.x() - f.x) < .01 && Math.abs(q.y() - f.y) < 41 && q.label === 'to talk') { const q0 = q.when; q.when = () => fn() && (!q0 || q0()); } }
// the button woman: in the square while he's asking round, tray on its strap. She knew her by her hands (ep 9 comes back to this)
btn32.when = () => ep4On(); btn32.y = 350;
for (const q of INTERACT.haven) if (typeof q.x === 'function' && Math.abs(q.x() - btn32.x) < .01 && q.label === 'to talk') { q.when = () => ep4On(); q.act = () => { const e = e37(); btn32.hop = .2;
  if ((e.crack || 0) === 2) return say2([['btn32', 'Mind your sleeves, love. Fish are wetter than they look.']]);
  if ((e.crack || 0) >= 3) return say2([['btn32', ['You can\'t darn that. I\'ve looked.', 'It\'s gone right under my stool. I\'ve moved the stool.'][btn32.line++ % 2]]]);
  if (e.hands) return say2([['btn32', ['Cold hands, too. She has cold hands.', 'Buttons. String. Needles. Two for one, if it\'s you.'][btn32.line++ % 2]]]);
  say2([['btn32', 'You. Come here a minute. Give us your hands.'], ['boy', 'She turns them over. Her thumbs are cold and very strong.'], ['btn32', 'You\'ve got her hands.'], ['boy', 'You know her? Has she been in?'], ['btn32', 'Not this week. I\'d have felt it. Every month I sell her the same brown button, and every month she says it\'s the wrong brown.'], ['btn32', 'You tell her I\'ve got the right one now.']],
    () => { e.hands = 1; e.asks = e.asks || {}; e.asks.btn = 1; const k = asks37(); questSync(); saveGame('r2-ask'); if (k === 1) shake37(); else if (k >= 3 && (e.crack || 0) < 2) drain37(); }); }; }
for (const [f, id, L] of [[mm32, 'mm32', ['She buys my honey. She hasn\'t been down for it. That\'s not like her.', 'Bees are cross. Something under the ground woke them up.']], [nm32, 'nm32', ['Evening. Sit if you want. Don\'t if you don\'t.', 'Ground shook. Hen hasn\'t laid since. She\'s taking it personally.']]])
  act1Of(f, () => m2On() && !E32().sick && (act37() || e37().done5) ? () => say2([[id, e37().done5 ? (id === 'mm32' ? ['She always came the long way round, your gran. By the old highway, past the bus stop. Never said why.', 'I found a jar on my step. Nobody\'s owned up to it. I haven\'t asked very hard.'] : ['Evening. Somebody left a parcel on my chair. I\'m not saying anything about it.', 'Sit. The fire\'s for sitting at.'])[f.line++ % 2] : L[f.line++ % 2]]]) : null);

// ---- things to look at on the hill and along the wall
look37('wild', 1548, 2360, 26, [1548, 2290], () => say2([['boy', ['Names, all the way up, cut by people who had to stand on somebody\'s shoulders.', 'Six big marks near the bottom. The bark\'s grown round them, like it\'s holding on.'][(V37b.tr = (V37b.tr || 0) + 1) % 2]]]));
look37('wild', 1624, 2376, 20, [1624, 2256], () => say2([['boy', 'There was another limb here, a big one. Somebody sawed it off, very neatly, and sealed the end.']]));
look37('wild', 1290, 2274, 22, [1290, 2214], () => say2([['boy', 'Nobody\'s lived here in a while. The step\'s been swept, though.']]));
look37('wild', 1368, 2272, 20, [1368, 2212], () => say2([['boy', 'The sign\'s so faded you can only tell what it was if you already know.']]));
look37('wild', 1530, 2888, 24, [1530, 2856], () => say2([['boy', 'A root as thick as a horse, coming out from under the wall. Someone\'s cut a mark in it. From this side.']]));
look37('haven', 320, 354, 20, [320, 306], () => say2([['boy', act37() && (e37().crack || 0) >= 2 ? 'Dry, right to the bottom. The crack goes across it like a pencil line.' : 'Four fish, going round. They don\'t seem to mind which way.']]));
{ const q = INTERACT.haven[INTERACT.haven.length - 1]; q.when = () => act37() && ((e37().crack || 0) === 1 || (e37().crack || 0) >= 3); }
