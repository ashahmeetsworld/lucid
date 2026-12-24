// =====================================================================================================================
// v0.17 · ACT 1 ON THE CLIMB (story17.js): the build spec (story/act1-build-spec-v1.md) with the checker's must-fixes
// (story/act1-spec-checker-r1.md). This file: shared state, the choice box, the journal (his own thoughts, never directions),
// Part A's changes (the bus, the empty farm, the token, the first one gone off, the stones held, the presence, the day-3 signs,
// the carry home, the voice and the token on the table, the keepsake). Parts B-E: haven17.js. Night: night17.js. Rooms: rooms17.js.
// Placeholder lines, role tags only, Australian spelling. Sound is off: every cue calls v17Audio(name) (a clean hook, silent).
// =====================================================================================================================
function v17Audio(name, x, y) { /* sound hook (sound is off for now): 'drip', 'dust', 'hum', 'wires', 'fire', 'bell', 'letterbox', 'growl' */ }
function S17() { if (!story.s17 || typeof story.s17 !== 'object') story.s17 = {}; return story.s17; }
function v17New() { story.s17 = {hd: 0, visit: 0, outings: 0, camps: 0, boards: 0, signs: 0, damT: 0, throws: 0, notes: 0, keep: null, told: null, lastRest: null, coinsLost: 0}; v17Reset(); }
function v17Load() { S17(); v17Reset(); }
Object.assign(ROLES, {bus: 'Bus woman', scav: 'Scavenger', post: 'Post rider', sergeant: 'Sergeant', chair: 'The Chair', carver: 'Wall carver', inn17: 'Innkeeper', watch: 'Watchman',
  kid17: 'Kid', kid17b: 'Kid', sweep17: 'Sweeper', shack: 'Shack keeper', small1: 'Little person', small2: 'Little person', small3: 'Little person', door17: 'A woman in a doorway',
  papermaker: 'Papermaker', clerk17: 'Booking clerk', fclerk: 'Ferry clerk', hguard: 'Harbour guard', witch: 'Witch', captain: 'Gate captain', grocer17: 'Grocer', guard17: 'Gate guard', guard17b: 'Gate guard', local: ''});
Object.assign(ITEMS, {
  token17: {name: 'Grandma\'s token', key: true, d: 'A worn brass disc stamped with her name. It lets an outlander through the haven gate for a day.'},
  tomatoes17: {name: 'Tomatoes from the bus', key: false, d: 'Out of the tins on the bus roof. Small, and very red. Grandma will pretend not to look.'},
  plum17: {name: 'A plum', key: false, d: 'From the grocer. One for the dog too.'},
  chit17: {name: 'Live-in chit', key: true, d: 'The grocer\'s mark: LIVE-IN HELP. The guards read it three times, every time.'},
  shawl17: {name: 'Grandma\'s shawl', key: true, keep: true, d: 'Keepsake. It still smells of the stove.'},
  hat17: {name: 'Grandpa\'s hat', key: true, keep: true, d: 'Keepsake. Off the scarecrow. Too big. You wear it anyway.'},
  collar17: {name: 'The collar', key: true, keep: true, d: 'Keepsake. You took it back off the stick. The tag is worn smooth.'},
  jar17: {name: 'The plum jar', key: true, keep: true, d: 'Keepsake. The grocer\'s, set aside for Grandma. "Tell her mine were better."'},
  whistle17: {name: 'The carved whistle', key: true, keep: true, d: 'Keepsake. A tiny dog on one side. It makes no sound you can hear.'},
  marble17: {name: 'A blue marble', key: false, d: 'Under the lookout cairn. It has a bubble in it like a held breath.'},
  hubcap17: {name: 'A hubcap', key: false, d: 'Out of the mall\'s drowned car park. Shiny side still shiny.'},
  mirror17: {name: 'A mirror shard', key: false, d: 'From a shop front in the mall. You can see one eye in it at a time.'},
  peaches17: {name: 'A tin of peaches', key: false, d: 'Out of a lean-to made of car doors. The label\'s gone. You\'re going on the shake.'},
  toycar17: {name: 'A toy car', key: false, d: 'Out of a half-buried car\'s glovebox. Red, one wheel missing. It still rolls, sort of.'},
  letter17: {name: 'A letter', key: true, d: 'For the empty cabin. The post rider asked you to save him the walk.'},
  photo17: {name: 'A photo corner', key: true, keep: true, d: 'Keepsake. A torn corner of a photo: somebody\'s hand on a gate. The ring on it looks like Grandma\'s.'},
  tag17: {name: 'The lineman\'s tag', key: true, d: 'Off the top of a dead pole. A number stamped in it. Nobody\'s number now.'},
  soldier17: {name: 'A tin soldier', key: true, keep: true, d: 'Keepsake. Out of the hedge. One arm up, like he\'s asking a question.'},
  chisel17: {name: 'The carver\'s chisel', key: true, d: 'She let you hold it, then said keep it. "I\'ve got six. Don\'t tell anyone."'},
  oil17: {name: 'Lamp oil', key: false, d: 'A small tin. Enough for a few nights.'},
  lantern17: {name: 'A lantern', key: true, d: 'Light to carry. Night things won\'t come into it.'},
  battery17: {name: 'An old battery', key: false, d: 'Out of a half-buried car. Heavy for its size.'},
  papers17: {name: 'Papers (made)', key: true, d: 'Beautiful. The witch says they wouldn\'t fool a goat.'}});
// ---- the choice box: a few lines, arrow keys and Enter (keycap badges only) -------------------------------------------------
let CH17 = null;
const ch17El = (() => { const st = document.createElement('style'); st.textContent = `#ch17{position:fixed;left:50%;bottom:16%;transform:translateX(-50%);min-width:320px;max-width:560px;background:#1c1622ee;border:2px solid #6a5a7a;border-radius:6px;padding:12px 16px;font:15px/1.5 'Trebuchet MS',sans-serif;color:#efe6da;z-index:40;display:none;box-shadow:0 4px 0 #0c0a10}
#ch17.on{display:block}#ch17 .q{color:#cbbfdc;margin-bottom:6px;font-size:14px}#ch17 .o{padding:2px 8px;border-radius:3px;color:#cfc6bc}#ch17 .o.sel{background:#4a3c5a;color:#fff4dc}#ch17 .o.off{color:#6e6676}
#ch17 .k{display:inline-block;border:1px solid #8a7a9a;border-bottom-width:3px;border-radius:3px;padding:0 5px;margin-left:6px;font-size:12px;color:#efe6da;background:#2a2232}`;
  document.head.appendChild(st); const d = document.createElement('div'); d.id = 'ch17'; document.body.appendChild(d); return d; })();
function choose17(q, opts, done) { CH17 = {q, opts, i: Math.max(0, opts.findIndex(o => !o.off)), done, t: 0}; ch17Sync(); ch17El.classList.add('on'); }
function ch17Sync() { if (!CH17) return; ch17El.innerHTML = (CH17.q ? `<div class="q">${CH17.q}</div>` : '') + CH17.opts.map((o, i) => `<div class="o${i === CH17.i ? ' sel' : ''}${o.off ? ' off' : ''}">${o.t}${i === CH17.i ? '<span class="k">Enter</span>' : ''}</div>`).join(''); }
let ch17Q = [];
addEventListener('keydown', e => { if (!CH17 || e.repeat) return; const c = e.code;
  if (c === 'ArrowUp' || c === 'KeyW') ch17Q.push(-1); else if (c === 'ArrowDown' || c === 'KeyS') ch17Q.push(1); else if (c === 'Enter' || c === 'NumpadEnter' || c === 'Space') ch17Q.push(0); });
