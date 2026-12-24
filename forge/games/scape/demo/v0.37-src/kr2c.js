// ===== kr2c.js · Part C · EPISODE 5, "SHUT OUT" =================================================================================
// The town thinks the outlanders brought the crack, so the market is shut to them, and to him. Along the wall, where the stones came
// down over the roots, three neighbours who helped him on days 1 to 3 have made a fire: no market means no bread, no bottle, no seed.
// He's the only one who fits through the gap. After dark: three runs past the lantern guards, each a little deeper. The trader who deals
// off the books looks twice at his lamp. On the last run a guard sees him and turns his lantern away. In the morning there's a loaf in
// the gap that he didn't carry. (DRAFT parable: a gift carried in the dark. Payoff of the lamp's mark is ep 8.)
// State in S17().v37: shut, met:{id:1}, night, run 0..3, got 0|1, looked 0..2, dawn, done5
// ===============================================================================================================================
const ep5On = () => act37() && !!e37().done4;
const CAMP37 = {x: 1528, y: 2920}, FOLK5 = {}, IN37 = {x: 1609, y: 2830}, OUT37 = {x: 1609, y: 2890};
const night5 = () => ep5On() && !!e37().night && !e37().dawn;
const inside5 = () => scene === 'wild' && hero.y < 2852 && hero.x > 1237 && hero.x < 1767 && hero.y > 2150;
const campOn37 = () => gap37Seen() && !!story.dogGone && (!act37() || !!e37().done4);     // they come the morning after
function guard5Talk(f, who) { const e = e37(), me = who ? 'guard17b' : 'guard17';
  if (!e.shut) return shut37();
  if (e.night) return say2([[me, who ? '(He looks at you. He looks at the road. He doesn\'t say anything.)' : 'Go home, lad. It\'s late.']]);
  return say2([[me, who ? ['I know. I know. It\'s not you, it\'s the list.', 'I\'d let you. You know I would.'][f.line++ % 2] : ['Only the families with names on the wall. I don\'t write it, I just stand next to it.', 'It\'s for a week. That\'s what they said last time, too.'][f.line++ % 2]]]); }
function shut37() { const e = e37(); if (e.shut) return; e.shut = 1; v17Audio('crate');
  say2([['guard17', 'Hold on, lad. Not today.'], ['boy', 'You let me in yesterday.'], ['guard17', 'Yesterday there wasn\'t a crack. Somebody\'s brought something in with them, they reckon. So it\'s families with a name on the wall, till it\'s mended.'],
    ['boy', 'It came from under the pond.'], ['guard17b', '...That\'s not what it says on the notice.'], ['guard17', 'It\'s not personal, lad.'], ['boy', 'There\'s smoke further along the wall, where the stones came down.']], () => { questSync(); saveGame('r2-shut'); }); }

// ---- the camp under the roots
const N5 = {
  scav: {f: ['nb37a', CAMP37.x - 30, CAMP37.y + 4, 4, true, 1], first: [['nb37a', 'You as well, eh? Pull up a bit of ground.'], ['nb37a', 'No outlanders at the market. As of this morning. I swap for bread on a Thursday. No Thursday, no Friday.'], ['nb37a', 'I\'m not crying about it. I\'m only telling you what day it is.']],
    more: ['A plain one. That\'s all I ever ask for. Plain.', 'Stones came down in the night. You can see right through. Lawns, in there.']},
  bee: {f: ['nb37b', CAMP37.x + 32, CAMP37.y - 2, 1, false, -1], sheet3: 1, first: [['nb37b', 'Honey for a bottle. That\'s how it goes. Every month, my honey, their bottle.'], ['nb37b', 'It isn\'t for me. There\'s an old fool over my fence with a chest like a wet accordion. We don\'t speak.'], ['nb37b', 'So don\'t you go telling him I came.']],
    more: ['He coughs all night. I only know because I\'m up listening.', 'Forty years of honey, and not once have they asked me to sit down.']},
  bus: {f: ['nb37c', CAMP37.x + 56, CAMP37.y + 12, 7, false, -1], first: [['nb37c', 'Oh, it\'s you. Sit, sit. I\'ve a row dug and nothing to put in it. Seed day was today.'], ['nb37c', 'They think we brought it. The crack. As if you could carry one in a bag.'], ['nb37c', 'They\'re not bad people. They sent out a blanket. They just sent it out through the bars.']],
    more: ['If it\'s not in the ground by the weekend, that\'s the tomatoes gone.', 'No word of her? No. I leave a plate out, you know. In case.']}};
