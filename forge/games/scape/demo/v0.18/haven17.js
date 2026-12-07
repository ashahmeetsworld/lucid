// =====================================================================================================================
// v0.17 · THE FIRST HAVEN, AND THE ROAD WITH THE RANGER (haven17.js): Parts B-E of story/act1-build-spec-v1.md.
// B: the gate turns him away (1.23), the grocer vouches him in as live-in help (1.24, must-fix B1: the chit), the Chair and the
// form (1.25), no bed (1.26), petals (1.27), the haven at night (1.28), two nights of talk through the shed's boards (1.29; B2).
// C: the search west (at the bus, story17), the first night out (night17.js), camps (C1: the dad line moves to camp one), the dawn
// stalk (1.33), the swallowed mall (1.34), coming back (1.35, the haven remembers), the hum (1.36).
// D: the mound's visual cues (every cue also calls v17Audio). E: quiet (1.40), the wall carver at dawn (1.41), the root under the
// hall (1.42; E1 "down in the Hollow"; E3 the bulge grows from the first shed night), the Chair's question (1.43), leaving (1.44).
// =====================================================================================================================
Object.assign(ITEMS, {drawing17: {name: 'A kid\'s drawing', key: true, keep: true, d: 'Keepsake. You, as "the outlander", very tall, with a stick. They gave you a dog in it.'},
  pie17: {name: 'A pie', key: false, d: 'Somebody left it on the crate. Nobody says who.'}});
const GATE17 = {x: 2422, y: 800, arch: [2390, 2454], post: [3188, 3246]};
const STALL17 = {x: 2318, y: 878, drop: [2318, 894], crates: [[2250, 902], [2262, 914], [2240, 918]]};
const CAMP_BACK = {x: 2972, y: 70, fire: [2992, 74]};
const inWard = (x, y) => scene === 'wild' ? inHavenW(x, y) : ['haven', 'hall17', 'office17', 'shed17', 'root17', 'cafe', 'store', 'library', 'inn'].includes(scene);
function v17GateOpen() { const S = story, s = S17();
  if (s.vouched) return true;                                                          // the live-in chit (B1): live-in help sleeps inside
  if (!S.dogGone) return S.day === 2 && (items.has('token17') || S.haven1) && hour > 5 && hour < 18.6;
  return false; }