function v17UiStep(rdt) {
  if (!CH17) { ch17Q.length = 0; return false; }
  CH17.t += rdt; const n = CH17.opts.length, mv = d => { let i = CH17.i; for (let k = 0; k < n; k++) { i = (i + d + n) % n; if (!CH17.opts[i].off) break; } CH17.i = i; ch17Sync(); };
  while (ch17Q.length) { const q = ch17Q.shift();
    if (q) mv(q); else if (CH17.t > .25) { const c = CH17; CH17 = null; ch17Q.length = 0; ch17El.classList.remove('on'); aWas = true; aTap = false; keys.a = false; c.done(c.opts[c.i], c.i); return true; } }
  aTap = false; return true;
}
// ---- the journal: his own thoughts, never directions -----------------------------------------------------------------------------
function questText() {
  const S = story, s = S17();
  if (!S.dogGone) {
    if (S.day === 1) {
      if (!S.talkedGran) return 'Grandma\'s out in the yard already.';
      if (choresLeft() > 0) return 'Chores before smoko.';
      if (!S.jam) return 'Done. Grandma will want to know.';
      if (!S.jamDone) return 'Plum jam for the woman in the bus.';
      if (!S.glimmer) return 'The light\'s going.';
      return 'Bed. Long day.';
    }
    if (S.day === 2) {
      if (!S.eggs) return 'Grandma\'s calling.';
      if (!S.hasDog && !S.home2 && !S.dogFire) return 'He\'ll want to come.';
      if (!S.haven1) return 'Eggs for the grocer. Don\'t let them keep the token.';
      if (S.chasing) return 'Where\'s he going?';
      if (!S.dungeon1Done) return S.chased ? 'He went down there. So am I.' : 'Home. Grandma will be waiting up.';
      if (!S.home2) return 'Home. It\'s late.';
      return 'Bed. Something was watching us. Wasn\'t it?';
    }
    if (!S.d3talk) return 'Grandma\'s calling.';
    if (!S.hasDog) return 'He\'ll want to come.';
    return 'A swim at the dam. He\'s earned it.';
  }
  if (!S.sawEmpty) return 'The porch lamp\'s on.';
  if (!S.called) return 'Grandma\'s not here.';
  if (!s.keep) return 'Grandma\'s not here. One thing from home.';
  if (!s.atGate) return 'Her token\'s on the table. It only opens one gate.';
  if (!s.vouched) return s.jobOn ? 'Crates off the cart. Then the plums.' : 'They won\'t let me in on a question.';
  if (!s.chair) return 'Somebody in that hall must know something.';
  if (!s.shedOK) return 'Nowhere to sleep.';
  if (!S.ranger) return s.joinNext ? 'Out the gate, he said. Morning.' : s.boards ? 'He\'s still out there, by the back wall.' : 'Somebody\'s camped outside the back wall.';
  if (!s.searched) return 'She has to have gone somewhere. People leave something.';
  if (!s.humGo) return s.outings < 2 ? 'They know me at the gate now. Shed lad.' : 'That hum. Nobody up here can sleep.';
  if (!S.d2room1 && !S.h2done) return 'The mound. He doesn\'t want to go in. Neither do I.';
  if (!S.h2done) return 'Water, dripping somewhere. Steady, like counting.';
  if (!s.carver) return 'Quiet, now. Too quiet, the shack keeper says.';
  if (!s.root) return 'We didn\'t choose it.';
  if (!s.chairQ) return 'She was down there. With her hand on it.';
  if (!items.has('jar17')) return 'The rolls are kept over the water.';
  if (!s.left) return 'He\'s waiting at the gate with his pack on.';
  if (!s.clerk) return 'East, then. He knows the road. Mostly.';
  if (!s.paper2) return 'Papers from my line. I haven\'t got a line.';
  if (!s.witch) return 'Something from under the square. Nobody else can get it.';
  if (!s.undercroft) return 'Down, then. She says she isn\'t lost.';
  if (!items.has('papers17')) return 'She said bring her something from down there. I did.';
  if (!s.landing) return 'Bad papers. The sea edge anyway.';
  return 'Across the water.';
}
// ---- Part A: the jam goes to the bus (the neighbour's farm is empty) ------------------------------------------------------------
GRAN_JAM.splice(0, GRAN_JAM.length, ['gran', 'Good lad. Look at that, done before smoko.'], ['gran', 'Now. Take this jar of plum jam out to the bus for me. You know the one.'],
  ['gran', 'West along the back track to the old highway. Not far. The dog knows it.'], ['gran', 'Be home before the light goes.']);
GRAN_D2.splice(0, GRAN_D2.length, ['gran', 'Morning, love. You were dead to the world.'], ['gran', 'Run these eggs up to the haven for me. Here, take my token too.'],
  ['gran', 'Show them the token at the gate. Don\'t let them keep it.'], ['gran', 'Take the dog. He knows that road better than you do.'],
  ['gran', 'And tell the grocer her tomatoes beat mine. She\'ll know I don\'t mean it.']);
GRAN_D3.splice(0, GRAN_D3.length, ['gran', 'No errands today. Take him down the dam for a swim. He\'s earned it, the old bugger.'], ['gran', 'Back for tea, mind. I\'m doing a roast.'],
  ['gran', 'He wants a proper bed before winter. We\'ll see to it.']);
GRAN_HOME2.splice(0, GRAN_HOME2.length, ['gran', 'There you are! I was about to come out with a lantern.'], ['gran', 'Look at the pair of you. Burrs to the knees.'],
  ['gran', '...He\'s favouring that back leg. What\'ve you two been into?'], ['boy', 'Nothing.'], ['gran', 'Mm. Nothing, is it.'], ['gran', 'I\'ll have my token back, ta. Bed. Both of you.']);
{ const f = FOLK.find(q => q.id === 'farmer'); if (f) f.when = () => false;                      // the neighbour's lines are retired: the farm is empty
  const i = INTERACT.wild.findIndex(q => q.label === 'to give the jam'); if (i >= 0) INTERACT.wild.splice(i, 1);
  for (const q of FOLK) if (q.kind === 'local') q.when = () => false; }                          // the mushroom local is retired (the little people live in the mall now)