Object.assign(ROLES, {btn32: 'Button seller', nb37a: 'The man from the car', nb37b: 'The bee man', nb37c: 'The bus woman', trader37: 'Trader', g37a: 'Guard', g37b: 'Guard', g37c: 'Guard'});
const metAll5 = () => { const m = e37().met || {}; return !!(m.scav && m.bee && m.bus); };
for (const k in N5) { const N = N5[k], [id, x, y, row, two, face] = N.f; const f = (N.sheet3 ? npc32(id, 'wild', x, y, row, () => ep5On() && !e37().dawn, () => nb37Talk(k), {face}) : npc17(id, 'wild', x, y, row, two, () => ep5On() && !e37().dawn, () => nb37Talk(k), {face})); FOLK5[k] = f; }
function nb37Talk(k) { const e = e37(), N = N5[k], f = FOLK5[k], id = N.f[0]; e.met = e.met || {}; if (!e.shut) e.shut = 1;
  if (e.night) return say2([[id, (e.got ? {scav: 'You\'ve got it? Quick, then, by the fire.', bee: 'Is that—? Don\'t stand in the light with it.', bus: 'In here, love. Out of the light.'} : {scav: 'They swing the lamps one way, then the other. Go when it\'s the other.', bee: 'Keep behind something. A house will do.', bus: 'You don\'t have to, love. You know that.'})[k]]]);
  if (e.met[k]) return say2([[id, N.more[f.line++ % 2]]]);
  say2(N.first, () => { e.met[k] = 1; questSync(); saveGame('r2-met'); if (metAll5()) setTimeout(() => { if (!convo && !cut) say2([['nb37b', 'That\'s a hole and a half, in that wall. None of us would fit through it.'], ['boy', 'All three of them look at you. Then all three of them look at the fire.'], ['nb37b', 'I didn\'t say anything.'], ['nb37a', 'There\'s a trader keeps a cart by the bottom cottages. One of the Root folk. Doesn\'t write everything down. After dark, though.']], () => questSync()); }, 350); }); }
INTERACT.wild.push({x: CAMP37.x, y: CAMP37.y + 14, r: 22, badge: [CAMP37.x, CAMP37.y - 26], label: () => ep5On() ? 'to sit till dark' : 'to sit a while', when: () => campOn37() && (ep5On() ? metAll5() && !e37().night : !!(e37().done5 || E32().paid)),
  act() { const e = e37(), s = S17();
    if (ep5On()) return card32('You sit with them. Nobody asks you to talk. The light goes long, then orange, then away.', () => { e.night = 1; e.run = 0; e.got = 0; hour = 21.4; hearts = HMAX; s.lastRest = {sc: 'wild', x: CAMP37.x, y: CAMP37.y + 20}; },
      () => say2([['boy', 'You put the lamp inside your coat. It\'s warm. A bit of light gets out at the buttons, and that\'s all.'], ['nb37a', 'They swing the lamps one way, then the other. Go when it\'s the other.']], () => { questSync(); saveGame('r2-night'); }));
    const nt = hour >= 18.3 || hour < 5; card32(nt ? 'You don\'t sleep, exactly. The roots creak. It gets light.' : 'You sit. The light goes long across the grass.', () => { if (nt) { if (hour > 12) s.hd = (s.hd || 0) + 1; hour = 6.2; } else hour = 18.6; hearts = HMAX; s.lastRest = {sc: 'wild', x: CAMP37.x, y: CAMP37.y + 20}; }, () => {}); }});
{ const s0 = say; say = function (tx, d) { if (/^A farmer by the fence line/.test(tx || '') && campOn37()) return; return s0.apply(this, arguments); }; }
{ const fm = FOLK.find(f => f.scene === 'wild' && Math.hypot(f.x - 1597, f.y - 2996) < 30); if (fm) hush37(fm, () => !campOn37() && !act37()); }           // the old fence-line farmer stood inside a boulder here
for (const f of [scavF, busW]) hush37(f, () => !ep5On());
hush37(mm32, () => !ep5On());
{ const na0 = nightActive; nightActive = function () { return ep5On() ? false : na0(); }; }
{ const nc0 = n18Camps; n18Camps = function () { const L = nc0(); if (campOn37() && chNight() > .3) L.push([CAMP37.x, CAMP37.y]); return L; }; }