function v17GateBlock(x, y) {                                                          // from wlBlock: shut means shut from the outside only
  if (scene !== 'wild' || hero.y < 800 || v17GateOpen()) return false;
  return y > 782 && y < 806 && ((x > GATE17.arch[0] && x < GATE17.arch[1]) || (x > GATE17.post[0] && x < GATE17.post[1]));
}
// ---- the gate guards: the old cheerful pair retire; these two read papers ---------------------------------------------------------
for (const id of ['guard', 'guard2']) { const f = FOLK.find(q => q.id === id); if (f) f.when = () => false; }
let gateSaidT = 0;
const guardA = npc17('guard17', 'wild', 2378, 822, 0, true, () => true, f => gateTalk(f, 0));
const guardB = npc17('guard17b', 'wild', 2468, 822, 1, true, () => true, f => gateTalk(f, 1), {face: -1});
SPK.sergeant = SPK.guard17b;
function gateTalk(f, who) {
  const S = story, s = S17(), me = who ? 'guard17b' : 'guard17';
  if (s.vouched) {
    if (items.has('mirror17') && !s.mirrorGiven && who === 0) return say2([['boy', 'You hold up the mirror shard.'], ['guard17', '...What\'s that for.'], ['guard17', '...Oh. Oh, that\'s my face, is it. That\'s my STERN face?'],
      ['guard17', 'Hang on. Hang on. ...Better? Don\'t answer. Here, for your trouble. Don\'t tell Dez.']], () => { items.delete('mirror17'); s.mirrorGiven = true; invAdd('coin', 2); saveGame('mirror'); });
    if (S.h2done) return say2([[me, ['Morning, shed lad. Slept like a log. You?', 'Go on through. Don\'t even need to see it.', 'Quiet, isn\'t it. Lovely.'][f.line++ % 3]]]);
    if (s.outings > 0) return say2([[me, ['Shed lad. In you go. Don\'t tell Dez.', 'Back again? Grocer\'s been asking.', 'Hum kept me up. You hear it, out there?'][f.line++ % 3]]]);
    return say2([[me, ['Live-in help. ...Live-in help. ...Live. In. Help. Fine.', 'Still reading it. Give us a minute.', 'Grocer\'s, is it. Hm.'][f.line++ % 3]]]);
  }
  if (!S.dogGone) { if (S.day === 2 && items.has('token17') && hour < 18.6) return say2([[me, !S.haven1 && !f.tok18 ? (f.tok18 = 1, 'Token. ...This is a token. It\'s a token, Dez.') : ['Morning, egg lad. Token? Go on, then.', 'Grandma\'s eggs. Best on the hill.'][f.line++ % 2]]]);
    if (hour >= 18.6 || hour < 5) return say2([[me, 'Bell\'s gone. Back out by the bell, outland. Morning.']]);
    return say2([[me, ['Haven business only. Token or papers.', 'No papers, no gate. Nothing personal.'][f.line++ % 2]]]); }
  if (!s.atGate) return gateScene();
  return say2([[me, ['Can\'t let you in on a question.', 'Still no papers? Still no.', 'Stop looking at me like that.'][f.line++ % 3]]]);
}
// ---- 1.23 Gone for help: the token's hers, and she isn't with him; the young man with the bow turned away at the same gate -------------
const RNG17 = {st: 'off', t: 0, tx: 0, ty: 0};
function rngAt(x, y, dir) { rangerNpc.x = x; rangerNpc.y = y; rangerNpc.dir = dir == null ? rangerNpc.dir : dir; }
function gateScene() {
  const s = S17(); s.atGate = true; RNG17.st = 'gate'; rngAt(2508, 846, 2);
  say2([['guard17', 'Token\'s hers. Where\'s she?'], ['boy', 'That\'s what I\'m asking.'], ['guard17', 'Can\'t let you in on a question.'],
    ['boy', 'Beside you at the gate, a young man with a bow and a sack of old things. They\'re turning him away too.'],
    ['sergeant', 'No name on the wall, no business on this side of it.'], ['boy', 'He doesn\'t argue. He doesn\'t look at you. He goes.']],
    () => { RNG17.st = 'leave'; RNG17.t = 0; questSync(); saveGame('gate'); });
}
// ---- 1.24 Vouched in: the grocer's gate stall, three crates and a sort; the live-in chit (B1) ----------------------------------------
const grocer = npc17('grocer17', 'wild', STALL17.x + 2, STALL17.y - 9, 6, true, () => hour > 5.5 && hour < 19.5, f => grocerTalk(f), {face: -1});
const JOB17 = {crate: -1, done: 0, sort: 0};
function grocerTalk(f) {
  const S = story, s = S17();
  if (items.has('tomatoes17') && !s.tomGiven && (!S.dogGone || s.vouched)) return say2([['boy', 'You hand over the tomatoes from the bus.'], ['grocer17', 'From HER? From the bus?'], ['grocer17', '...Hm.'], ['grocer17', 'They\'re good. Don\'t tell her I said. Don\'t tell either of them.']],
    () => { items.delete('tomatoes17'); s.tomGiven = true; invAdd('coin', 1); saveGame('tom'); });
  if (!S.dogGone) return say2([['grocer17', ['Egg lad! Tell your gran mine are better.', 'Plums, love? Ask your gran. She knows I\'m dearer.'][f.line++ % 2]]]);
  if (!s.atGate) return say2([['grocer17', 'You\'re up early, love. Where\'s your gran?']]);
  if (!s.jobOn && !s.vouched) return say2([['grocer17', 'I saw that. At the gate.'], ['grocer17', 'He\'s mine. He carries. Don\'t you, love?'], ['guard17', '...Yours, is he.'], ['grocer17', 'Mine. Crates off the cart. Then the plums want sorting.']],
    () => { s.jobOn = true; questSync(); });
  if (!s.vouched && JOB17.done < 3) return say2([['grocer17', ['Three off the cart. Mind your back.', 'Lift with the legs, love. The legs.'][f.line++ % 2]]]);
  if (!s.vouched && !s.sorted) return sortPlums(0);
  if (!s.vouched) return say2([['grocer17', 'There. You work, they let you in. That\'s the whole trick of this place.'], ['grocer17', 'Here. My mark. LIVE-IN HELP. You live in, now. Sort of.'], ['guard17', 'Live-in help. ...Live-in help. ...Live. In. Help.'], ['guard17', 'Fine.']],
    () => { s.vouched = true; items.add('chit17'); invAdd('coin', 3); questSync(); saveGame('vouched'); });
  if (!s.chair) return say2([['grocer17', ['The hall, love. Up the top. Somebody in there writes everything down.', 'Ask at the hall. They\'ll give you a form. They love a form.'][f.line++ % 2]]]);
  if (!s.shedOK) return say2([['grocer17', s.innNo ? 'Inn won\'t have you? No papers, no bed. That\'s them.' : 'Inn won\'t have you without papers. Don\'t bother asking. Well. Ask, if you like.'],
    ['grocer17', 'There\'s the shed. Back of the yard, against the wall. Mind the stakes. Don\'t mind the cat.']], () => { s.shedOK = true; questSync(); saveGame('shed'); });
  if (s.chairQ && !s.left && !items.has('jar17')) return say2([['grocer17', 'Going, then. I can see it on you.'], ['grocer17', 'Here. I had it put by for your gran.'], ['grocer17', 'For when you find her. Tell her mine were better.']],
    () => { items.add('jar17'); questSync(); saveGame('jar'); });
  if (S.h2done) return say2([['grocer17', ['Slept like a baby. Funny. Didn\'t know I wasn\'t.', 'Petals going grey at the edges. Never seen that.', 'Have a plum. Have two.'][f.line++ % 3]]]);
  if (S.ranger) return say2([['grocer17', ['Is he eating? He doesn\'t look like he\'s eating.', 'Take him a plum. Don\'t say it\'s from me.', 'The hum\'s worse at night. Can\'t hear myself think.'][f.line++ % 3]]]);
  say2([['grocer17', ['Sleep all right? The cat likes you. The cat doesn\'t like anybody.', 'Sweepers are paying, if you want coins. Petals everywhere.', 'Form\'s in the tray, is it. It\'ll be in the tray a while.'][f.line++ % 3]]]);
}
function sortPlums(i) {
  const P = [['A plum, split at the stem.', 1], ['A plum, a bit soft. Fine for jam.', 0], ['A plum with a bird\'s peck in it.', 1]];
  if (i >= P.length) { S17().sorted = true; return grocerTalk(grocer); }
  choose17(P[i][0], [{t: 'Good pile'}, {t: 'Split pile'}], (o, k) => { if (k !== P[i][1]) say(i === 1 ? 'She moves it back without a word.' : 'She moves it over without a word.', 2); sortPlums(i + 1); });
}
// the crates: off the cart, onto the stall (he carries one at a time, a bit slower)
for (let k = 0; k < 3; k++) INTERACT.wild.push({x: STALL17.crates[k][0], y: STALL17.crates[k][1], r: 16, label: 'to carry', badge: [STALL17.crates[k][0], STALL17.crates[k][1] - 20],
  when: () => S17().jobOn && !S17().vouched && JOB17.crate < 0 && JOB17.done <= k && !(JOB17.got || {})[k], act() { JOB17.crate = k; (JOB17.got = JOB17.got || {})[k] = 1; }});
INTERACT.wild.push({x: STALL17.drop[0], y: STALL17.drop[1], r: 18, label: 'to set it down', badge: [STALL17.drop[0], STALL17.drop[1] - 26], when: () => JOB17.crate >= 0,
  act() { JOB17.crate = -1; JOB17.done++; puff(STALL17.drop[0], STALL17.drop[1] - 4, 0, -10, 'rgba(220,200,160,A)', 0, 0, .5, 2); if (JOB17.done === 3) say2([['grocer17', 'That\'s the lot. Now the plums.']]); }});