const BUS = {x: 1384, y: 4442};
function npc17(id, sc, x, y, row, two, when, talk, opt = {}) {
  const f = folk(id, sc, x, y, row, [''], {face: opt.face || 1, r: opt.r}); f.sheet2 = !!two; f.when = when; if (opt.still !== false) f.still = true;
  INTERACT[sc] = INTERACT[sc] || []; INTERACT[sc].push({x: () => f.x, y: () => f.y + (opt.reach || 0), r: opt.r || 24, label: opt.label || 'to talk', badge: () => [f.x, f.y - 34], when, act() { f.hop = .2; talk(f); }});
  return f;
}
const busW = npc17('bus', 'wild', BUS.x, BUS.y, 7, false, () => true, f => {
  const S = story, s = S17();
  if (items.has('jam')) return say2([['bus', 'Plum? She knows I can\'t say no to plum.'], ['bus', 'Here. Off the roof. Tell her they\'re better than hers. She\'ll hate that.'],
    ['bus', 'You\'re Grandma\'s young one. Farm\'s empty, if you came past it. They got their papers in the end. Good luck to them.']], () => { beat('jamDone'); items.add('tomatoes17'); hour = Math.max(hour, 17.4); });
  if (S.dogGone && party.some(p => p.id === 'ranger') && !s.searched) return say2([['bus', 'Haven\'t seen her. Not since the jam.'], ['ranger', 'Nothing round here. Not a boot print. People don\'t go without leaving something.'],
    ['bus', 'She\'ll turn up. She\'s too stubborn not to. Eat that.']], () => { s.searched = true; saveGame('searched'); questSync(); });
  if (S.dogGone) return say2([['bus', ['Any word? No. Eat something, then.', 'I leave a plate out. For her. In case.', 'She\'ll turn up. Stubborn as a tin of nails, your gran.'][f.line++ % 3]]]);
  say2([['bus', ['Says where it\'s going. Never says it\'s getting there.', 'The help does the washing. Don\'t thank it. It gets embarrassed.', 'Tomatoes in tins. Sky for a roof. Fair trade, I reckon.'][f.line++ % 3]]]);
});
SPK.bus = () => [busW.x, busW.y, busW.y - 31];
// "the help": a small spirit who hangs her washing on the dead power line (nobody blinks)
const HELP17 = {x: 1364, y: 4214};
INTERACT.wild.push({x: 1352, y: 4080, r: 26, label: 'to look', badge: [1366, 4040], act() { say2([['boy', 'A sign to a town that isn\'t there. Then another name under it. That one isn\'t there either.']]); }});
INTERACT.wild.push({x: 1150, y: 4618, r: 24, label: 'to look', badge: [1150, 4586], act() { say2([['boy', 'A chain on the gate. Curtains drawn. Somebody swept the step before they went.']]); }});
// the wires sing at dawn (1.07); the lineman's tag (S06) at dawn too
INTERACT.wild.push({x: V17_POLES[2][0], y: V17_POLES[2][1] + 2, r: 22, label: 'to look', badge: [V17_POLES[2][0], V17_POLES[2][1] - 60], act() { const s = S17(), dawn = hour > 5 && hour < 7.6;
  if (dawn && !items.has('tag17')) return say2([['boy', 'The wires are singing. They aren\'t joined to anything.'], ['boy', 'You climb while it hums. At the top, a tag on the crossbar with a number stamped in it.']], () => { items.add('tag17'); v17Audio('wires'); saveGame('tag'); });
  if (dawn) return say2([['boy', 'The wires are singing again. Low, for a minute. Then they stop.']]);
  say2([['boy', 'A dead power line. The wires sag from pole to pole, joined to nothing.']]); }});
const V19N = {};
// v0.19 · the wrecks, and the short dead ends off the highway (each ends in something; look lines only, no prompts beyond the keycap)
INTERACT.wild.push({x: 1700, y: 4636, r: 30, label: 'to look', badge: [1700, 4590], act(n) { say2([['boy', ['A ute, on its side, nose in the dirt. The grass has come up through the tray like it was planted there.', 'One headlight still has its glass. It looks at you. You look back. Neither of you wins.'][(V19N.k = (V19N.k || 0) + 1) % 2]]]); }});
INTERACT.wild.push({x: 1590, y: 4306, r: 30, label: 'to look', badge: [1590, 4256], act() { say2([['boy', 'A sedan, sunk to the doors. A blanket over the windscreen. A pot on the roof with a spoon in it.'], ['boy', 'Somebody lives here. The door\'s hanging open, which out here means come in, or means they left in a hurry.']]); }});
INTERACT.wild.push({x: 1520, y: 3996, r: 26, label: 'to look', badge: [1520, 3940], act() { say2([['boy', 'The front half of a van. Nobody knows where the back half went. Maybe it\'s still driving.'], ['boy', 'Stripped: the tyre, a door panel, the mirrors. Somebody put a brick where the wheel was. Manners.']]); }});
INTERACT.wild.push({x: V19_ENDS.leanto[0], y: V19_ENDS.leanto[1] + 6, r: 26, label: 'to look', badge: [V19_ENDS.leanto[0], V19_ENDS.leanto[1] - 40], act() {
  if (!items.has('peaches17') && !S17().peach) return say2([['boy', 'A lean-to: three car doors and a blue tarp. All the doors are locked. There\'s nothing to lock.'], ['boy', 'Under the bedroll, a tin with no label. It sloshes. You\'ll find out.']], () => { items.add('peaches17'); S17().peach = true; saveGame('peaches'); });
  say2([['boy', ['The lean-to. Somebody\'s left the window of one door wound down. For the breeze.', 'A crate, a bedroll, three doors. Better than some houses. Most houses, now.'][(V19N.k = (V19N.k || 0) + 1) % 2]]]); }});
INTERACT.wild.push({x: V19_ENDS.tyres[0], y: V19_ENDS.tyres[1] + 4, r: 24, label: 'to look', badge: [V19_ENDS.tyres[0], V19_ENDS.tyres[1] - 70], act() {
  say2([['boy', 'A lookout: five tyres, a crate on top, a rag for a flag.'], ['boy', 'From up there you can see the ranch roof, the bus, and the old road going on north without anyone on it.']]); }});
INTERACT.wild.push({x: V19_ENDS.shrine[0], y: V19_ENDS.shrine[1] + 4, r: 24, label: 'to look', badge: [V19_ENDS.shrine[0], V19_ENDS.shrine[1] - 36], act() {
  say2([['boy', ['A shelf of old-world things: a telly, a red phone, a pink bird on one leg. Candle stubs in front of all of them.', 'The phone\'s cord goes into the grass and stops. Somebody still lights the candles.', 'You don\'t take anything. It feels like that\'s the rule.'][(V19N.k = (V19N.k || 0) + 1) % 3]]]); }});