// ---- the lantern guards inside: each walks his line, swings his lamp, stops, turns. A pool of light you can see the edge of.
const G37 = [
  {id: 'g37a', run: 0, a: [1446, 2788], b: [1556, 2788], sp: 27, row: 0},
  {id: 'g37b', run: 1, a: [1404, 2546], b: [1650, 2546], sp: 30, row: 1},
  {id: 'g37c', run: 2, a: [1410, 2386], b: [1668, 2386], sp: 28, row: 0}].map(q => { const f = folk(q.id, 'wild', q.a[0], q.a[1], q.row, [''], {}); f.sheet2 = true; f.still = true; f.when = () => night5() && (e37().run || 0) >= q.run && !!e37().night; return Object.assign(q, {f, to: 1, hold: 0, ang: 0, det: 0, rays: []}); });
const KIND37 = folk('g37k', 'wild', 1652, 2800, 1, [''], {face: -1}); KIND37.sheet2 = true; KIND37.still = true; KIND37.when = () => night5() && (e37().looked || 0) > 0; SPK.g37k = () => [KIND37.x, KIND37.y, KIND37.y - 31];
const KG37 = {f: KIND37, ang: 2.6, rays: []}, SEE37 = {len: 84, half: .4};
const solid37 = (x, y) => hill37Block(x, y) || wlBlock(x, y);
function cone37(q, len) { q.rays.length = 0; const ox = q.f.x, oy = q.f.y - 4; for (let i = 0; i <= 12; i++) { const a = q.ang - SEE37.half + SEE37.half * 2 * i / 12, cx = Math.cos(a), cy = Math.sin(a) * .8; let r = 12; while (r < len && !solid37(ox + cx * r, oy + cy * r)) r += 6; q.rays.push([ox + cx * r, oy + cy * r, r / len]); } }
function sees37(q, len) { const dx = hero.x - q.f.x, dy = (hero.y - 2 - q.f.y) / .8, d = Math.hypot(dx, dy); if (d < 15) return true; if (d > len) return false; let da = Math.atan2(dy, dx) - q.ang; while (da > Math.PI) da -= Math.PI * 2; while (da < -Math.PI) da += Math.PI * 2; if (Math.abs(da) > SEE37.half) return false;
  for (let r = 14; r < d - 8; r += 6) if (solid37(q.f.x + (hero.x - q.f.x) * r / d, q.f.y - 2 + (hero.y - q.f.y) * r / d)) return false; return true; }