// ---- the haven ward: sweeper, kids, the watchman at night, the woman in a doorway; petal drifts --------------------------------------
const PILES17 = [[2820, 610], [2930, 700], [3060, 640], [2790, 740]];
const sweeper = npc17('sweep17', 'wild', 2870, 660, 5, false, () => !!S17().vouched && hour > 6 && hour < 18.6, f => { const s = S17();
  if ((s.swept || 0) >= 3 && s.sweptHd !== s.hd) return say2([['sweep17', 'That\'ll do for today. Here.']], () => { s.sweptHd = s.hd; invAdd('coin', 2); s.swept = 0; saveGame('sweep'); });
  say2([['sweep17', story.h2done ? ['Grey at the edges now. Look at that. Grey.', 'Sweep all you like. More tomorrow.'][f.line++ % 2] : ['Never in my life. Never in my mum\'s.', 'Three nights back it started. Out of season. All at once.', 'Grab a broom, love. Coin a pile.'][f.line++ % 3]]]); });
const PILE17 = {};
PILES17.forEach(([x, y], i) => INTERACT.wild.push({x, y, r: 16, label: 'to sweep', badge: [x, y - 16], when: () => !!S17().vouched && PILE17[i] !== S17().hd && S17().sweptHd !== S17().hd,
  act() { const s = S17(); PILE17[i] = s.hd; s.swept = (s.swept || 0) + 1; for (let k = 0; k < 10; k++) puff(x + (Math.random() - .5) * 14, y - 2, (Math.random() - .5) * 40, -10, 'rgba(250,210,225,A)', 0, 0, .7, 1); }}));
const kidA = npc17('kid17', 'wild', 3040, 300, 8, false, () => !!S17().vouched && hour > 7 && hour < 18, f => kidTalk(f));
const kidB = npc17('kid17b', 'wild', 3072, 312, 9, true, () => !!S17().vouched && hour > 7 && hour < 18, f => kidTalk(f), {face: -1});
function kidTalk(f) { const s = S17();
  if (items.has('toycar17') && !s.kids) return say2([['boy', 'You hold out the toy car from the buried car\'s glovebox.'], ['kid17', '...It\'s only got three wheels.'], ['kid17b', 'It still goes. Look. It still goes!'],
    ['kid17', 'Fine. You can be the outlander. You\'re good at it.'], ['kid17b', 'I drew you. Here. You\'re the tall one.']], () => { items.delete('toycar17'); items.add('drawing17'); s.kids = true; saveGame('kids'); });
  if (s.kids) return say2([[f.id, ['Outlander! Outlander\'s coming! Hide the grain!', 'You have to knock and say "Can I come in?" And we say no. That\'s the game.', 'Again! Do it again!'][f.line++ % 3]]]);
  say2([[f.id, ['We\'re playing families. You can\'t play. You haven\'t got one.', 'Mine\'s carved on the well rim. Where\'s yours?', 'Go away, outlander. That\'s not a game. That\'s just true.'][f.line++ % 3]]]); }
const watch17 = npc17('watch', 'wild', 2470, 772, 10, true, () => chNight() > .55 && !!S17().vouched, f => say2([['watch', ['Wasn\'t asleep. Was listening. For trouble.', 'Nothing gets past. ...What? No. Wide awake.', 'Something on my shoulder? No there isn\'t.'][f.line++ % 3]]]));
const door17 = npc17('door17', 'wild', 2860, 470, 7, false, () => chNight() > .55 && !!S17().vouched && !story.h2done, f => say2([['door17', ['Hear that? Old folks said you could hear that mound from here once.', 'Can\'t sleep. Nobody can. Look at us all, stood in doorways.'][f.line++ % 2]]]));
// ---- the town hall: the haven's hall doors open on the foyer once he's vouched in (else the old lines) --------------------------------
function v17HallDoor() { const s = S17(); if (!s.vouched) return false; go({to: 'hall17', at: A.hall17.entry, dir: 1}); return true; }
INTERACT.hall17.push({x: HALL17.board[0] + 16, y: 78, r: 22, label: 'to read', badge: [HALL17.board[0] + 16, HALL17.board[1] - 4], act() { const s = S17(); const t = noticeToday(); s.noticeSeen = s.hd; s.notices = Math.max(s.notices || 0, s.hd + 1);
  say2([['boy', t]]); }});
function noticeToday() { const s = S17(), S = story;
  if (s.chairQ) return 'Today\'s notice is a blank page, pinned very straight.';
  if (S.h2done) return '"THE HUM HAS STOPPED. AS EXPECTED. — THE CHAIR."';
  if ((s.hd || 0) >= 2) return '"THE HUM IS WEATHER. — THE CHAIR."';
  if ((s.hd || 0) === 1) return '"BREAD MARKS ARE TO BE SHOWN AT THE OVEN. — THE CHAIR." Under it: "THE BLOSSOM IS SEASONAL."';
  return '"THE BLOSSOM IS SEASONAL. — THE CHAIR."'; }
INTERACT.hall17.push({x: 150, y: 76, r: 24, label: 'to look', badge: [150, 34], act() { const s = S17();
  if (s.carver) return say2([['boy', 'Up close: the old scratch, deep and careful, a whole branch gone.'], ['boy', 'And under it the small one. Lighter. Rougher. Not old.']]);
  say2([['boy', 'Names. Hundreds of names, carved in branches. Families, all the way back.'], ['boy', 'One branch has been scratched out. Under it, a smaller scratch.']]); }});
// the wall carver at dawn: S12 early (watch a birth carved, hold the chisel), 1.41 after the mound
const carverHere = () => hour > 4.8 && hour < 8.6;
const carver = npc17('carver', 'hall17', 196, 80, 6, false, () => carverHere(), f => { const S = story, s = S17();
  if (S.h2done && !s.carver) return say2([['carver', 'Early, aren\'t you. New baby on the hill. Takes a steady hand, first light.'], ['boy', 'The scratched one. Whose was it?'],
    ['carver', '...'], ['carver', 'Nobody chooses to come off the wall, love.'], ['carver', 'A name scratched like that is a family struck off. Sent out.'],
    ['carver', 'I ran my thumb over that name when I was a girl. Before it went.'], ['carver', 'That one\'s old. That one underneath, I don\'t know. That one\'s not old.'], ['carver', 'Don\'t tell the Chair I said.']],
    () => { s.carver = true; questSync(); saveGame('carver'); });
  if (!items.has('chisel17')) return say2([['carver', 'Shh. New one. Born last night, up by the well.'], ['carver', 'Here. Hold it like that. No, like that. ...There. You\'ve a hand for it.'], ['carver', 'Keep it. I\'ve got six. Don\'t tell anyone.']],
    () => { items.add('chisel17'); s.metCarver = true; saveGame('chisel'); });
  say2([['carver', ['Tap, tap. First light\'s the only light for it.', 'Every name on here, I\'ve touched. Every one.', 'You\'re up early again.'][f.line++ % 3]]]); }, {r: 26});