// v0.19 · the dog leads on both errands: the jam to the bus (day 1) and the eggs to the haven (day 2). He trots well ahead along
// the way, stops at each fork and looks back till you catch up, then turns and goes on (no arrows, no text: just him)
const LEAD_JAM = polyOf([[1990, 4932], [1880, 4930], [1760, 4900], [1620, 4860], [1480, 4820], [1452, 4808], [1440, 4740], [1420, 4640], [1370, 4520], [1330, 4430], [1360, 4428], [1384, 4436]]);
const LEAD_JAM_STOPS = [[1452, 4808, 'fork'], [1384, 4436, 'end']].map(([x, y, k]) => ({x, y, k, s: polyProj(LEAD_JAM, x, y).s}));
function v19Lead(dt, hd, R, stops, tag) {
  if (!dogLeading() || scene !== 'wild') return false;
  if (lead.scene !== tag) { lead.scene = tag; lead.s = polyProj(R, dogC.x, dogC.y).s; lead.st = 'go'; lead.t = 0; lead.stop = 0; const hs = polyProj(R, hero.x, hero.y).s; while (lead.stop < stops.length - 1 && stops[lead.stop].s < hs + 10) lead.stop++; }
  lead.t += dt; lead.bk += dt; lead.bang = Math.max(0, lead.bang - dt);
  const hp = polyProj(R, hero.x, hero.y);
  while (lead.stop < stops.length - 1 && hp.s > stops[lead.stop].s + 24) lead.stop++;
  const next = stops[Math.min(lead.stop, stops.length - 1)], ds = polyProj(R, dogC.x, dogC.y); lead.s = ds.d < 30 ? ds.s : lead.s;
  if (hp.d > 140 && lead.st !== 'fetch') { lead.st = 'fetch'; lead.t = 0; }
  if (lead.st === 'fetch') {                         // he's wandered off the way: the dog comes for him, then looks back toward the road
    if (hp.d < 80) { lead.st = 'go'; lead.s = polyProj(R, dogC.x, dogC.y).s; }
    else { const toR = polyPt(R, hp.s), side = hero.x > toR[0] ? -1 : 1; dogC.tx = hero.x + side * 20; dogC.ty = hero.y + 4;
      if (hd < 40) { dogC.face = toR[0] > dogC.x ? 1 : -1; if (lead.bk > 2.4) woof(); }
      dogC.st = 'lead'; return true; } }
  const [nx, ny] = polyPt(R, next.s);
  if (lead.st === 'wait') {                          // at the fork: sit facing him (looking back), tail going; when he's close, a woof and on
    dogC.tx = nx + 6; dogC.ty = ny + 6; dogC.face = hero.x > dogC.x ? 1 : -1;
    if (Math.hypot(hero.x - nx, hero.y - ny) < 56) { if (next.k !== 'end') { woof(); lead.st = 'go'; lead.stop++; lead.t = 0; dogC.face = polyPt(R, next.s + 40)[0] > dogC.x ? 1 : -1; } }
    else if (lead.bk > 3.4) woof();
    dogC.st = 'lead'; return true; }
  // go: trot well ahead along the way (up to ~110 px), glancing back if he lags; stop at the next fork
  const ahead = lead.s - hp.s;
  if (ahead > 120) { const p = polyPt(R, lead.s); dogC.tx = p[0]; dogC.ty = p[1] + 4; dogC.face = hero.x > dogC.x ? 1 : -1; if (lead.bk > 4) woof(); }
  else { const p = polyPt(R, Math.min(lead.s + 40, next.s, hp.s + 110)); dogC.tx = p[0] + 3; dogC.ty = p[1] + 4; }
  if (lead.s >= next.s - 8 && Math.hypot(dogC.x - nx, dogC.y - ny) < 18) { lead.st = 'wait'; lead.bk = 2.8; }
  dogC.st = 'lead'; return true;
}
// the half-wild hen (S01): she won't be caught twice in a row; at night she pecks
const HEN17 = {x: 1010, y: 4830, n: 0};
INTERACT.wild.push({x: () => HEN17.x, y: () => HEN17.y, r: 20, label: 'to catch the hen', badge: () => [HEN17.x, HEN17.y - 16], when: () => !S17().hen, act() { const s = S17(); HEN17.n++;
  if (chNight() > .5) return say2([['boy', 'She pecks you. Hard. Fair enough, it\'s the middle of the night.']]);
  if (HEN17.n < 3) { HEN17.x += (Math.random() - .5) * 60; HEN17.y += (Math.random() - .3) * 30; puff(HEN17.x, HEN17.y - 6, 0, -20, 'rgba(246,242,226,A)', 0, 0, .5, 2); return say('She\'s off into the reeds. Not this time.', 2.2); }
  s.hen = true; invAdd('coin', 2); say2([['boy', 'Got her. She left eggs in the reeds all along. They\'ll sell.']], () => saveGame('hen')); }});
// the tin soldier in the hedge (S04)
INTERACT.wild.push({x: 1760, y: 4846, r: 18, label: 'to look', badge: [1760, 4820], when: () => !items.has('soldier17'), act() { say2([['boy', 'Something glints in the hedge. A tin soldier, one arm up, like he\'s asking a question.']], () => { items.add('soldier17'); saveGame('soldier'); }); }});
// the well that answers (S05): three pebbles; at night it drops one back up
INTERACT.wild.push({x: 2200, y: 1612, r: 22, label: 'to look', badge: [2200, 1572], act() { const s = S17(); s.well = (s.well || 0) + 1;
  if (s.well < 3) return say2([['boy', 'You drop a pebble. A long time later: plink.']]);
  if (chNight() > .5 && !s.wellBack) { s.wellBack = true; invAdd('coin', 1); return say2([['boy', 'You wait. Something comes back up the shaft and lands at your feet: a pebble with a hole in it.'], ['boy', 'Lucky, they say. You pocket it. And a coin that came up with it.']], () => saveGame('well')); }
  say2([['boy', 'Three pebbles down. The well keeps them. For now.']]); }});