function guards37Step(dt) { const e = e37(); if (!night5() || scene !== 'wild') return; const len = SEE37.len * ((e.miss || 0) >= 2 ? .78 : 1), stop = !!cut || !!convo;
  for (const q of G37) { if (!q.f.when()) continue;
    if (!stop) { const T = q.to ? (q.run === 0 && e.run === 2 ? [1490, 2788] : q.b) : q.a, dx = T[0] - q.f.x; if (q.hold > 0) { q.hold -= dt; const want = q.to ? 0 : Math.PI; if (q.hold < 1.1) q.ang += (want - q.ang) * Math.min(1, dt * 4.5); if (q.hold <= 0) q.ang = want; }
      else if (Math.abs(dx) < 1.5) { q.to = q.to ? 0 : 1; q.hold = (e.miss || 0) >= 2 ? 2.8 : 2; } else { const m = Math.sign(dx) * q.sp * dt; q.f.x += m; q.ang = (dx > 0 ? 0 : Math.PI) + Math.sin(anim * 1.3) * .16; } q.f.face = Math.cos(q.ang) >= 0 ? 1 : -1; }
    cone37(q, len);
    if (stop || !inside5()) { q.det = 0; continue; }
    if (sees37(q, len)) { if (q.det === 0) v17Audio('hum'); q.det += dt / .55; if (q.det >= 1) return caught37(q); } else q.det = Math.max(0, q.det - dt * 1.4); }
  if (KIND37.when()) cone37(KG37, 78); }
const SORRY37 = ['Wrong side of the wall, lad. Come on. This way.', 'You again. You\'ll have me in trouble. Mind the roots.', 'I\'m supposed to write this down. I haven\'t got a pencil. Off you go.', 'Out you hop. Good try, that one.'];
function caught37(q) { const e = e37(); for (const o of G37) o.det = 0; q.f.hop = .3; const had = e.got; e.miss = (e.miss || 0) + 1;
  say2([[q.id, SORRY37[(e.miss - 1) % 4]], ...(had ? [['boy', 'He takes the parcel, and puts it back where it was, very carefully.']] : [])], () => { runCut([{at: 0, dur: .6, during: k => { cardDim = k; }}, {at: .7, fn: () => { cardDim = 1; e.got = 0; hero.x = OUT37.x; hero.y = OUT37.y; hero.dir = 0; snapCam(); }}, {at: .8, dur: .6, during: k => { cardDim = 1 - k; }}, {at: 1.5, fn: () => { cardDim = 0; questSync(); saveGame('r2-caught'); }}]); }); }
function drawCone37(q) { const R = q.rays; if (!R.length) return; const ox = q.f.x, oy = q.f.y - 4, hot = Math.min(1, q.det || 0); g.save(); g.globalCompositeOperation = 'lighter';
  for (const [k, al] of [[1, .2], [.72, .15], [.42, .16]]) { g.fillStyle = `rgba(255,${Math.round(196 - hot * 40)},${Math.round(104 - hot * 60)},${(al * (1 + hot * .8)).toFixed(3)})`; g.beginPath(); g.moveTo(ox, oy); for (const [x, y] of R) g.lineTo(Math.round(ox + (x - ox) * k), Math.round(oy + (y - oy) * k)); g.closePath(); g.fill(); }
  g.restore(); }
function drawLantern37(q) { const s = Math.cos(q.ang) >= 0 ? 1 : -1, x = Math.round(q.f.x + s * 9), y = Math.round(q.f.y - 12); g.fillStyle = '#1a1420'; g.fillRect(x - 2, y - 3, 5, 7); g.fillStyle = '#ffd070'; g.fillRect(x - 1, y - 2, 3, 4); g.fillStyle = '#fff4c0'; g.fillRect(x, y - 1, 1, 2); glow(x, y, 14, 'rgba(255,190,90,A)', .55); if (q.det > .05) drawBang(Math.round(q.f.x), Math.round(q.f.y) - 42, Math.min(1, .3 + q.det)); }