// ---- 1.25 the Chair, and the form (a dialogue box: three fields, page two greyed) ----------------------------------------------------
const chairF = npc17('chair', 'office17', 104, 98, 1, true, () => true, f => chairTalk(f), {r: 28});
function chairTalk(f) { const s = S17(), S = story;
  if (!s.chair) return say2([['chair', 'Come in, come in. Sit. No, stand, it\'s quicker.'], ['boy', 'My grandma\'s gone. From the ranch. She\'s just gone.'],
    ['chair', 'Your grandmother chose the outlands, dear. Her people always were independent.'], ['boy', 'She didn\'t choose anything.'], ['chair', 'We don\'t send anyone past the wall. You understand.'], ['chair', 'Fill this in. Leave page two.']],
    () => choose17('MISSING PERSON · page one of three<br>Name: her name, in your best writing.<br>Last seen: the ranch, the third evening.', [{t: 'Sign page one'}, {t: 'Page two: papers of your line', off: true}, {t: 'Page three: for the office', off: true}],
      () => say2([['chair', 'Lovely. Into the tray.'], ['chair', 'Come back once it\'s been seen.']], () => { s.chair = true; questSync(); saveGame('form'); })));
  if (s.root && !s.chairQ) return say2([['chair', 'Close the door.'], ['chair', 'Where were you, the second evening?']], () => choose17('', [{t: 'At the old stones. The dog went in. I went after him.', k: 'told'}, {t: 'Home. In bed.', k: 'lied'}],
    o => { s.told = o.k; say2([['chair', '...Yes. Well.'], ['chair', 'The wall\'s a copy. The rolls are kept over the water.'], ['chair', 'The ferry wants papers, dear. From your line.'], ['chair', 'I\'d like you to go now. I\'m sorry. I would.']],
      () => { s.chairQ = true; questSync(); saveGame('chair'); }); }));
  if (s.chairQ) return say2([['chair', ['...', 'Please.'][f.line++ % 2]]]);
  say2([['chair', ['It\'s in the tray, dear.', 'These things take the time they take.', 'Have you eaten? You should eat.'][f.line++ % 3]]]);
}
INTERACT.office17.push({x: 137, y: 108, r: 18, label: 'to look', badge: [137, 72], act() { say2([['boy', S17().chair ? 'Your form, on top of the pile in the tray. Page two, blank.' : 'A wire tray. Forms, very square, very many.']]); }});
// ---- 1.26 the inn wants papers ------------------------------------------------------------------------------------------------------
const innF = FOLK.find(q => q.id === 'innkeeper'), INN_L0 = innF ? innF.lines : null;
function innStep() { if (!innF) return; const s = S17();
  if (s.chair && !s.shedOK && !s.innNo) { if (innF.lines !== INN_L1) { innF.lines = INN_L1; innF._l = innF.line; } else if (innF.line !== innF._l) { s.innNo = true; questSync(); } }
  else if (innF.lines === INN_L1) innF.lines = INN_L0; }
const INN_L1 = ['Name? ...Papers? ...Sorry, love.'];
// ---- the shed: the cot (save + sleep + a haven day), the loose boards, the root, the cat, the pie ------------------------------------
INTERACT.shed17.push({x: 114, y: 124, r: 22, label: () => shedNight() ? 'to sleep' : 'to rest', badge: [114, 92], act() { if (shedNight()) return shedSleep(); S17().lastRest = {sc: 'shed17', x: 114, y: 126}; saveGame('cot');
  say('You lie on the cot a minute. The cat doesn\'t move. Saved.', 2.6); }});
const shedNight = () => hour >= 18 || hour < 4.5;
INTERACT.shed17.push({x: 206, y: 74, r: 18, label: 'to listen', badge: [206, 40], when: () => shedNight() && boardDue(), act() { boardTalk(() => {}); }});
INTERACT.shed17.push({x: 206, y: 74, r: 18, label: 'to look', badge: [206, 40], when: () => !(shedNight() && boardDue()), act() { say2([['boy', 'One board in the back wall swings if you push it. Outside: the dark, and the wall\'s foot.']]); }});
INTERACT.shed17.push({x: 207, y: 130, r: 14, label: 'to pat the cat', badge: [207, 112], act() { say2([['boy', ['The cat opens one eye. Closes it.', 'A purr like a cart on gravel.', 'She lets you. Once.'][(S17().cat = (S17().cat || 0) + 1) % 3]]]); }});
INTERACT.shed17.push({x: 153, y: 98, r: 16, label: 'to eat', badge: [153, 70], when: () => !!S17().pie && !S17().pieAte, act() { const s = S17(); s.pieAte = true; s.pie = false; hearts = HMAX; say2([['boy', 'Somebody left a pie on the crate. Still warm. No note.']]); }});
INTERACT.shed17.push({x: 118, y: 140, r: 14, label: () => crawlOK() ? 'to climb down' : 'to look', badge: [118, 118], when: () => !!story.h2done, act() {
  if (crawlOK()) return go({to: 'root17', at: A.root17.entry, dir: 3});
  say2([['boy', S17().root ? 'The split in the floor. Cold air comes up it. You don\'t go down again.' : 'The root\'s broken the boards. Cold air comes up. Dark down there.']]); }});