// ---- the first one gone off (1.09): the scavenger by the upturned car, day 2 on the road north ---------------------------------------
const SCAV = {x: 2470, y: 3784, hp: 5, st: 'idle', t: 0, face: 1, vx: 0, vy: 0, flash: 0, on: false, done: false};
const scavF = npc17('scav', 'wild', SCAV.x, SCAV.y, 4, true, () => !SCAV.on, f => {
  const s = S17();
  if (!story.haven1 && !s.scavDone) return;
  if (items.has('hubcap17') && !s.scavCap) return say2([['scav', 'A hubcap! Off the mall? That\'s a good one. That\'s a GOOD one.'], ['scav', 'Here. Parts for parts. And I\'ll keep an eye out for a better lamp for you.']], () => { items.delete('hubcap17'); s.scavCap = true; invAdd('coin', 4); saveGame('scav'); });
  say2([['scav', ['...Was I shouting? Sorry. Long week.', 'Strip a bit more every week. Car doesn\'t mind. Car\'s past minding.', story.dogGone ? 'You\'ve got a good arm on you.' : 'You\'ve got a good arm on you. And that dog. Tell him sorry from me.', story.dogGone ? 'No dog today? ...Oh. Oh, mate.' : 'Back to it.'][f.line++ % 4]]]);
}, {face: -1});
function scavStep(dt) {
  const s = S17();
  if (!SCAV.on) { if (!s.scavDone && story.day === 2 && story.eggs && !story.haven1 && scene === 'wild' && !cut && !convo && Math.hypot(hero.x - SCAV.x, hero.y - SCAV.y) < 150) {
      SCAV.on = true; SCAV.hp = 5; SCAV.st = 'notice'; SCAV.t = 1.2; hearts = HMAX; dogC.bark = 1; say2([['scav', 'OI! That\'s MINE. All of it\'s MINE.'], ['boy', 'His face has gone grey. Like ash. Like he\'s not in there.']]); }
    return; }
  if (convo || cut) return;
  SCAV.t -= dt; SCAV.flash = Math.max(0, SCAV.flash - dt); const dx = hero.x - SCAV.x, dy = hero.y - SCAV.y, d = Math.hypot(dx, dy) || 1; SCAV.face = dx > 0 ? 1 : -1;
  const mv = (vx, vy) => { const nx = SCAV.x + vx * dt, ny = SCAV.y + vy * dt; if (!wlBlock(nx | 0, ny | 0)) { SCAV.x = nx; SCAV.y = ny; } };
  if (SCAV.st === 'notice') { if (d > 34) mv(dx / d * 36, dy / d * 36); if (SCAV.t <= 0 && d < 60) { SCAV.st = 'wind'; SCAV.t = .7; kcHint17('dodge'); } }
  else if (SCAV.st === 'wind') { if (SCAV.t <= 0) { SCAV.st = 'lunge'; SCAV.t = .32; SCAV.vx = dx / d * 170; SCAV.vy = dy / d * 120; } }
  else if (SCAV.st === 'lunge') { mv(SCAV.vx, SCAV.vy); if (d < 13 && !hero.dodge) hurtHero(SCAV.x, SCAV.y); if (SCAV.t <= 0) { SCAV.st = 'open'; SCAV.t = 1.0; } }
  else if (SCAV.st === 'open' || SCAV.st === 'hurt') { if (SCAV.t <= 0) { SCAV.st = 'notice'; SCAV.t = .9 + Math.random() * .6; } }
  // the dog wades in beside you: a nip now and then (he fights on his own)
  if (dogC.on && Math.random() < dt * .45 && SCAV.st !== 'lunge') { dogC.x += (SCAV.x - dogC.x) * .5; dogC.y += (SCAV.y + 4 - dogC.y) * .5; dogC.bark = .4; scavHit(1, dogC.x, dogC.y, true); }
  if (hero.punch && !hero.hitDone) { const P = punchPose(); if (P.live && Math.hypot(P.fx - SCAV.x, P.fy - (SCAV.y - 14)) < 16) { hero.hitDone = true; scavHit(hero.move === 'heavy' || hero.move === 'kick' ? 2 : 1, hero.x, hero.y); } }
  if (hero.down) { hero.down = 0; hearts = HMAX; hero.inv = 2; SCAV.st = 'notice'; SCAV.t = 2; SCAV.x += Math.sign(SCAV.x - hero.x) * 40; say('You\'re on your back in the dirt. Up. He\'s still coming.', 2.6); }
}
function scavHit(n, fx, fy, dog) {
  if (!SCAV.on) return; SCAV.hp -= n; SCAV.flash = .15; const a = Math.atan2(SCAV.y - fy, SCAV.x - fx); SCAV.x += Math.cos(a) * (dog ? 4 : 10); SCAV.y += Math.sin(a) * (dog ? 2 : 5);
  for (let i = 0; i < 10; i++) puff(SCAV.x, SCAV.y - 16, (Math.random() - .5) * 60, -Math.random() * 40, 'rgba(150,150,156,A)', 0, 0, .7, 2);   // the grey knocked off him
  if (!dog) { SCAV.st = 'hurt'; SCAV.t = .35; hitstop = .06; }
  if (SCAV.hp <= 0) { SCAV.on = false; const s = S17(); s.scavDone = true; scavF.x = SCAV.x; scavF.y = SCAV.y; for (let i = 0; i < 24; i++) puff(SCAV.x, SCAV.y - 14, (Math.random() - .5) * 80, -Math.random() * 60, 'rgba(200,200,206,A)', 0, 0, 1, 2);
    say2([['scav', '...'], ['scav', '...Was I shouting? Sorry. Long week.'], ['scav', 'Your dog\'s got a bite on him. Fair enough. I had it coming.']], () => { hearts = HMAX; saveGame('scav'); }); }
}
function scavItem(out, a, b, t) {
  if (!SCAV.on) return; const f = scavF; f.x = SCAV.x; f.y = SCAV.y; f.face = SCAV.face;
  out.push({x: SCAV.x, y: SCAV.y, hw: 6, hh: 30, d: () => { const lift = SCAV.st === 'wind' ? -2 : 0; g.save(); g.filter = `grayscale(.85) brightness(${SCAV.flash > 0 ? 1.8 : .92})`; const y0 = f.y; f.y += lift; drawFolk(f, a, b, t); f.y = y0; g.restore();
    if (SCAV.st === 'wind') drawBang(Math.round(SCAV.x), Math.round(SCAV.y) - 40, 1);
    if (Math.random() < .2) puff(SCAV.x + (Math.random() - .5) * 10, SCAV.y - 20, 0, -12, 'rgba(140,140,146,A)', 0, 0, .6, 1); }});
}
// a keycap badge the first two times (chores14's way), never a sentence
function kcHint17(k) { if (typeof cuNew === 'function' && cuNew(k)) { const key = {dodge: 'Shift', punch: 'Space', heavy: 'Space', pass: 'E'}[k] || k; kcShow(key, hero.x, hero.y - 34, k === 'heavy'); } }
// the post rider passes (day 2): a letter for the empty cabin (S20)
const postF = npc17('post', 'wild', 2380, 2930, 3, true, () => story.day >= 2 && hour > 7 && hour < 17, f => { const s = S17();
  if (!s.letter && !items.has('letter17')) return say2([['post', 'Nobody\'s home. Never is. I keep bringing them.'], ['post', 'Save me the walk? The cabin up the trail. Just pop it in the box.']], () => { items.add('letter17'); s.letterGot = true; saveGame('post'); });
  say2([['post', ['Every week. Same box. Same nobody.', 'Wind\'s from the hill today. Means rain. Means nothing.', 'You took it? Good lad. Ta.'][f.line++ % 3]]]); });
INTERACT.wild.push({x: 1356, y: 2232, r: 20, label: 'to post the letter', badge: [1356, 2200], when: () => items.has('letter17'), act() { const s = S17();
  say2([['boy', 'The letterbox is stuffed. Your letter goes in on top of the others.'], ['boy', 'On the step, under a stone: the torn corner of a photo. Somebody\'s hand on a gate. The ring on it looks like Grandma\'s.']], () => { items.delete('letter17'); items.add('photo17'); s.letter = true; saveGame('letter'); }); }});
// the ledge lookout (1.11) and its cairn (S11)
INTERACT.wild.push({x: 2062, y: 3462, r: 24, label: 'to look', badge: [2062, 3430], act() { const s = S17();
  if (!s.cairn) return say2([['boy', 'You can see the next step up from here. And the one above that, if you squint.'], ['boy', 'A white tower far off on the heath. Smoke over the south forest.'],
    ['boy', 'You add a stone to the cairn. Under the bottom stone, something blue: a marble with a bubble in it.']], () => { s.cairn = true; items.add('marble17'); saveGame('cairn'); });
  say2([['boy', 'Your stone\'s still on the cairn. The whole Climb from one bench.']]); }});
// ---- the stones (1.13): the hand stays on the mark only while you hold on; let go and it breaks a beat later anyway ---------------------
runeNo = function () { if (denyT13 > 0) return; denyT13 = 2.5; say2([['boy', 'Old stones in a ring. Nobody\'s been here in a long time.']]); };
{ const i = INTERACT.circle.findIndex(q => q.label === 'to grab the dog'); if (i >= 0) INTERACT.circle[i].act = function () {
    say2([['boy', 'He\'s up on his hind legs at the big stone, scrabbling at the marks on it.'], ['boy', 'You grab his collar and haul. Your other hand goes flat on the stone.']], () => { HOLD17.on = true; HOLD17.t = 0; HOLD17.off = 0; HOLD17.held = 0; }); }; }