// ---- the trader's cart, and what's been left out for him: a step on the lane, the foot of the tree
const TR37 = {x: 1296, y: 2792}, trader37 = npc17('trader37', 'wild', TR37.x, TR37.y, 10, true, () => night5(), () => trader37Talk());
const DROP37 = [null, [1296, 2505], [1566, 2385]];
function trader37Talk() { const e = e37();
  if (e.run > 0 || e.got) return say2([['trader37', ['Go on. I was never here. Nor were you.', 'Keep it covered up, that light. I mean it kindly.'][trader37.line++ % 2]]]);
  if (e.lampmark) return say2([['trader37', 'They put it back? Course they did. They\'re very tidy.'], ['trader37', 'Here. It fell off again.']], () => { e.got = 1; v17Audio('crate'); questSync(); saveGame('r2-got'); });
  say2([['trader37', 'We\'re shut.'], ['trader37', '...You\'re small. You came through the wall.'], ['boy', 'It\'s for the man at the car. He only wants a plain one.'], ['trader37', 'They all only want a plain one. Here. It fell off the back. I didn\'t see where it went.'],
    ['trader37', 'What have you got under your coat, that\'s glowing?'], ['boy', 'You show it. The trader looks at the lamp. Then looks again, at the underneath.'], ['trader37', 'Where did you get that?'], ['boy', 'It\'s my gran\'s.'], ['trader37', '...Nobody round here made that. That\'s from over the mountain, that is.'], ['trader37', 'Put it away. Off you go. There\'ll be a bottle on a step in the lane, if somebody was to be passing.']],
    () => { e.got = 1; e.lampmark = 1; v17Audio('crate'); questSync(); saveGame('r2-got'); }); }
for (const k of [1, 2]) INTERACT.wild.push({x: DROP37[k][0], y: DROP37[k][1] + 2, r: 24, label: 'to take it', badge: [DROP37[k][0], DROP37[k][1] - 18], when: () => night5() && e37().run === k && !e37().got,
  act() { const e = e37(); e.got = 1; v17Audio('crate'); questSync(); saveGame('r2-got'); say(k === 1 ? 'A bottle, wrapped. Nobody leaves a bottle on a step by accident.' : 'A twist of seed. And under it, a jar of plums. You know that jar.', 3.4); }});
function kind37() { const e = e37(); e.looked = 1; KG37.ang = Math.atan2(hero.y - KIND37.y, hero.x - KIND37.x); KIND37.x = hero.x > 1580 ? hero.x - 54 : 1646; KIND37.y = 2784; KIND37.face = hero.x > KIND37.x ? 1 : -1; KG37.ang = Math.atan2((hero.y - KIND37.y) / .8, hero.x - KIND37.x); const a0 = KG37.ang, a1 = -Math.PI / 2 + (KIND37.face > 0 ? -.7 : .7); hero.moving = false;
  runCut([{at: 0, fn: () => { v17Audio('hum'); KG37.det = .9; }}, {at: 1.9, fn: () => { KG37.det = 0; }}, {at: 2.1, dur: 1.5, during: k => { let d = a1 - a0; while (d > Math.PI) d -= 6.2832; while (d < -Math.PI) d += 6.2832; KG37.ang = a0 + d * k * k * (3 - 2 * k); KIND37.face = Math.cos(KG37.ang) >= 0 ? 1 : -1; cone37(KG37, 78); }},
    {at: 4, fn: () => { e.looked = 2; saveGame('r2-kind'); questSync(); }}]); }