const crawlOK = () => !!S17().carver && !S17().root && shedNight();
function boardDue() { const s = S17(); return !!s.atGate && s.boardHd !== s.hd && (!story.ranger ? (s.boards || 0) < 2 : true); }
function boardTalk(done) {
  const s = S17(), S = story; s.boardHd = s.hd; v17Audio('fire');
  if (!S.ranger && !s.boards) return say2([['boy', 'Through the loose board: a small fire, right under the wall.'], ['ranger', 'Easy. I heard you before you got to the boards.'], ['boy', 'You were at the gate.'], ['ranger', 'So were you.'],
    ['ranger', 'Nobody\'s name on any wall, out here. You get used to it. Mostly.'], ['boy', 'My dog died.'], ['ranger', '...'], ['ranger', 'Yeah.']], () => { s.boards = 1; questSync(); done(); });
  if (!S.ranger) return say2([['ranger', 'Still in there?'], ['boy', 'Still here.'], ['ranger', 'Grocer feed you?'], ['boy', 'Plums.'], ['ranger', 'Could be worse.'], ['ranger', 'Your gran. You looking, or waiting?'],
    ['boy', '...Looking.'], ['ranger', 'Out the gate, then. Morning.']], () => { s.boards = 2; s.joinNext = true; questSync(); done(); });
  campTalk(done, true);
}
// one exchange per night, shared by the shed boards and the camps (C1: the dad line is camp one's)
const CAMPQ = [
  [['ranger', 'You sleep. I don\'t, much.'], ['boy', 'Did your dad?'], ['ranger', 'Dad held a post out east. For them. Then he didn\'t.'], ['ranger', '...Not much. Not after.']],
  [['boy', 'He\'s got a map out, on his knee. Crosses all over it.'], ['ranger', 'Every one I\'ve stripped. Cross means nothing left.'], ['boy', 'There\'s a lot of crosses.'], ['ranger', 'There\'s a lot of nothing left.']],
  [['ranger', 'Your gran. What\'s she like?'], ['boy', 'Bossy. Makes jam. Makes me do chores before smoko.'], ['ranger', '...Sounds all right.']],
  [['ranger', 'That hum. You hear it?'], ['boy', 'Yeah.'], ['ranger', 'Didn\'t used to. Not like that.']],
  [['boy', 'He pokes the fire. Doesn\'t say anything. That\'s all right too.']]];