const HOLD17 = {on: false, t: 0, off: 0, held: 0};
function holdStep(dt) {   // returns true: he stands still with his hand on the stone
  if (!HOLD17.on) return false; HOLD17.t += dt; hero.dir = 0;
  if (keys.a) { HOLD17.held += dt; HOLD17.off = 0; } else HOLD17.off += dt;
  if (Math.random() < dt * 8 * (keys.a ? 1 : .2)) puff(MONO[0] + (Math.random() - .5) * 10, MONO[1] - 14 - Math.random() * 10, 0, -10, 'rgba(180,220,255,A)', 0, 0, .5, 1);
  if (HOLD17.held > 2.4 || HOLD17.off > 1.1 || HOLD17.t > 9) { HOLD17.on = false; S17().held = HOLD17.held > 2.4;
    breakRune(); chase.on = false; beat('chased'); dogC.on = true; dogC.st = 'heel'; setTimeout(() => say2([['boy', S17().held ? 'It\'s warm now. It wasn\'t.' : 'You pulled away. It broke anyway. It\'s warm now.']]), 900); }
  return true;
}
// ---- the presence (owner's call): after the first three spirits are calm, something darker starts watching; it grows until the dam ---------
const PRES = {on: false, x: 0, y: 0, a: 0, t: 0, sc: null};
function presShow(x, y, sc, dur) { PRES.on = true; PRES.x = x; PRES.y = y; PRES.sc = sc; PRES.t = dur || 6; PRES.a = 0; }
function presStep(dt) {
  if (!PRES.on) return; PRES.t -= dt; const d = Math.hypot(hero.x - PRES.x, hero.y - PRES.y);
  PRES.a = PRES.t < 1 || d < 110 ? Math.max(0, PRES.a - dt * 1.8) : Math.min(.85, PRES.a + dt * .6);   // look at it and it isn't there
  if (PRES.t <= 0 && PRES.a <= 0) PRES.on = false;
}
function presDraw(n) {
  if (!PRES.on || PRES.sc !== scene || PRES.a <= 0) return; const x = Math.round(PRES.x), y = Math.round(PRES.y), k = PRES.a * (.8 + .2 * Math.sin(anim * 3));
  g.globalAlpha = k * .5; g.fillStyle = '#140e22'; g.beginPath(); g.ellipse(x, y + 1, 7, 2, 0, 0, 7); g.fill();
  g.globalAlpha = k; for (let j = 0; j < 30; j++) { const w = j < 6 ? 3 + j * .6 : j < 22 ? 6 : 6 - (j - 22) * .4, wob = Math.round(Math.sin(anim * 2 + j * .4) * .6); g.fillStyle = j < 2 ? '#3a2e54' : '#1e1630'; g.fillRect(x - Math.round(w) + wob, y - 30 + j, Math.round(w) * 2, 1); }
  g.fillStyle = `rgba(220,200,255,${(k * .9).toFixed(2)})`; g.fillRect(x - 3, y - 25, 1, 1); g.fillRect(x + 2, y - 25, 1, 1);
  g.globalAlpha = 1;
}
// ---- day 3 (1.17): the long way down and the small signs; the trigger is sitting (or 4-6 throws), 3 minutes, and two signs seen ------
const SIGNS17 = {t: 0, next: 30, lean: 0, stare: 0, sat: false};
INTERACT.wild.push({x: DAM.edge[0] - 20, y: DAM.edge[1] + 10, r: 18, label: 'to sit on the bank', badge: [DAM.edge[0] - 20, DAM.edge[1] - 18], when: () => story.day === 3 && story.d3talk && !story.ambush && dogC.on,
  act() { SIGNS17.sat = true; say2([['boy', 'You sit on the bank. He comes and lies down, head on your boot, favouring the back leg.']]); }});
function signStep(dt) {
  const S = story, s = S17(); if (!(S.day === 3 && S.d3talk && !S.ambush && dogC.on && (scene === 'wild')) || cut || convo) return;
  if (Math.hypot(hero.x - DAM.x, hero.y - DAM.y) > 700) return;
  s.damT = (s.damT || 0) + dt; SIGNS17.t += dt; SIGNS17.lean = Math.max(0, SIGNS17.lean - dt);
  if (SIGNS17.stare > 0) { SIGNS17.stare -= dt; dogC.face = 1; }
  if (SIGNS17.t > SIGNS17.next) { SIGNS17.t = 0; SIGNS17.next = 34 + Math.random() * 18; const k = s.signs = (s.signs || 0) + 1;
    if (k === 1) { SIGNS17.stare = 4; say('He stops dead and stares at the treeline.', 3); }
    else if (k === 2) { dogC.bark = 1.6; dogC.face = 1; v17Audio('growl'); }
    else if (k === 3) { SIGNS17.lean = 4; }
    else if (k === 4) { presShow(DAM.x + 330, DAM.y - 150, 'wild', 5); }
    else SIGNS17.next = 999; }
  const throws = (dam.n || 0);
  if (((SIGNS17.sat) || throws >= 4) && s.damT > 180 && s.signs >= 2) ambStart();
}
// ---- the dam fight (1.18): the arena shrinks in the last wave (reeds and fence close in); the spirits sink back into the reeds -----------
function ambShrink() { return amb.stage >= 3 && !amb.fin ? Math.max(.62, 1 - amb.wt * .06) : 1; }
// ---- the carry home (1.19): played, slow, no prompts; then the card, then the grave ----------------------------------------------------
const CARRY = {on: false};
function carryStart() { CARRY.on = true; story.carry17 = true; scene = 'wild'; hero.x = AMB.x - 40; hero.y = AMB.y + 30; hero.dir = 1; unstick(); uiSync(); fit(); snapCam(); spirits = spiritsD1; FIRE_ = DG_.fire;
  blackout = 0; vignette = .35; cardDim = 0; document.body.classList.remove('carding'); hour = 18.2; }