function deliver37() { const e = e37(), r = e.run; e.got = 0; e.run = r + 1; e.miss = 0; v17Audio('crate');
  if (r === 0) return say2([['nb37a', 'Plain. Look at that. That\'s as plain as they come.'], ['boy', 'He breaks it in three before he\'s even sat down. Then he looks at it, and breaks it in four.'], ['nb37b', 'There\'ll be more of them about now. They\'ll have heard something.'], ['boy', 'A bottle on a step, in the lane.']], () => { questSync(); saveGame('r2-run1'); });
  if (r === 1) return say2([['nb37b', 'That\'s the one. That\'s his.'], ['nb37b', 'I\'ll leave it on his step. He\'ll think it was the fairies. He\'s soft in the head.'], ['nb37c', 'One of them said there\'s seed. Under the big tree. But that\'s right up the top, love, and it\'s late.']], () => { questSync(); saveGame('r2-run2'); });
  say2([['nb37c', 'Seed. Oh, you good boy. And what\'s this?'], ['boy', 'It\'s her jar. The one that was put by.'], ['nb37a', 'Somebody in there wanted that out here.'], ['nb37b', 'She always came the long way round, your gran. By the old highway, past the bus stop. Never said why. I never asked.'], ['nb37b', 'If I was looking, I\'d look there.']],
    () => { items.add('plum37'); uiSync(); card32('Nobody says thank you. Somebody gives you the good blanket. You lie there and look at the stars through the roots until they go pale.', () => { e.dawn = 1; hour = 6.3; hearts = HMAX; hero.x = CAMP37.x + 6; hero.y = CAMP37.y + 26; hero.dir = 1; snapCam(); }, () => { questSync(); saveGame('r2-dawn'); }); }); }
const LOAF37 = [1609, 2884];
INTERACT.wild.push({x: LOAF37[0], y: LOAF37[1] + 4, r: 26, label: 'to look', badge: [LOAF37[0], LOAF37[1] - 18], when: () => ep5On() && !!e37().dawn,
  act() { say2([['boy', 'The others have gone home. Somebody\'s folded the blanket.'], ['boy', 'There\'s a loaf on the stones, right in the middle of the gap. Still warm. No mark on it.'], ['boy', 'You didn\'t carry this one.'], ['boy', 'You eat it walking up and down. By the time you\'ve finished, somebody on the other side has started hammering.']], done5_37); }});
function done5_37() { const e = e37(), s = S17(), o = E32(); e.done5 = 1; s.hd = Math.max(3, (s.hd || 0) + 1);
  Object.assign(o, {told: 1, hands: 1, sent: {nm: 2, mm: 2}, met: 'nm', carry: null, bed: 1, dn: 1, sick: 1, eat: 1, salt: 1, tr: 4, paid: 1, trade: 1}); s.atGate = true; s.chair = true; s.shedOK = true; RNG17.st = 'off'; hour = Math.max(hour, 7);
  items.add('honey37'); uiSync(); questSync(); saveGame('r2-ep6'); v17Audio('crate'); setTimeout(() => { if (!convo && !cut) say('There\'s a comb of honey in your satchel, wrapped in a leaf. Nobody saw who.', 3.6); }, 3200); }
Object.assign(ITEMS, {plum37: {name: 'Her jar of plums', key: true, d: 'Put by for her. Somebody wanted it to get out.'}, honey37: {name: 'A comb of honey', key: false, d: 'Wrapped in a leaf. He\'ll say it wasn\'t him.'}});

// ---- drawing: the camp, the lights, the parcel in his arms, the lamp inside his coat
{ const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { vw(items_, a, b, t, n); if (!K37.ready || scene !== 'wild' || hero.x < 900 || hero.x > 2300 || hero.y > 3300) return; const e = e37();
    if (campOn37()) { items_.push(k37Item('leanto37', CAMP37.x - 74, CAMP37.y + 2, a, b, t)); items_.push({x: CAMP37.x, y: CAMP37.y, hw: 13, hh: 28, d: () => { k37Draw('potfire37', CAMP37.x, CAMP37.y, a, b, t); campfire(CAMP37.x, CAMP37.y); }}); }
    if (ep5On() && e.dawn) items_.push({x: LOAF37[0], y: LOAF37[1], hw: 8, hh: 10, d: () => loafPx37(LOAF37[0], LOAF37[1])});
    if (!night5()) return;
    for (const q of G37) if (q.f.when()) { items_.push({x: q.f.x, y: q.f.y - 46, hw: 90, hh: 70, d: () => drawCone37(q)}); items_.push({x: q.f.x, y: q.f.y + .5, hw: 12, hh: 44, d: () => drawLantern37(q)}); }
    if (KIND37.when()) { items_.push({x: KIND37.x, y: KIND37.y - 46, hw: 90, hh: 70, d: () => drawCone37(KG37)}); items_.push({x: KIND37.x, y: KIND37.y + .5, hw: 12, hh: 44, d: () => drawLantern37(KG37)}); }
    items_.push({x: TR37.x + 24, y: TR37.y + 3, hw: 20, hh: 30, d: () => { wlSprAt('crate_or', TR37.x + 22, TR37.y + 3, a, b, t); wlSprAt('crate_ap', TR37.x + 36, TR37.y + 5, a, b, t); if (e.run === 0 && !e.got) k37Draw('parcel37_0', TR37.x + 22, TR37.y - 9, a, b, t); }});
    for (const k of [1, 2]) if (e.run === k && !e.got) items_.push({x: DROP37[k][0], y: DROP37[k][1], hw: 8, hh: 14, d: () => { k37Draw('parcel37_' + k, DROP37[k][0], DROP37[k][1], a, b, t); if (Math.sin(anim * 2.4) > .55) { g.fillStyle = '#ffe9b0'; const x = DROP37[k][0] + 5, y = DROP37[k][1] - 12; g.fillRect(x - 1, y, 3, 1); g.fillRect(x, y - 1, 1, 3); } }}); }; }