function campTalk(done, boards) { const s = S17(); const L = CAMPQ[Math.min(s.camps || 0, CAMPQ.length - 1)]; s.camps = (s.camps || 0) + 1; say2(L, done); }
function shedSleep() {
  const s = S17(), S = story;
  const night1423 = !!s.carver && !s.root && S.h2done;                                   // 1.42: the cot creaks; he wakes in the dark, the floor open
  const after = () => runCut([
    {at: 0, fn: () => { talkClose(); sayEl && sayEl.classList.remove('on'); document.body.classList.add('carding'); }}, {at: 0, dur: 1.2, during: k => { cardDim = k; }},
    {at: 1.4, fn: () => { cardText = night1423 ? 'The cot creaks. Then a crack, under you, like a branch.' : s.hd < 1 ? 'Tomato stakes. A cat. The wall at your back.' : S.h2done ? 'Quiet. The whole haven, asleep.' : 'Through the wall, faint: the hum.'; }},
    {at: 4.2, fn: () => { cardText = ''; if (night1423) { hour = 23.6; } else { hour = 6.2; s.hd = (s.hd || 0) + 1; if (S.h2done && !s.pieSeen) { s.pie = true; s.pieSeen = true; } } s.lastRest = {sc: 'shed17', x: 114, y: 126}; hearts = HMAX; }},
    {at: 4.4, dur: 1.4, during: k => { cardDim = 1 - k; if (k > .5) document.body.classList.remove('carding'); }},
    {at: 6.0, fn: () => { cardDim = 0; document.body.classList.remove('carding'); saveGame('sleep'); questSync();
      say(night1423 ? 'Dark. The split in the floor\'s wider. A light, far down it.' : S.h2done && s.carver ? 'Morning.' : S.h2done ? 'First light. A tapping, over at the hall.' : s.joinNext && !S.ranger ? 'Morning. Out the gate, he said.' : 'Morning. Petals under the door again.', 3.6); }}]);
  if (boardDue()) boardTalk(after); else after();
}
// ---- 1.29 the Ranger: at the gate the morning after the second night; he never comes inside; outside, he walks with you -----------------
function rangerTalk() { const s = S17(), S = story;
  if (!S.ranger && s.joinNext) return say2([['ranger', 'Morning.'], ['ranger', 'I\'ll walk with you. It\'s just... worse alone.']], () => { RNG17.st = 'off'; beat('ranger'); s.outT = 0; questSync(); saveGame('ranger'); setTimeout(() => kcHint17('pass'), 600); });
  if (!S.ranger) return say2([['ranger', s.boards ? 'Boards are easier. Go back in.' : '(He doesn\'t look up from the fire.) Gate\'s round the front.']]);
  if (s.chairQ && items.has('jar17') && !s.left) return say2([['boy', 'His pack\'s already on.'], ['ranger', 'East, then. I know the road. Mostly.']], () => { s.left = true; RNG17.st = 'off'; questSync(); saveGame('left'); });
  say2([['ranger', ['Go on. I\'ll be here.', 'Not going in there. They\'d only make me fill in a form.', 'Grocer slipped me a plum. Don\'t tell her I ate it.'][(s.rl = (s.rl || 0) + 1) % 3]]]);
}
INTERACT.wild.push({x: () => rangerNpc.x, y: () => rangerNpc.y + 2, r: 24, label: 'to talk', badge: () => [rangerNpc.x, rangerNpc.y - 36], when: () => RNG17.st === 'camp' || RNG17.st === 'wait', act: rangerTalk});
function rangerStep(dt) {
  const s = S17(), S = story, n = chNight();
  if (RNG17.st === 'leave') { RNG17.t += dt; rangerNpc.x += 30 * dt; rangerNpc.dir = 3; if (RNG17.t > 3.2) { RNG17.st = 'camp'; rngAt(CAMP_BACK.x, CAMP_BACK.y, 0); } return; }
  if (!S.ranger) { if (!s.atGate) { RNG17.st = 'off'; return; }
    const wait = s.joinNext && n < .5; if (wait && RNG17.st !== 'wait') { RNG17.st = 'wait'; rngAt(2492, 868, 0); } else if (!wait && RNG17.st !== 'camp') { RNG17.st = 'camp'; rngAt(CAMP_BACK.x, CAMP_BACK.y, 0); } return; }
  // joined: he leaves the party at the gate and waits; back out, he falls in again (a day's outing counts once you've been out a while)
  const p = party.find(q => q.id === 'ranger'), inside = inWard(hero.x, hero.y) && !CARRY.on;
  if (inside && p && scene === 'wild' && !s.left) { party.splice(party.indexOf(p), 1); RNG17.st = n > .5 ? 'camp' : 'wait'; RNG17.st === 'camp' ? rngAt(CAMP_BACK.x, CAMP_BACK.y, 0) : rngAt(2492, 868, 0);
    if ((s.outT || 0) > 70) { s.outings = (s.outings || 0) + 1; s.visit = (s.visit || 0) + 1; questSync(); } s.outT = 0; }
  if (!inside && !p && scene === 'wild' && !(s.chairQ && !s.left)) { const away = Math.hypot(hero.x - rangerNpc.x, hero.y - rangerNpc.y); if (away < 160 || s.left) { addParty('ranger', true); const q = party.find(z => z.id === 'ranger'); if (q) { q.x = rangerNpc.x; q.y = rangerNpc.y; } RNG17.st = 'off'; } }
  if (!inside && p) s.outT = (s.outT || 0) + dt;
  if (RNG17.st === 'wait' && n > .5) { RNG17.st = 'camp'; rngAt(CAMP_BACK.x, CAMP_BACK.y, 0); } else if (RNG17.st === 'camp' && n < .4 && S.ranger) { RNG17.st = 'wait'; rngAt(2492, 868, 0); }
}
// ---- 1.33 the dawn stalk: keep still, listen; rabbits, then something that isn't a rabbit ---------------------------------------------
const STALK = {on: false, t: 0, x: 0, y: 0, close: 0, rabbits: []};
function stalkStep(dt) {
  const s = S17(), S = story; if (s.stalk || !S.ranger || scene !== 'wild' || cut || convo) { if (STALK.on && scene !== 'wild') STALK.on = false; return; }
  const p = party.find(q => q.id === 'ranger'); if (!p) return;
  if (!STALK.on) { if (hour > 5 && hour < 7.4 && s.searched && v17Lv(hero.x, hero.y) >= 2 && !inCity(hero.x, hero.y) && !inWard(hero.x, hero.y)) {
      STALK.on = true; STALK.t = 0; STALK.close = 0; STALK.x = hero.x + 70; STALK.y = hero.y - 30; STALK.rabbits = [0, 1, 2].map(i => ({x: STALK.x + (i - 1) * 16, y: STALK.y + (i % 2) * 8, hop: 0, gone: 0}));
      say2([['ranger', 'Stop. Stop looking.'], ['ranger', 'Listen.'], ['ranger', '...There.']]); }
    return; }
  STALK.t += dt; const d = Math.hypot(hero.x - STALK.x, hero.y - STALK.y), moving = keys.left || keys.right || keys.up || keys.down;
  if (moving && keys.run && d < 120) { for (const r of STALK.rabbits) r.gone = 1; say2([['ranger', 'Slow. Slower than that. Again tomorrow.']]); STALK.on = false; return; }
  if (d < 34) STALK.close += dt;
  if (STALK.close > 2.2) { STALK.on = false; s.stalk = true; for (const r of STALK.rabbits) r.gone = 1;
    say2([['boy', 'Close enough to see whiskers. Then the long grass behind them parts.'], ['boy', 'Something low and grey that isn\'t a rabbit. It looks at you. It goes.'], ['ranger', 'Heard it first, didn\'t you. Good.']], () => saveGame('stalk')); }
}
function stalkDraw(out) { if (!STALK.on) return; for (const r of STALK.rabbits) { if (r.gone) continue; const x = Math.round(r.x + Math.sin(anim * .8 + r.x) * 3), y = Math.round(r.y);
  out.push({x, y, hw: 3, hh: 6, d: () => { const hop = Math.floor(anim * 3 + x) % 5 === 0 ? 1 : 0; g.fillStyle = 'rgba(20,14,40,.3)'; g.fillRect(x - 3, y, 7, 1);
    g.fillStyle = '#7a6a5a'; g.fillRect(x - 3, y - 4 - hop, 6, 4); g.fillRect(x + 1, y - 6 - hop, 3, 3); g.fillStyle = '#a8947c'; g.fillRect(x - 3, y - 4 - hop, 6, 1); g.fillRect(x + 2, y - 9 - hop, 1, 3);
    g.fillStyle = '#f0ece4'; g.fillRect(x - 4, y - 3 - hop, 1, 1); g.fillStyle = '#2a1e2a'; g.fillRect(x + 3, y - 5 - hop, 1, 1); }}); } }
// ---- 1.34 the swallowed mall: the car park (hubcap), the shop fronts (a mirror shard), the small people trade ------------------------------
INTERACT.wild.push({x: 3960, y: 488, r: 20, label: 'to look', badge: [3960, 460], when: () => !items.has('hubcap17') && !S17().scavCap, act() {
  say2([['boy', 'The car park\'s under the pond. Roofs of cars, like stepping stones. One hubcap, wedged in the reeds, shiny side up.']], () => { items.add('hubcap17'); saveGame('hubcap'); }); }});
INTERACT.mall17r.push({x: 70, y: 76, r: 20, label: 'to look', badge: [70, 40], act() { if (!items.has('mirror17') && !S17().mirrorGiven) return say2([['boy', 'The shop front\'s glass is all cracked. One shard has come loose. You can see one eye in it at a time.']], () => items.add('mirror17'));
  say2([['boy', 'Shelves of nothing, very neatly faced.']]); }});