function carryItem(out, a, b, t) { if (!CARRY.on || scene !== 'wild') return; out.push({x: hero.x, y: hero.y + .3, hw: 8, hh: 30, d: () => { drawDogC(a, b, t, hero.x + 1, hero.y - 9, 7, hero.dir === 2); }}); }
function carryEnd() {
  CARRY.on = false; story.carry17 = false; hero.dir = 3;
  runCut([{at: 0, fn: () => { document.body.classList.add('carding'); }}, {at: 0, dur: 1.4, during: k => { blackout = k; }},
    {at: 1.6, fn: () => { cardText = 'You carried him home.'; beat('dogGone'); hour = 18.9; scene = 'out'; hero.x = GRAVE[0] - 20; hero.y = GRAVE[1] + 4; unstick(); uiSync(); fit(); snapCam(); }},
    {at: 5.2, fn: () => { cardText = ''; }}, {at: 5.6, dur: 1.8, during: k => { blackout = 1 - k; }},
    {at: 7.6, fn: () => { blackout = 0; vignette = 0; document.body.classList.remove('carding'); say('A small mound by the kennel. His collar on the stick.', 3.6); }}]);
}
// the grave: Enter, and two words
INTERACT.out.push({x: () => GRAVE[0], y: () => GRAVE[1], r: 18, label: 'to look', badge: () => [GRAVE[0], GRAVE[1] - 20], when: () => !!story.dogGone && !S17().graveSaid, act() { S17().graveSaid = true; say2([['boy', 'Good boy.']]); }});
// ---- the empty house (1.20), the voice (1.21), the token on the table, the keepsake (1.22) ------------------------------------------
emptyBeat = function () { say2([['boy', 'Grandma?'], ['boy', 'Her shawl on the hook. Her boots by the door. The kettle\'s cold.'], ['boy', 'The roast on the bench, done up and never put in. She was going to put it in at four.']], () => beat('empty')); };
dreamBeat = function () {
  runCut([{at: 0, fn: () => { talkClose(); sayEl && sayEl.classList.remove('on'); document.body.classList.add('carding'); }}, {at: 0, dur: 1.6, during: k => { cardDim = k; }},
    {at: .9, fn: () => { hour = 23.2; }}, {at: 2.2, fn: () => { cardText = '...still awake?'; }}, {at: 5.4, fn: () => { cardText = ''; }},
    {at: 6.6, fn: () => { cardText = 'Me neither.'; }}, {at: 9.6, fn: () => { cardText = ''; }},
    {at: 10.9, fn: () => { hour = 6.9; beat('called'); }}, {at: 10.5, dur: .4, during: k => { blackout = k; }},
    {at: 11.0, dur: 1.8, during: k => { blackout = 1 - k; cardDim = 1 - k; if (k > .5) document.body.classList.remove('carding'); }},
    {at: 12.9, fn: () => { blackout = 0; cardDim = 0; document.body.classList.remove('carding'); say('Morning. Still empty. Her token is on the table where she left it.', 3.8); }}]);
};
INTERACT.house.push({x: 196, y: 150, r: 34, label: 'to take one thing', badge: [196, 120], when: () => !!story.called && !S17().keep, act() {
  choose17('One thing from home.', [{t: 'Grandma\'s shawl', k: 'shawl17'}, {t: 'Grandpa\'s hat, off the scarecrow', k: 'hat17'}, {t: 'His collar, off the stick', k: 'collar17'}],
    o => { const s = S17(); s.keep = o.k; items.add(o.k); items.add('token17'); say2([['boy', o.k === 'shawl17' ? 'You fold her shawl into the satchel. And her token, off the table.' : o.k === 'hat17' ? 'Grandpa\'s hat. Too big. And her token, off the table.' : 'His collar. And her token, off the table.']], () => saveGame('keep')); }); }});
// ---- beats, hooks ------------------------------------------------------------------------------------------------------------------
function beat17(id) {
  const S = story, s = S17();
  if (id === 'eggs') items.add('token17');
  if (id === 'haven1') { invAdd('coin', 6); items.add('plum17'); }
  if (id === 'home2') { items.delete('token17'); s.presHome = true; }
  if (id === 'jamDone') s.jamBus = true;
  if (id === 'chased') s.stones = true;
}
function v17Reset() { SCAV.on = false; HOLD17.on = false; PRES.on = false; CARRY.on = false; SIGNS17.t = 0; SIGNS17.next = 30; SIGNS17.sat = false; CH17 = null; ch17El.classList.remove('on');
  if (typeof v17ResetB === 'function') v17ResetB(); if (typeof nightReset === 'function') nightReset(); }