// what he's carrying, small enough to see his face over
function armful37(k, x, y) { const C = [['#1e1626', '#8a7050', '#a88a62', '#d8c8a0'], ['#1e1626', '#4a6478', '#68889a', '#d8c8a0'], ['#1e1626', '#7a4a66', '#9a6482', '#d8c8a0']][k]; g.fillStyle = C[0]; g.fillRect(x - 5, y - 6, 10, 8); g.fillStyle = C[1]; g.fillRect(x - 4, y - 5, 8, 6); g.fillStyle = C[2]; g.fillRect(x - 4, y - 5, 8, 2); g.fillStyle = C[3]; g.fillRect(x - 1, y - 5, 1, 6); g.fillRect(x - 4, y - 3, 8, 1); }
function loafPx37(x, y) { ['...oooooo...', '.ooLLLLLLoo.', 'oLLbLLbLLbDo', 'oLbbLbbLbbDo', 'oDDDDDDDDDDo', '.oooooooooo.'].forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] !== '.') { g.fillStyle = {o: '#4a2812', L: '#e0a050', b: '#f4c878', D: '#b06a2c'}[r[i]]; g.fillRect(x - 6 + i, y - 7 + j, 1, 1); } }); }
const hood37 = () => night5() && scene === 'wild';
{ const p0 = n18Pool; n18Pool = function (x, y, R, k, cool) { if (R === 48 && x === hero.x && hood37()) return p0(x, y, 30, k * .75, cool); return p0(x, y, R, k, cool); }; }
{ const dh0 = drawHero; drawHero = function (sheets, a, b, t, warm) { const s = S17(), h = hood37(), l = s.lamp; let r; if (h) s.lamp = 'coat'; try { r = dh0(sheets, a, b, t, warm); } finally { if (h) s.lamp = l; }
    if (h && !hero.down) { g.fillStyle = 'rgba(255,190,90,.9)'; if (hero.dir !== 1) g.fillRect(Math.round(hero.x), Math.round(hero.y) - 10, 1, 2); if (e37().got && !UP37.has(hero.dir)) armful37(Math.min(2, e37().run), Math.round(hero.x) + (hero.dir === 2 ? -4 : hero.dir === 3 ? 4 : 0), Math.round(hero.y) - 6 - (hero.moving ? Math.floor(hero.walk) % 2 : 0)); }
    return r; }; }
// the square and the hill path are busy with lamps on the night: the way in is the wall, the way out is the wall
for (const d of SCENES.wild.doors) if (d.to === 'haven') { const g0 = d.gate; d.gate = function () { const why = g0 && g0.call(this); if (why) return why; return ep5On() ? 'Two of them on the square, talking, with their lamps up. Not that way.' : null; }; }