INTERACT.mall17r.push({x: 160, y: 118, r: 26, label: 'to trade', badge: [160, 80], act() { mallTrade(); }});
function mallTrade() { const s = S17();
  const opts = [{t: 'A lantern · 8 coins', k: 'lantern', off: items.has('lantern17') || inv.coins < 8}, {t: 'Lamp oil · 2 coins', k: 'oil', off: inv.coins < 2},
    {t: 'Price check: the old battery', k: 'bat', off: !items.has('battery17')}, {t: 'Price check: a keepsake', k: 'keep', off: !s.keep}, {t: 'Leave', k: 'bye'}];
  choose17(s.mallMet ? 'Price check, price check.' : 'Welcome welcome. Mind the step, mind the step.', opts, o => { s.mallMet = true;
    if (o.k === 'lantern') { inv.coins -= 8; coinSync(true); items.add('lantern17'); items.add('oil17'); return say2([['small1', 'Lantern! Lantern. Oil in, oil in. Comes with oil.'], ['small2', 'Comes with oil.']], () => { saveGame('lantern'); mallTrade(); }); }
    if (o.k === 'oil') { inv.coins -= 2; coinSync(true); items.add('oil17'); return say2([['small1', 'Oil, oil. Mind the drips.']], mallTrade); }
    if (o.k === 'bat') { items.delete('battery17'); invAdd('coin', 3); return say2([['small3', 'Price check, price check. ...Three!'], ['small2', 'Three, three.']], mallTrade); }
    if (o.k === 'keep') return say2([['small1', 'Price check, price check.'], ['small1', '...'], ['small1', 'Not for sale, not for sale.']], mallTrade);
    say2([['small1', 'Thank you for shopping.'], ['small2', 'Thank you for shopping.'], ['small3', 'Thank you for shopping.']]); }); }
// ---- 1.36 the hum: the shack keeper by the mound; the Ranger won't, then will --------------------------------------------------------
for (const f of FOLK) if (f.id === 'shack') f.when = () => false;                       // the v16 keeper retires; this one has the hum
const shack = npc17('shack', 'wild', 4040, 1096, 3, false, () => !!story.dogGone, f => { const s = S17(), S = story, withR = party.some(p => p.id === 'ranger');
  if (S.h2done) return say2([['shack', 'Quiet as anything now. I don\'t like it.']]);
  if (withR && !s.humGo && !(s.searched && s.nightCamped)) return say2([['shack', 'That mound\'s hummed since my nan\'s day. Not like this, mind.'], ['ranger', 'Not that. Not today.']]);
  if (withR && !s.humGo) return say2([['shack', 'That mound\'s hummed since my nan\'s day. Not like this, mind.'], ['shack', 'Not since the other night.'], ['boy', 'He\'s white-knuckled on his bow.'],
    ['ranger', 'I\'m not going in there.'], ['ranger', '...'], ['ranger', '...You\'re going in there.'], ['ranger', '...'], ['ranger', 'Fine.']], () => { s.humGo = true; v17Audio('hum'); questSync(); saveGame('hum'); });
  say2([['shack', ['I trim the lanterns. Somebody has to. Nobody goes in.', 'Bowls and flowers. Leave one if you like. It doesn\'t mind.', 'Hums worse at night. You can feel it in the floor of the hut.'][f.line++ % 3]]]); });
// ---- the mound (D2): every attack gets a visual cue too (dust over the landing spot, lantern flames leaning, the Ranger's head turns) ----
function moundCues(dt) {
  if (scene !== 'hear' && scene !== 'hear2') return;
  for (const sp of spirits) { if (sp.state !== 'windup' || !sp.aim) continue;
    if (!sp.cue17) { sp.cue17 = 1; v17Audio('dust', sp.aim[0], sp.aim[1]); const p = party.find(q => q.id === 'ranger');
      if (p) { const dx = sp.x - p.x, dy = sp.y - p.y, ux = Math.abs(dx) > Math.abs(dy) * .5 ? Math.sign(dx) : 0, uy = Math.abs(dy) > Math.abs(dx) * .5 ? Math.sign(dy) : 0; const d_ = DIRS[ux + ',' + uy]; if (d_ != null) p.dir = d_; } }
    if (Math.random() < dt * 30) puff(sp.aim[0] + (Math.random() - .5) * 10, sp.aim[1] + 10, 0, 0, 'rgba(210,200,180,A)', 26 + Math.random() * 10, -24, .9, 1); }
  for (const sp of spirits) if (sp.state !== 'windup') sp.cue17 = 0;
}
// ---- the ward's petal drifts (deeper each haven day; grey-edged after the mound) and the watchman's shoulder spirit ------------------------
function havenDraw(out, n) { const s = S17();
  const hd = Math.min(6, s.hd || 0);
  if (s.vouched) out.push({x: 2422, y: 700, hw: 1, hh: 1, d: () => { for (let i = 0; i < 30 + hd * 70; i++) { const x = 2760 + r17Hash(i, 11) * 480, y = 120 + r17Hash(i, 12) * 660;
    if (Math.abs(x - hero.x) > 400 || Math.abs(y - hero.y) > 260) continue; g.fillStyle = story.h2done && i % 3 === 0 ? '#a8a0a8' : i % 2 ? '#f0c4d4' : '#fad8e4'; g.fillRect(x | 0, y | 0, 2, 1); if (i % 7 < hd - 1) { g.fillRect((x | 0) - 2, (y | 0) + 1, 5, 1); g.fillRect((x | 0) - 1, (y | 0) + 2, 3, 1); } } }});
  if (watch17.when()) out.push({x: watch17.x, y: watch17.y + .2, hw: 4, hh: 40, d: () => { const x = watch17.x + 4, y = watch17.y - 34 + Math.round(Math.sin(anim * 2) * 1); glow(x, y, 8, 'rgba(200,230,255,A)', .3);
    g.fillStyle = '#e8f4fa'; g.fillRect(x - 2, y - 3, 4, 4); g.fillStyle = '#2a2c4a'; g.fillRect(x - 1, y - 2, 1, 1); g.fillRect(x + 1, y - 2, 1, 1); }});
  // the grocer's crate in his arms during the job
  if (JOB17.crate >= 0) out.push({x: hero.x, y: hero.y + .4, hw: 6, hh: 34, d: () => { const x = Math.round(hero.x) - 5, y = Math.round(hero.y) - 30; g.fillStyle = '#5a3a24'; g.fillRect(x - 1, y - 1, 12, 9); g.fillStyle = '#9a6a40'; g.fillRect(x, y, 10, 7); g.fillStyle = '#c08a54'; g.fillRect(x, y, 10, 1); g.fillStyle = '#7a3a5a'; g.fillRect(x + 2, y - 2, 3, 2); g.fillRect(x + 6, y - 2, 2, 2); }});
  for (let k = 0; k < 3; k++) if (s.jobOn && !s.vouched && !(JOB17.got || {})[k]) { const [x, y] = STALL17.crates[k]; out.push({x, y, hw: 6, hh: 10, d: () => { g.fillStyle = 'rgba(16,10,30,.3)'; g.fillRect(x - 4, y, 13, 2); g.fillStyle = '#5a3a24'; g.fillRect(x - 6, y - 9, 12, 9); g.fillStyle = '#9a6a40'; g.fillRect(x - 5, y - 8, 10, 7); g.fillStyle = '#c08a54'; g.fillRect(x - 5, y - 8, 10, 1); g.fillStyle = '#7a3a5a'; g.fillRect(x - 3, y - 10, 3, 2); g.fillRect(x + 1, y - 10, 2, 2); }}); }
}
function rangerDraw(out, a, b, t) {
  if (RNG17.st === 'off' || scene !== 'wild') return;
  if (RNG17.st === 'camp') out.push({x: CAMP_BACK.fire[0], y: CAMP_BACK.fire[1], hw: 6, hh: 10, d: () => { wlSprAt('fire17', CAMP_BACK.fire[0], CAMP_BACK.fire[1], a, b, t); glow(CAMP_BACK.fire[0], CAMP_BACK.fire[1] - 6, 40, 'rgba(255,170,80,A)', .25 + .1 * Math.sin(anim * 7)); }});
  out.push({x: rangerNpc.x, y: rangerNpc.y, hw: 8, hh: 31, d: () => drawMember({id: 'ranger', x: rangerNpc.x, y: rangerNpc.y, dir: rangerNpc.dir, moving: RNG17.st === 'leave', walk: anim * 8, shot: 0}, a, b, t)});
}
// ---- hooks (called from story17's v17Step / v17WildItems / v17Reset / sceneEntered17) ----------------------------------------------------------
function v17ResetB() { RNG17.st = 'off'; JOB17.crate = -1; JOB17.done = 0; JOB17.got = {}; STALK.on = false; }
function v17StepB(dt) { rangerStep(dt); stalkStep(dt);
  const s = S17(); if (story.dogGone && s.keep && !s.atGate && !convo && !cut && scene === 'wild' && Math.hypot(hero.x - GATE17.x, hero.y - GATE17.y - 40) < 90) gateScene(); }