function v17Step(dt) {   // per frame in the outlands (from wlStep13)
  scavStep(dt); presStep(dt); signStep(dt);
  const S = story, s = S17();
  // the presence after the spirit wood: at the wood's edge as he comes out, then once more on day 3's way down
  if (S.dungeon1Done && !s.pres1 && scene === 'wild' && Math.hypot(hero.x - WL_CIRC_C[0], hero.y - WL_CIRC_C[1]) < 520) { s.pres1 = true; presShow(hero.x + 230, hero.y - 120, 'wild', 7); }
  if (S.day === 3 && S.d3talk && !s.pres3 && scene === 'wild' && hero.y < 4600) { s.pres3 = true; presShow(hero.x + 260, hero.y - 160, 'wild', 6); }
  if (CARRY.on) { hero.punch = 0; if (Math.hypot(hero.x - (WL_HOLES.ranch.x + 448), hero.y - WL_HOLES.ranch.y) < 60 || hero.y > WL_HOLES.ranch.y - 6) carryEnd(); }
  if (typeof v17StepB === 'function') v17StepB(dt);
  if (typeof nightStep === 'function') nightStep(dt);
  if (typeof stubStep === 'function') stubStep(dt);
}
function v17Frozen(dt) { if (typeof v17Every === 'function') v17Every(dt); kcTipStep(dt); ambCalmStep(dt); return holdStep(dt); }      // from storyUpdate: true while a held moment plays
function v17WildItems(items_, a, b, t, n) { scavItem(items_, a, b, t); carryItem(items_, a, b, t);
  items_.push({x: PRES.x, y: PRES.y, hw: 6, hh: 30, d: () => presDraw(n)});
  if (!S17().hen) items_.push({x: HEN17.x, y: HEN17.y, hw: 4, hh: 8, d: () => wlSprAt('hen', HEN17.x, HEN17.y, a, b, t, Math.sin(anim * .7 + 1) > 0)});
  items_.push({x: HELP17.x, y: HELP17.y, hw: 4, hh: 14, d: () => helpDraw(n)});
  if (typeof v17WildItemsB === 'function') v17WildItemsB(items_, a, b, t, n);
  if (typeof nightItems === 'function') nightItems(items_, a, b, t, n);
}
function helpDraw(n) {   // the bus woman's help: a small pale spirit pegging washing on the dead wire
  const x = HELP17.x + Math.round(Math.sin(anim * .6) * 10), y = HELP17.y - 18 + Math.round(Math.sin(anim * 2.2) * 1.5);
  glow(x, y - 4, 8, 'rgba(220,240,255,A)', .25 + .2 * n);
  g.fillStyle = '#eaf4fa'; g.fillRect(x - 2, y - 7, 5, 6); g.fillRect(x - 1, y - 8, 3, 1); g.fillStyle = '#b8cce0'; g.fillRect(x - 2, y - 2, 1, 2); g.fillRect(x + 2, y - 2, 1, 2); g.fillStyle = '#3a3c5a'; g.fillRect(x - 1, y - 5, 1, 1); g.fillRect(x + 1, y - 5, 1, 1);
}
// the line of washing (between the last two poles by the bus) and the dead wires, drawn over the ground
function v17Over(n, cx, cy) {
  const P = V17_POLES; g.lineWidth = 1;
  for (let i = 0; i < P.length - 1; i++) { const [x0, y0] = P[i], [x1, y1] = P[i + 1]; if (Math.max(x0, x1) < cx - 40 || Math.min(x0, x1) > cx + W + 40 || Math.max(y0, y1) < cy - 80 || Math.min(y0, y1) > cy + H + 80) continue;
    for (const off of [-9, 0, 9]) { if (i === 6 && off === 9) continue;                         // one wire down
      const ax = x0 + off, ay = y0 - 54, bx = x1 + off, by = y1 - 54, N = Math.ceil(Math.hypot(bx - ax, by - ay) / 2), sag = 7 + Math.abs(off) * .2;
      const hum = hour > 5 && hour < 7.6 ? Math.sin(anim * 30 + i) * .6 : 0;
      for (let k = 0; k <= N; k++) { const u = k / N; g.fillStyle = n > .5 ? 'rgba(150,150,190,.55)' : 'rgba(58,52,70,.8)'; g.fillRect(Math.round(ax + (bx - ax) * u), Math.round(ay + (by - ay) * u + Math.sin(u * Math.PI) * sag + hum * Math.sin(u * Math.PI)), 1, 1); } } }
  // washing on the line by the bus: pegged on the first span
  { const [x0, y0] = P[3], [x1, y1] = P[4]; if (Math.abs(x0 - cx - W / 2) < W && Math.abs(y0 - cy - H / 2) < H) { const cols = ['#e8e0d0', '#e89aa8', '#a8c8e8', '#e8c860', '#f0f0f0'];
      for (let k = 1; k < 5; k++) { const u = k / 5.2, x = Math.round(x0 - 9 + (x1 - x0) * u), y = Math.round(y0 - 54 + (y1 - y0) * u + Math.sin(u * Math.PI) * 7) + 1, sw = Math.round(Math.sin(anim * 1.5 + k) * 1);
        g.fillStyle = cols[k % 5]; g.fillRect(x + sw, y, 4, 5 + (k % 2) * 2); g.fillStyle = 'rgba(40,30,50,.35)'; g.fillRect(x + sw + 3, y, 1, 5 + (k % 2) * 2); } } }
  // the falls: foam running down the faces (live), spray at the foot
  for (const c of V17_CL || []) { if (c.dir !== 'h' || c.hi !== 'n') continue; const u0 = Math.max(0, cx - c.a0 - 4), u1 = Math.min(c.ST.length - 1, cx + W - c.a0 + 4);
    for (let u = u0; u <= u1; u += 1) { if (c.ST[u] !== 2 || (u + c.a0) % 3) continue; const x = c.a0 + u, e = c.E[u], fh = c.F[u]; if (e > cy + H + 10 || e + fh < cy - 10) continue;
      for (let k = 0; k < 3; k++) { const ph = ((anim * 1.6 + wlH(x, k, 251)) % 1), y = e + 2 + ph * (fh - 4); g.fillStyle = `rgba(240,255,250,${(.8 - ph * .4).toFixed(2)})`; g.fillRect(x, Math.round(y), 1, 2); }
      if (Math.random() < .05) puff(x, e + fh + 1, (Math.random() - .5) * 20, -10, 'rgba(230,250,250,A)', 0, 0, .5, 1); } }
  if (SIGNS17.lean > 0) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = `rgba(60,40,90,${(.12 * Math.min(1, SIGNS17.lean)).toFixed(3)})`; g.fillRect(0, 0, W, H); g.setTransform(1, 0, 0, 1, -cx, -cy); }
  ambReeds(n);
  if (typeof nightOver === 'function') nightOver(n, cx, cy);
  if (typeof v17OverB === 'function') v17OverB(n, cx, cy);
}
function sceneEntered17(from) {
  const S = story, s = S17();
  if (scene === 'out' && from === 'wild' && CARRY.on) carryEnd();
  if (typeof sceneEnteredB === 'function') sceneEnteredB(from);
}
function v17OutItems(out, a, b, t) {   // the ranch yard (a locked keeper: only live things are added, never paint over it)
  const S = story, s = S17();
  if (S.day === 2 && S.home2 && !s.presYard) { s.presYard = true; PRES.on = true; PRES.sc = 'out'; PRES.x = 452; PRES.y = 46; PRES.t = 5; PRES.a = 0; }
  if (PRES.on && PRES.sc === 'out') out.push({x: PRES.x, y: PRES.y, hw: 6, hh: 30, d: () => presDraw(.5)});
}
function v17Hooks() { return {S17, get CH17() { return CH17; }, choose17, SCAV, HOLD17, PRES, SIGNS17, CARRY, carryStart, BUS, v17Lv, v17CliffAt, get V17_CL() { return V17_CL || v17Build(); }, v17Block, questText,
  get X17() { return {RNG17, JOB17, NIGHT17, CAMP17, STALK, ROOMS17, R17, SHEDX, GATE17, STALL17, LANDING17, WITCH17, SMALL17, HALL17, ROOT17, rangerTalk, gateScene, shedSleep, boardTalk, makeCamp, mallTrade, endCard17, v17GateOpen, nightFall, dayNo, inWard, grocerTalk, chairTalk, rootScene, lightAt, sortPlums, kidTalk, gateTalk, crawlOK, boardDue}; }}; }
function v17Hud() { return SCAV.on || (typeof nightHud === 'function' && nightHud()); }

// ---- no "press X" text anywhere: the old text tips become keycap badges (the key, and whether to hold it), shown a few seconds -------
const KC17 = {key: null, hold: false, t: 0};
tip = function (id, html, dur = 4.2) { if (hints['tip_' + id]) return; hints['tip_' + id] = true; const m = /<b>([^<]+)<\/b>/.exec(html || ''); if (!m) return;
  KC17.key = m[1]; KC17.hold = /^\s*hold/i.test(html) || /hold <b>/i.test(html); KC17.t = Math.min(dur, 3.6); };
function kcTipStep(dt) { if (KC17.t > 0) { KC17.t -= dt; kcShow(KC17.key, hero.x, hero.y - 34, KC17.hold); } }
// ---- the dam (A5): calmed, they sink back into the reeds; the last wave's ground closes in (reeds and fence) -------------------------------
function ambCalmStep(dt) {
  if (scene !== 'ambush') return;
  for (const sp of spirits) { if (sp.state !== 'calm') continue;
    if (!sp.sink17) { sp.sink17 = 1; if (!S17().sinkSaid) { S17().sinkSaid = true; say('Calmed, it sinks back into the reeds.', 2.4); } }
    const dx = sp.x - AMB.x, dy = sp.y - AMB.y, d = Math.hypot(dx, dy) || 1; if (((dx) / 130) ** 2 + ((dy) / 86) ** 2 < 1.4) { sp.x += dx / d * 26 * dt; sp.y += dy / d * 16 * dt; } }
}
function ambReeds(n) {   // drawn over the ground in the ambush: a ring of reeds at the shrinking edge
  if (scene !== 'ambush' || typeof ambShrink !== 'function') return; const k = ambShrink(); if (k >= .999) return;
  for (let a = 0; a < 6.28; a += .09) { const x = Math.round(AMB.x + Math.cos(a) * 124 * k), y = Math.round(AMB.y + 6 + Math.sin(a) * 80 * k), h = 7 + Math.round(wlH(x, y, 7) * 5), sw = Math.round(Math.sin(anim * 2 + a * 3));
    g.fillStyle = n > .5 ? '#2a3a40' : '#3e5a30'; g.fillRect(x, y - h, 1, h); g.fillRect(x + 2 + sw, y - h + 2, 1, h - 2); g.fillStyle = n > .5 ? '#5a6a70' : '#7a9a4a'; g.fillRect(x + sw, y - h, 1, 2); }
}