function ep5Step37(dt) { const e = e37(); if (!e.done4) return;
  if (!e.night) { if (hour > 17.4) hour = 17.4; if (hour < 6.6) hour = 6.6; }
  else if (!e.dawn) { if (hour > 23.2 || hour < 20) hour = 21.4; }
  else if (hour > 9 || hour < 5) hour = 7;
  if (scene !== 'wild') return;
  if (!e.shut && calm37() && Math.hypot(hero.x - GATE17.x, hero.y - GATE17.y - 40) < 70) return shut37();
  guards37Step(dt); if (!calm37()) return;
  if (night5()) { if (e.got && e.run === 2 && !e.looked && inside5() && hero.y > 2792 && Math.abs(hero.x - GAP37.x) < 74) return kind37();
    if (e.got && hero.y > 2866 && Math.hypot(hero.x - CAMP37.x, (hero.y - CAMP37.y) * 1.2) < 58) return deliver37(); } }
function quest5_37() { const e = e37(); if (!e.shut) return 'Back up to the gate. Ask again.'; if (e.dawn) return 'There\'s something in the gap.';
  if (!e.night) return !e.met || !Object.keys(e.met).length ? 'Smoke, along the wall, east of the gate.' : metAll5() ? 'Sit with them till it\'s dark.' : 'Hear them all out.';
  if (e.got) return (scene === 'haven' || inHavenW(hero.x, hero.y)) ? 'Back out through the gap.' : 'To the fire.';
  return ['Through the gap. The cart by the bottom cottages.', 'Through the gap. A bottle on a step, in the lane.', 'Through the gap. Seed, under the big tree.'][Math.min(2, e.run || 0)]; }
window.__kr2 = {ev: s => eval(s)};
// the square's own night was a shade deeper than the ward's round it, so the join showed: lift it to match
haven37Over = (a, b, t, n) => { if (n < .3) return; const k = Math.min(1, (n - .3) / .5); g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = `rgb(${Math.round(11 * k)},${Math.round(16 * k)},${Math.round(8 * k)})`; g.fillRect(0, 0, 640, 600); g.restore(); };
// nobody minds a stall at ten at night
{ const dn0 = drawNpc; drawNpc = function (q, a, b, t) { if (night5()) return; return dn0(q, a, b, t); }; }
// ---- the bed at the ranch, once she's gone: he gets in, lies awake, and gets straight out again. Nothing asks him to.
INTERACT.house.push({x: 262, y: 118, r: 22, label: 'to lie down', badge: [276, 70], when: () => m2On() && !sleepOK13(),
  act() { const hx = hero.x, hy = hero.y; V37b.bed = ((V37b.bed || 0) + 1); runCut([{at: 0, dur: .35, during: k => { hero.z = Math.sin(k * Math.PI) * 9; hero.x = hx + (276 - hx) * k; hero.y = hy + (89 - hy) * k; hero.dir = 0; }}, {at: .4, fn: () => { hero.z = 0; v17Audio('dust'); }},
    {at: .6, dur: .8, during: k => { cardDim = k * .62; }}, {at: 1.6, fn: () => { say(['You lie on top of the covers with your boots on. The house ticks.', 'The other pillow\'s still flat on one side.', 'You count the boards in the ceiling. There are the same number as before.'][(V37b.bed - 1) % 3], 3); }},
    {at: 4.4, dur: .6, during: k => { cardDim = .62 * (1 - k); }}, {at: 5, dur: .35, during: k => { hero.z = Math.sin(k * Math.PI) * 9; hero.x = 276 + (hx - 276) * k; hero.y = 89 + (hy - 89) * k; }}, {at: 5.4, fn: () => { hero.z = 0; hero.x = hx; hero.y = hy; cardDim = 0; }}]); }});
for (const q of INTERACT.house) if (q.x === 262 && q.y === 118 && q.label === 'to look') { const w0 = q.when; q.when = () => !m2On() && w0(); }