function v17Every(dt) { innStep(); moundCues(dt); if (scene !== 'wild') { const s = S17(); if (story.ranger && !s.left && ['haven', 'hall17', 'office17', 'shed17', 'root17', 'cafe', 'store', 'library', 'inn'].includes(scene)) { const p = party.find(q => q.id === 'ranger'); if (p) { party.splice(party.indexOf(p), 1); RNG17.st = chNight() > .5 ? 'camp' : 'wait'; RNG17.st === 'camp' ? rngAt(CAMP_BACK.x, CAMP_BACK.y, 0) : rngAt(2492, 868, 0); } } } }
function v17WildItemsB(out, a, b, t, n) { havenDraw(out, n); rangerDraw(out, a, b, t); stalkDraw(out); }
function sceneEnteredB(from) { const s = S17(), S = story;
  if (scene === 'root17' && !s.root) setTimeout(() => rootScene(), 700);
  if (scene === 'mall17r' && party.some(p => p.id === 'ranger') && !s.mallR) { s.mallR = true; setTimeout(() => say2([['small1', 'Welcome welcome. Mind the step, mind the step.'], ['ranger', '...They talk like that. Don\'t ask. I asked.']]), 500); }
  if (scene === 'hall17' && !s.hallSeen) { s.hallSeen = true; setTimeout(() => say('A wall of names, floor to ceiling. Every family on the hill.', 3.4), 400); }
  if (scene === 'shed17' && !s.shedSeen) { s.shedSeen = true; s.lastRest = {sc: 'shed17', x: 114, y: 126}; setTimeout(() => say('A cot. A lamp. Tomato stakes. A cat, who was here first.', 3.4), 400); }
}
// ---- 1.42 the root chamber: watch from the dark; she sees him; neither speaks; he leaves ---------------------------------------------------
const chairRoot = folk('chairR', 'root17', ROOT17.chair[0], ROOT17.chair[1], 1, [''], {face: -1}); chairRoot.sheet2 = true; chairRoot.still = true; chairRoot.when = () => !S17().root;
SPK.chairR = () => [chairRoot.x, chairRoot.y, chairRoot.y - 31]; ROLES.chairR = 'The Chair';
function rootScene() { const s = S17(); if (s.root) return;
  say2([['boy', 'Roots, and dripping. Then a lamp, and the root: big as a house, split down one side. Grey inside. Soft.'], ['boy', 'The Chair. Her hand flat on it.'],
    ['chairR', 'Something let go down in the Hollow. I felt it go.'], ['chairR', 'Hold on. Just hold on a bit longer.'], ['boy', 'On the wall behind her: a ring of stones, carved. One stone\'s mark is cracked right through.'],
    ['boy', 'She turns. The lamp finds you.'], ['chairR', '...'], ['boy', 'Neither of you says anything. You go back up.']],
    () => { s.root = true; questSync(); runCut([{at: 0, fn: () => document.body.classList.add('carding')}, {at: 0, dur: 1.2, during: k => { blackout = k; }},
      {at: 1.4, fn: () => { scene = 'shed17'; hero.x = 114; hero.y = 128; hero.dir = 0; unstick(); uiSync(); fit(); snapCam(); hour = 6.3; s.hd = (s.hd || 0) + 1; cardText = 'You don\'t sleep. Then it\'s morning.'; }},
      {at: 4.4, fn: () => { cardText = ''; }}, {at: 4.6, dur: 1.4, during: k => { blackout = 1 - k; }}, {at: 6.1, fn: () => { blackout = 0; document.body.classList.remove('carding'); saveGame('root'); questSync(); }}]); });
}
