// =====================================================================================================================
// v0.29 · MILESTONE 2 "Alone" (eps 4-6), rebuilt from the season map v0.2.
//   4 Visiting Hour: without her token the haven opens to outsiders for one hour at noon. He asks after her against the bell;
//     in the last minutes an old button seller looks at him too long: "You've got her hands." Then the bell.
//   5 The Tree on the Line: two old outlanders on farms just outside the wall, one tree on the boundary nailed with forty
//     years of notes. Each gives a bed for carrying insults across, word for word, by their clocks (one only talks in the
//     morning, the other only at night). The night man falls sick; the morning man's message is "Tell him to eat something."
//     Paid off in eggs and terrible advice, and the slip: she traded here monthly, always by the old highway.
//   6 The Night Bus: a woman in her good coat waits at a dead stop on the old highway. The boy can see the bus; she can't.
//     Her husband (young; she isn't any more) mouths "tell her to go home". A choice that marks the world. Then night things
//     come up the highway, arrows from the dark drop them, and in the morning the arrows in the ground all point one way.
//   Hand-off: the arrows lead to the Ranger's fire under the haven's back wall (M3 rebuilds that meeting as the Arrow Tree).
// Old beats replaced: the gate cameo, the grocer's crates and plums, the hall form, the shed and the loose board.
// =====================================================================================================================
const E32 = () => { const s = S17(); return s.e32 || (s.e32 = {}); };
const m2On = () => !!story.dogGone && !!S17().keep;
// ---- distinct looks: folk3 (built by /tmp/m2/gen_folk3.py from folk rows + recolours + props) --------------------------------------
const FOLK3_B64 = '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';
const FOLKIMG3 = {}; { const I = new Image(); I.src = 'data:image/png;base64,' + FOLK3_B64; for (const k of ['day', 'dusk', 'night', 'in', 'dawn']) FOLKIMG3[k] = I; }
A.folk3 = {w: 24, h: 31, ox: A.folk2.ox != null ? A.folk2.ox : 12, oy: A.folk2.oy != null ? A.folk2.oy : 30};
{ const df = drawFolk; drawFolk = function (f, a, b, t) {
    if (!f.sheet3) return df(f, a, b, t);
    const keep = {}, F2 = A.folk2; for (const k in FOLKIMG2) keep[k] = FOLKIMG2[k];
    for (const k in FOLKIMG2) FOLKIMG2[k] = FOLKIMG3.day; A.folk2 = A.folk3; const s2 = f.sheet2; f.sheet2 = true;
    const ga = g.globalAlpha; if (f.pale) g.globalAlpha = ga * f.pale;
    try { return df(f, a, b, t); } finally { g.globalAlpha = ga; f.sheet2 = s2; A.folk2 = F2; for (const k in keep) FOLKIMG2[k] = keep[k]; } }; }
function npc32(id, sc, x, y, row, when, talk, opt) { const f = npc17(id, sc, x, y, row, true, when, talk, opt); f.sheet3 = true; return f; }
// ---- places (laid out by how they work) ------------------------------------------------------------------------------------------
// The two scrub farms sit just below the haven's south gate, off the swimming-hole trail, sharing one boundary fence that runs
// north-south; the tree grew on the line before the fence did. The morning man keeps bees and sells honey up at the gate (his
// side faces the gate road); the night man keeps a rooster, a fire and a chair, his shed backs onto the scrub. The bus stop is
// on the old highway south-east of the ranch, a stop for a route that hasn't run in decades.
const FARM32 = {tree: [585, 2996], fence: [585, 2930, 3068], mm: {hut: [700, 2986], at: [676, 3004], cot: [726, 3000], hives: [[742, 3012], [758, 3022]]},
  nm: {shed: [470, 2996], at: [500, 3014], fire: [514, 3022], cot: [440, 3004], door: [486, 2998]}};
const STOP32 = {x: 2000, y: 3612, woman: [1990, 3616], road: [2000, 3672]};
const GATEOUT32 = [919, 2900];
const BENCH32 = [1004, 2898];
PK22_KEEP.push([600, 3000, 260], [2000, 3630, 320]);
// ---- the people --------------------------------------------------------------------------------------------------------------------
const btn32 = npc32('btn32', 'haven', 436, 334, 0, () => m2On() && !S17().vouched, f => btnTalk(f));
SPK.btn32 = () => scene === 'haven' ? [btn32.x, btn32.y, btn32.y - 31] : [hero.x + 20, hero.y, hero.y - 31];
const mm32 = npc32('mm32', 'wild', FARM32.mm.at[0], FARM32.mm.at[1], 1, () => !!story.dogGone && mmUp(), f => mmTalk(f), {face: -1});
const nm32 = npc32('nm32', 'wild', FARM32.nm.at[0], FARM32.nm.at[1], 2, () => !!story.dogGone && nmUp() && !(E32().sick && !E32().salt), f => nmTalk(f));
const coat32 = npc32('coat32', 'wild', STOP32.woman[0], STOP32.woman[1], 3, () => coatHere(), f => coatTalk(f));
const mmUp = () => hour >= 5.4 && hour < 11.6, nmUp = () => (hour >= 18.4 || hour < 1);
const coatHere = () => { if (!story.dogGone) return false; const e = E32(); if (e.bus === 2) return false; return (hour >= 17.2 && hour < 23.5) || (e.bus === 3 && hour >= 16); };
// ---- 4 · VISITING HOUR ----------------------------------------------------------------------------------------------------------
const vhOpen = () => hour >= 12 && hour < 13;
{ const go0 = v17GateOpen; v17GateOpen = function () { const s = S17(), e = E32(); if (m2On() && !s.vouched && e.told && vhOpen()) return true; return go0(); }; }
function told32() { const s = S17(), e = E32(); if (e.told) return;
  say2([['guard17', 'Token\'s hers. Where\'s she?'], ['boy', 'That\'s what I\'m asking.'], ['guard17', 'Then you\'re a visitor.'],
    ['guard17b', 'Visiting hour\'s noon. One hour, outlanders. The bell brings you out.'], ['guard17', 'Nothing personal. It\'s the same for everyone with no name on the wall.']],
    () => { e.told = 1; s.atGate = true; RNG17.st = 'off'; questSync(); saveGame('vh-told'); }); }
{ const gs0 = gateScene; gateScene = function () { if (m2On()) { S17().atGate = true; return told32(); } return gs0(); }; }
const insideHaven32 = () => scene === 'haven' || scene === 'hall17' || (scene === 'wild' && inHavenW(hero.x, hero.y) && hero.y < GATE17.y - 6);
{ const gt0 = gateTalk; gateTalk = function (f, who) { const S = story, s = S17(), e = E32(), me = who ? 'guard17b' : 'guard17';
    if (!m2On() || s.vouched) return gt0(f, who);
    if (!e.told) return told32();
    if (vhOpen()) return say2([[me, ['Visiting hour. In you go. Bell\'s at one.', 'Go on. Mind the bell.'][f.line++ % 2]]]);
    if (e.hands && !e.bed) return say2([[me, 'Bell\'s gone, outland. Same time tomorrow, if you like. It\'s always the same time.'], ['guard17b', 'Farms down the slope take strays, sometimes. Two of them. Don\'t get between them.']]);
    return say2([[me, [hour < 12 ? 'Noon. Not before.' : 'Bell\'s gone. Noon tomorrow.', 'Same as yesterday. Same as tomorrow.', 'I don\'t make the hours.'][f.line++ % 3]]]); }; }
// the wall bench by the gate: wait for noon (or sleep against the wall till tomorrow's noon)
INTERACT.wild.push({x: BENCH32[0], y: BENCH32[1], r: 18, label: () => hour >= 13 ? 'to wait for tomorrow' : 'to wait for noon', badge: [BENCH32[0], BENCH32[1] - 22],
  when: () => m2On() && !S17().vouched && E32().told && !vhOpen() && !(E32().hands && E32().bed),
  act() { const s = S17(), late = hour >= 13; card32(late ? 'You sleep sitting up against the wall. Nobody moves you on. In the morning a cart goes past and the driver nods, like you live there.' : 'You sit against the wall. The shadows go short under everything.',
    () => { if (late) s.hd = (s.hd || 0) + 1; hour = 11.95; }, () => say('Inside the wall, somebody starts ringing a handbell, slow. The gate swings in.', 3.4)); }});
function btnTalk(f) { const e = E32();
  if (!story.dogGone) return say2([['btn32', ['Buttons. String. Needles. Two for one.', 'Egg lad. Your gran still darning those socks?'][f.line++ % 2]]]);
  if (e.hands) return say2([['btn32', ['(She doesn\'t look up.) Buttons. String.', 'Mind the bell, love.'][f.line++ % 2]]]);
  if (hour < 12.7) return say2([['boy', 'She\'s looking at you. She looks away, at her tray.'], ['btn32', 'Buttons. String. Needles. Two for one.']]);
  hands32(); }
function hands32() { const e = E32(); if (e.hands) return; e.hands = 1;
  say2([...(scene === 'haven' ? [] : [['boy', 'A hand on your sleeve. An old woman with a tray of buttons on a strap round her neck.']]), ['btn32', 'You. Come here a minute. Give us your hands.'], ['boy', 'She turns them over. Her thumbs are cold and very strong.'],
    ['btn32', '...'], ['btn32', 'You\'ve got her hands.'], ['boy', 'You knew her? Where did she—'], ['boy', 'The bell.']],
    () => { questSync(); saveGame('vh-hands'); bell32(); }); }
const VH32 = {belling: false};
function bell32() { const s = S17(), e = E32(); VH32.belling = true;
  runCut([{at: 0, fn: () => { talkClose(); say('The bell. Once. Twice. People step back into their doorways like it\'s weather.', 3); }},
    {at: 2.4, dur: .8, during: k => { cardDim = k; }},
    {at: 3.3, fn: () => { __scape.setScene('wild', GATEOUT32[0], GATEOUT32[1], 0); cardDim = 1; hour = Math.max(hour, 13.02); }},
    {at: 3.5, dur: .9, during: k => { cardDim = 1 - k; }},
    {at: 4.5, fn: () => { cardDim = 0; VH32.belling = false; questSync(); saveGame('vh-bell');
      say2([['guard17', 'Out you come. Same time tomorrow if you like. It\'s always the same time.'], ['guard17b', 'Farms down the slope take strays, sometimes. Two of them. Don\'t get between them.']]); }}]); }
function vhStep() { const s = S17(), e = E32(); if (!m2On() || s.vouched || e.paid || !e.told || cut || convo || VH32.belling) return;
  const inside = insideHaven32();
  if (inside && vhOpen() && !e.hands && hour >= 12.94) hands32();
  else if (inside && !vhOpen()) bell32(); }
// the hour itself: people who kindly shut him out (each talk costs some of the hour)
const VHF32 = [['vh32a', 250, 262, 4, false, 'If she\'s not on the wall, she\'s not ours to know. Sorry, pet.'], ['vh32b', 336, 430, 4, true, 'Mum says don\'t talk to visitors. You don\'t look like a visitor.'],
  ['vh32c', 586, 262, 8, false, 'Visiting, are you? Lovely. Mind the bell, love.']];
for (const [id, x, y, row, two, line] of VHF32) npc17(id, 'haven', x, y, row, two, () => m2On() && !S17().vouched && vhOpen(), f => { const e = E32(); e.asked = (e.asked || 0) + 1;
  say2([['boy', 'You ask after her. Grandma. The ranch woman.'], [id, line]], () => { hour = Math.min(12.9, hour + .17); questSync(); }); });
// r2 · the old haven-plaza step (r19 havenStep) shuts any talk box whose speaker isn't one of its own NPCS, every frame, so say2 lines
// in the plaza never showed. While a say2 convo runs in the plaza (from the visiting hour on, never in days 1-3), the convo owns the box.
{ const tc0 = talkClose; talkClose = function () { if (scene === 'haven' && convo && m2On()) return; return tc0(); }; }
// r2 · the hour runs where he can see it: the handbell woman walks once round the fountain, noon to one, and ends at the stair down
const RING32 = {c: [320, 330], rx: 70, ry: 44, v: 24};
const ringT32 = () => Math.max(0, Math.min(1, hour - 12));
const ringAt32 = () => { const a = Math.PI / 2 + Math.PI * 2 * ringT32(); return [RING32.c[0] + Math.cos(a) * RING32.rx, RING32.c[1] + Math.sin(a) * RING32.ry]; };
const ring32 = npc17('ring32', 'haven', 320, 374, 9, true, () => m2On() && !S17().vouched && E32().told && vhOpen() && !E32().hands, f => { const t = ringT32();
  say2([['ring32', t < .4 ? '(She rings it once, at you.) Once round, love. Then the bell.' : t < .75 ? 'Can\'t stop. The hour doesn\'t.' : 'Nearly round.']]); });
ring32.still = true;
{ const df = drawFolk; drawFolk = function (f, a, b, t) { const r = df(f, a, b, t); if (f !== ring32) return r;
    const sw = Math.round(Math.sin(performance.now() / 260) * 1.2), bx = Math.round(f.x) + 7 * (f.face < 0 ? -1 : 1) + sw, by = Math.round(f.y) - 13;
    g.fillStyle = '#5a3d1e'; g.fillRect(bx, by - 2, 1, 2); g.fillStyle = '#d9a83a'; g.fillRect(bx - 1, by, 3, 2); g.fillRect(bx - 2, by + 2, 5, 1); g.fillStyle = '#fff0b0'; g.fillRect(bx - 1, by, 1, 1); g.fillStyle = '#3a2a14'; g.fillRect(bx, by + 3, 1, 1); return r; }; }
function ring32Step(dt) { if (scene !== 'haven' || !ring32.when()) { ring32.snap = true; return; } const [tx, ty] = ringAt32();
  if (ring32.snap) { ring32.x = tx; ring32.y = ty; ring32.snap = false; return; } if (convo || cut) return;
  const dx = tx - ring32.x, dy = ty - ring32.y, d = Math.hypot(dx, dy), m = Math.min(d, RING32.v * dt); if (d < .3) return;
  ring32.x += dx / d * m; ring32.y += dy / d * m; if (Math.abs(dx) > .4) ring32.face = dx > 0 ? 1 : -1; }
// r2 · during the hour the hall doors are open to visitors: the wall of names, and no way to know which branch is hers
{ const hd0 = v17HallDoor; v17HallDoor = function () { const e = E32(); if (m2On() && !S17().vouched && e.told && vhOpen() && !e.hands) { go({to: 'hall17', at: A.hall17.entry, dir: 1}); return true; } return hd0(); }; }
{ const w = INTERACT.hall17.find(i => i.x === 150 && i.y === 76); if (w) { const a0 = w.act; w.act = function () { const e = E32();
    if (!(m2On() && !S17().vouched && e.told && vhOpen() && !e.hands)) return a0.call(this);
    const far = ringT32() < .55 ? 'Outside, the handbell. Somewhere round the far side.' : 'Outside, the handbell. Nearly back round.';
    const n = e.wall = (e.wall || 0) + 1;
    say2(n === 1 ? [['boy', 'Names. Hundreds of them, carved in branches. Families, all the way back.'], ['boy', 'You look for hers. You don\'t know which branch to look on.'], ['boy', 'One branch is scratched right out. You look at that one longest.'], ['boy', far]]
      : [['boy', ['You start again at the top. Hers could be any of them.', 'The low branches, where the new names are. Then the old ones.'][n % 2]], ['boy', far]],
      () => { hour = Math.min(12.9, hour + .17); questSync(); }); }; } }
// r2 · the old road folk (story13 roadFolk, live from the empty house until the Ranger joins): the kid's line about a lady at the mound
// who trims the lanterns is old lore the rebuilt season contradicts, so it is dropped; her other two lines stay
{ const kid = FOLK.find(f => f.id === 'kid' && f.scene === 'wild'); if (kid && Array.isArray(kid.lines)) kid.lines = kid.lines.filter(L => !L.some(l => /by the mound who trims/.test(l[1] || ''))); }
// ---- 5 · THE TREE ON THE LINE -----------------------------------------------------------------------------------------------------
const MSG32 = {mm: ['Tell him his rooster sounds like a gate that wants oil. And so does he.',
    'Tell him when he\'s gone I\'ll plant pumpkins on him, and they\'ll be the first thing he ever grew.',
    'Tell him I\'ve seen better fence posts holding up a scarecrow. And the scarecrow did more work.'],
  nm: ['Tell him the rooster\'s called Dawn, and she\'s the only one round here who gets up for anything worth getting up for.',
    'Tell him his bees have more brains than him, and they\'ve only got the one between the lot of them.',
    'Tell him he can plant what he likes on me. I\'ll come up through it and give him a fright.']};
const GOT32 = {mm: ['(He listens with his eyes shut.) ...Dawn. It\'s a hen. He knows it\'s a hen.', '(He snorts so hard a bee leaves.) Brains. Hm.', '(He looks at the tree for a long while.) ...He would, too.'],
  nm: ['(He wheezes, delighted.) A gate that wants oil. That\'s new. That\'s good, that is.', '(He pokes the fire.) Scarecrow. He\'s been sitting on that one.', '(He laughs till he coughs.) Pumpkins.']};
// e.carry = 'mm' | 'nm' (who the message in your mouth is FOR), e.sent = {mm: n, nm: n} (how many each has sent), e.dn = deliveries to the night man
function farmLine(f, who) { const e = E32(), other = who === 'mm' ? 'nm' : 'mm';
  const lines = [];
  if (e.carry === who) { lines.push(['boy', 'You say it word for word.'], [who + '32', GOT32[who][Math.min(2, (e.sent[other] || 1) - 1)]]); if (who === 'nm') e.dn = (e.dn || 0) + 1; e.carry = null; }
  const n = e.sent[who] || 0;
  if (n < 3 && !e.carry) { lines.push([who + '32', who === 'mm' ? 'Right. Take him this. Word for word, mind. Don\'t soften it.' : 'Right, then. You\'ll want this. Every word, mind.'], [who + '32', MSG32[who][n]]);
    e.sent[who] = n + 1; e.carry = other; }
  return lines; }
function mmTalk(f) { const e = E32(), s = S17(); e.sent = e.sent || {};
  if (!m2On()) return say2([['mm32', 'Honey. Up at the gate, mornings. Off you go.']]);
  if (e.paid) return say2([['mm32', ['Never trust a man who whistles. Or a dog that doesn\'t.', 'Eat your eggs. Both of them.', 'He\'s up and about. Don\'t tell him I asked.', 'Bees know when it\'s going to rain. Bees know a lot of things.'][f.line++ % 4]]]);
  if (e.salt) return say2([['boy', 'He says it wants salt.'], ['mm32', '(One bark of a laugh. He has to sit down on the step.)'], ['mm32', 'Salt. Forty years, and it wants salt.'],
    ['mm32', 'Here. Eggs. And some advice: never trust a man who stays up past the lamps.'], ['mm32', '...Except him.'],
    ['mm32', 'You\'re her lad, aren\'t you. The ranch woman. Knew it the minute you came up the track. You walk like you\'re late for something.'],
    ['mm32', 'She traded here every month. My honey, her plums.'], ['mm32', 'Always came the long way round. By the old highway, past that mad woman at the bus stop.'],
    ['boy', 'Why the long way?'], ['mm32', 'Didn\'t ask. You didn\'t, with her.'],
    ['mm32', 'And if they ever let you in up there, the grocer owes me forty years of honey. They won\'t, mind. Not us lot.']],
    () => { e.paid = 1; e.trade = 1; items.add('egg32'); s.chair = true; s.shedOK = true; questSync(); saveGame('tree-paid'); });
  if (e.sick && !e.eat) return say2([['mm32', 'Well? What\'s he say?'], ['boy', 'Nothing. He\'s sick. He didn\'t send anything.'], ['boy', 'He doesn\'t say anything for a long while. A bee walks across the back of his hand.'],
    ['mm32', '...Tell him to eat something.'], ['boy', 'He goes inside. He comes back with a jar of soup, a spoon tied to the lid with string.'], ['mm32', 'Don\'t say it\'s from me.']],
    () => { e.eat = 1; items.add('soup32'); questSync(); saveGame('tree-eat'); });
  if (e.eat && !e.salt) return say2([['mm32', ['Go on, then. Before it\'s cold.', 'Don\'t stand there. Go.'][f.line++ % 2]]]);
  const first = !e.met; e.met = e.met || 'mm';
  const L = first ? [['mm32', 'Bed? There\'s a cot in the van. You\'ll earn it.'], ['mm32', 'We used the tree, once. His eyes went. Mine are going.'], ['mm32', 'Him over the fence only talks after dark. I only talk before smoko. Neither of us talks to the other.'], ['boy', 'Why not?'], ['mm32', 'His dad and my dad. Before you ask, I don\'t know either.']] : [];
  if (!first && e.carry !== 'mm' && (e.sent.mm || 0) > (e.sent.nm || 0)) return say2([['mm32', ['Did you tell him? Word for word?', 'Dark\'s when he talks. Go at dark.'][f.line++ % 2]]]);
  if (e.dn >= 1 && (e.sent.mm || 0) >= 2 && e.carry === 'nm') return say2([['mm32', 'Dark\'s when he talks. Go at dark.']]);
  const fl = farmLine(f, 'mm'); if (first) e.bed = 1;
  say2(L.concat(fl.length ? fl : [['mm32', 'Dark\'s when he talks. Go at dark.']]), () => { questSync(); saveGame('tree-mm'); }); }
function nmTalk(f) { const e = E32(); e.sent = e.sent || {};
  if (!m2On()) return say2([['nm32', 'Evening. Sit if you want. Don\'t if you don\'t.']]);
  if (e.paid || e.salt) return say2([['nm32', ['You were carrying one. Pumpkins, was it? Tell him he can plant what he likes on me. I\'ll come up through it and give him a fright.', 'Tell him nothing. He\'ll know.', 'Dawn\'s off her food. Like me, she\'ll get over it.', 'Sit. The fire\'s for sitting at.'][f.line++ % 3]]]);
  const first = !e.met; e.met = e.met || 'nm';
  const L = first ? [['nm32', 'Bed? There\'s a cot in the back of the shed. Mind the rooster, she bites.'], ['nm32', 'Him over the fence only talks in the mornings. Up at four, in bed by tea. Like a hen.'], ['boy', 'Why don\'t you talk to each other?'], ['nm32', 'Our dads didn\'t. Seemed rude to stop.']] : [];
  // the second message in his ear finds him laid up
  if (e.carry === 'nm' && (e.dn || 0) >= 1) { e.sick = 1; return say2([['boy', 'His fire\'s cold. Through the shed wall, coughing, for a long time.'], ['nm32', '(From inside, thin.) Not tonight, lad.'], ['nm32', 'Tell him... no. Don\'t tell him anything.']], () => { questSync(); saveGame('tree-sick'); }); }
  if (!first && e.carry !== 'nm' && (e.sent.nm || 0) > (e.sent.mm || 0)) return say2([['nm32', ['Mornings, he talks. Mornings.', 'Sit down, you\'re making the fire nervous.'][f.line++ % 2]]]);
  const fl = farmLine(f, 'nm'); if (first) e.bed = 1;
  say2(L.concat(fl.length ? fl : [['nm32', 'Mornings, he talks.']]), () => { questSync(); saveGame('tree-nm'); }); }
// the night man's door: knock when he's laid up (any hour), with or without the soup
INTERACT.wild.push({x: FARM32.nm.door[0], y: FARM32.nm.door[1] + 6, r: 18, label: 'to knock', badge: [FARM32.nm.door[0], FARM32.nm.door[1] - 30], when: () => !!E32().sick && !E32().salt,
  act() { const e = E32(); if (!items.has('soup32')) return say2([['boy', 'Coughing. Then: "Go on. I\'m all right." He isn\'t.']]);
    say2([['boy', 'The door opens a crack. He looks at the jar for a long time.'], ['nm32', '...He sent soup.'],
      ['nm32', 'Tell him it wants salt.'], ['boy', 'He doesn\'t close the door till you\'re past the tree.']],
      () => { items.delete('soup32'); e.salt = 1; e.sick = 1; questSync(); saveGame('tree-salt'); }); }});
SPK.nm32_door = () => [FARM32.nm.door[0], FARM32.nm.door[1], FARM32.nm.door[1] - 30];
// the tree on the line: forty years of notes
const TREE32_LINES = ['Notes nailed into the bark, one over another, forty years deep. The top one says: YOUR COW.',
  'A note in neat pencil: STOP WHISTLING. Under it, in a worse hand, a drawing of a man whistling.', 'A note, rained on so often the words have gone soft: ...NOT ON A SUNDAY...',
  'Right at the bottom, older than either of them, two names and one word: MINE.'];
INTERACT.wild.push({x: FARM32.tree[0], y: FARM32.tree[1] + 4, r: 20, label: 'to read', badge: [FARM32.tree[0], FARM32.tree[1] - 60], act() { const e = E32(); e.tr = ((e.tr || 0) + 1); say2([['boy', TREE32_LINES[(e.tr - 1) % 4]]]); }});
// the cots: rest till dark, or sleep till morning (both men offer one; either works)
for (const [k, c] of [['mm', FARM32.mm.cot], ['nm', FARM32.nm.cot]]) INTERACT.wild.push({x: c[0], y: c[1], r: 16, label: () => (hour >= 11.6 && hour < 18.3) ? 'to rest till dark' : 'to sleep', badge: [c[0], c[1] - 18],
  when: () => !!E32().bed && !(hour >= 5 && hour < 11.6), act() { const s = S17(), night = !(hour >= 11.6 && hour < 18.3);
    card32(night ? (k === 'mm' ? 'The lean-to smells of wax and smoke. Bees in the wall, all night, like rain.' : 'A rooster on the end of the cot. She doesn\'t bite. She thinks about it.') : 'You lie back. The light goes long across the boards.',
      () => { if (night) { if (hour > 12) s.hd = (s.hd || 0) + 1; hour = 6.1; } else hour = 18.5; hearts = HMAX; s.lastRest = {sc: 'wild', x: c[0], y: c[1] + 4}; },
      () => say(night ? 'Morning. Over the fence, a door bangs. Somebody starts whistling.' : 'Dusk. A fire\'s going on the other side of the fence.', 3.2)); }});
// ---- 6 · THE NIGHT BUS ------------------------------------------------------------------------------------------------------------
const BUS32 = {st: 'off', t: 0, x: 0, y: 0, a: 0, arr: [], wisps: [], marks: []};
function coatTalk(f) { const e = E32();
  if (e.bus === 3 && e.arrows && story.h2done && !e.coatAfter) { e.coatAfter = 1; return say2([['coat32', '(She moves her bag along the bench so you can sit. She doesn\'t look away from the road.)']]); }
  if (e.bus === 3) return say2([['coat32', ['It\'s late tonight. He\'ll be on the next one.', 'He always sits on the left. For the view.', '(She doesn\'t look at you. She\'s looking down the road.)'][f.line++ % 3]]]);
  if (!e.trade) return say2([['coat32', ['I\'m waiting for the twenty-past. He\'s on it.', 'It\'s late tonight. It\'s often late.'][f.line++ % 2]]]);
  if (hour < 20.3 && BUS32.st === 'off') return say2([['coat32', 'The twenty-past. He\'s on it. He\'s always on it.'], ['coat32', 'You can wait, if you\'re waiting.']]);
  say2([['coat32', 'Any minute.']]); }
INTERACT.wild.push({x: STOP32.x + 14, y: STOP32.y + 2, r: 16, label: 'to wait with her', badge: [STOP32.x + 14, STOP32.y - 24], when: () => !!E32().trade && !E32().bus && coatHere() && hour < 20.2 && BUS32.st === 'off',
  act() { card32('You sit at the other end of the bench. She smooths her coat. Neither of you says anything for a long time.', () => { hour = 20.2; }, () => {}); }});
// r2 · after-state (later visits, once ep 8 is done): one changed look at the stop
INTERACT.wild.push({x: STOP32.x + 15, y: STOP32.y + 4, r: 16, label: 'to look', badge: [STOP32.x + 15, STOP32.y - 48], when: () => !!E32().arrows && !!story.h2done && (E32().bus === 2 || E32().bus === 3) && !convo,
  act() { say2([['boy', E32().bus === 2 ? 'Her flowers have dried on the bench. Nobody\'s moved them.' : 'The timetable on the post has faded white. You can still make out the twenty-past.']]); }});
function bus32Step(dt) { const e = E32(); if (scene !== 'wild') return;
  const near = Math.hypot(hero.x - STOP32.x, hero.y - STOP32.y) < 230;
  if (BUS32.st === 'off' && e.trade && !e.bus && near && hour >= 20.25 && hour < 23 && !cut && !convo) { BUS32.st = 'come'; BUS32.t = 0; hour = Math.max(hour, 20.3);
    say('A light, far down the old highway. Then another. Then all of them, a whole row of windows, coming on.', 3.6); }
  if (BUS32.st === 'come') { BUS32.t += dt; const k = Math.min(1, BUS32.t / 6), ease = 1 - (1 - k) * (1 - k);
    BUS32.x = 1560 + (STOP32.road[0] - 1560) * ease; BUS32.y = 3808 + (STOP32.road[1] - 3808) * ease; hour = Math.min(hour, 20.34);
    if (k >= 1) { BUS32.st = 'stop'; BUS32.t = 0; busChoice32(); } }
  if (BUS32.st === 'go') { BUS32.t += dt; BUS32.x += 60 * dt * Math.min(1, BUS32.t); BUS32.y -= 24 * dt * Math.min(1, BUS32.t); BUS32.a = Math.max(0, 1 - BUS32.t / 5); if (BUS32.t > 5) { BUS32.st = 'gone'; arrows32(); } }
  arrows32Step(dt); }
function busChoice32() { const e = E32();
  say2([['boy', 'It pulls up without a sound. Old-world, lit from inside, every seat taken by people who don\'t quite touch the seats.'],
    ['coat32', '(She\'s looking straight through it, down the road.) Any minute.'],
    ['boy', 'A young man at the window, in a good suit. He looks at her, then at you. He presses his hand flat to the glass.'],
    ['boy', 'His mouth makes the words slowly, so you can\'t miss them: tell her to go home.']],
    () => choose17('', [{t: 'Tell her to go home', k: 'tell'}, {t: 'Say nothing', k: 'quiet'}], o => {
      if (o.k === 'tell') say2([['boy', 'He says... he says go home.'], ['coat32', '...'], ['coat32', 'Who says?'], ['boy', 'You don\'t answer. You don\'t have to. She\'s looking at the window now, at nothing, at exactly the right seat.'],
        ['coat32', 'He always did say I\'d catch my death out here.'], ['boy', 'She stands, does up the top button of her good coat, and walks off west along the highway without looking back.']],
        () => { e.bus = 2; BUS32.st = 'go'; BUS32.t = 0; saveGame('bus-tell'); });
      else say2([['boy', 'You don\'t say anything. The man at the window lets his hand drop.'], ['coat32', 'It\'s late tonight. He\'ll be on the next one.']],
        () => { e.bus = 3; e.busHd = S17().hd || 0; BUS32.st = 'go'; BUS32.t = 0; saveGame('bus-quiet'); }); })); }
// the night things come up the highway for him, and arrows from the dark drop them one by one; he never sees the archer
function arrows32() { const e = E32(); BUS32.wisps = []; for (let i = 0; i < 5; i++) BUS32.wisps.push({x: STOP32.x + 260 + i * 46, y: STOP32.y - 90 + (i % 2) * 60, a: 0, hp: 1, up: 0, d: 1.4 + i * 1.25});
  runCut([{at: 0, fn: () => { say('The bus is gone. The cold comes back. Up the highway, things are coming out of the dark, low and pale, towards you.', 4); }},
    {at: 9.5, fn: () => { say('Every one of them, down. Nothing else moves. You don\'t either, until first light.', 3.6); }},
    {at: 12.6, dur: 1, during: k => { cardDim = k; }},
    {at: 13.7, fn: () => { cardDim = 1; const s = S17(); s.hd = (s.hd || 0) + 1; hour = 6.15; e.arrows = 1; if (e.bus === 2) e.flowers = 1; e.fell = BUS32.wisps.map(w => [w.x | 0, w.y | 0]); BUS32.wisps = []; BUS32.arr = []; BUS32.st = 'done';
      hero.x = STOP32.x + 8; hero.y = STOP32.y + 14; hero.dir = 0; }},
    {at: 14.2, dur: 1.1, during: k => { cardDim = 1 - k; }},
    {at: 15.4, fn: () => { cardDim = 0; questSync(); saveGame('arrows'); say(e.bus === 2 ? 'Morning. Flowers on the bench where she sat. Nobody came past in the night. The arrows are still in the ground. Every one of them points the same way.' : 'Morning. She\'s still on the bench, a little greyer. The arrows are still in the ground. Every one of them points the same way.', 5); }}]); }
function arrows32Step(dt) { for (const w of BUS32.wisps) { w.a = Math.min(1, w.a + dt); if (w.up) { w.up += dt; continue; }
    const dx = hero.x - w.x, dy = hero.y - w.y, d = Math.hypot(dx, dy); if (d > 44) { w.x += dx / d * 26 * dt; w.y += dy / d * 26 * dt; }
    w.d -= dt; if (w.d <= 0 && !w.shot) { w.shot = 1; BUS32.arr.push({x0: w.x - 420, y0: w.y - 300, x1: w.x, y1: w.y, t: 0, w}); } }
  for (const a of BUS32.arr) { a.t += dt * 3.2; if (a.t >= 1 && !a.w.up) { a.w.up = .01; puff(a.w.x, a.w.y - 6, 0, -14, 'rgba(210,220,240,A)', 0, 0, .9, 2); } } }
// the arrows in the ground: from the stop, north round the east of the haven's wall, to a fire under its back wall
const MARKS32 = [[2010, 3606], [1960, 3420], [1900, 3220], [1860, 3010], [1830, 2790], [1820, 2560], [1790, 2340], [1660, 2190], [1540, 2150]];
// ---- drawing ------------------------------------------------------------------------------------------------------------------
const f32 = nt24(function (kind, x, y) {
  if (kind === 'tree') { const [tx, ty] = FARM32.tree, O = '#2a3a1e';
    g.fillStyle = 'rgba(20,14,40,.28)'; g.beginPath(); g.ellipse(tx + 4, ty + 1, 30, 7, 0, 0, 7); g.fill();
    g.fillStyle = '#3a2618'; g.fillRect(tx - 6, ty - 46, 12, 47); g.fillStyle = '#7a5434'; g.fillRect(tx - 5, ty - 45, 10, 45); g.fillStyle = '#a07450'; g.fillRect(tx - 5, ty - 45, 3, 45); g.fillStyle = '#5a3c24'; g.fillRect(tx + 2, ty - 45, 3, 45);
    g.fillStyle = '#5a3c24'; g.fillRect(tx - 9, ty - 2, 4, 3); g.fillRect(tx + 5, ty - 2, 5, 3);
    const blob = (x, y, rx, ry, c) => { g.fillStyle = c; g.beginPath(); g.ellipse(tx + x, ty + y, rx, ry, 0, 0, 7); g.fill(); };
    for (const [x, y, rx, ry] of [[-18, -60, 20, 16], [16, -62, 20, 16], [0, -76, 24, 18], [-4, -54, 22, 13]]) blob(x, y, rx + 1.5, ry + 1.5, O);
    for (const [x, y, rx, ry] of [[-18, -60, 20, 16], [16, -62, 20, 16], [0, -76, 24, 18], [-4, -54, 22, 13]]) blob(x, y, rx, ry, '#467832');
    for (const [x, y, rx, ry] of [[-19, -63, 15, 11], [14, -65, 15, 11], [-2, -79, 18, 13]]) blob(x, y, rx, ry, '#5e9a40');
    for (const [x, y, rx, ry] of [[-22, -67, 8, 5], [10, -70, 8, 5], [-6, -85, 10, 6]]) blob(x, y, rx, ry, '#7cb944');
    const N = [[-5, -40, '#f2ead2'], [0, -35, '#e8dcb8'], [-4, -29, '#f4f0e0'], [1, -24, '#dcd0aa'], [-5, -19, '#efe4c4'], [0, -13, '#e4d8b4'], [-3, -8, '#f0e6cc']];
    for (const [nx, ny, c] of N) { g.fillStyle = '#3a2a22'; g.fillRect(tx + nx - 1, ty + ny - 1, 7, 7); g.fillStyle = c; g.fillRect(tx + nx, ty + ny, 5, 5); g.fillStyle = '#8a8476'; g.fillRect(tx + nx + 1, ty + ny + 2, 3, 1); g.fillStyle = '#5a5048'; g.fillRect(tx + nx + 2, ty + ny, 1, 1); }
    return; }
  if (kind === 'post') { g.fillStyle = 'rgba(20,14,40,.25)'; g.fillRect(x - 2, y, 6, 2); g.fillStyle = '#3e2818'; g.fillRect(x - 2, y - 13, 5, 14); g.fillStyle = '#8a5c34'; g.fillRect(x - 1, y - 12, 2, 12); g.fillStyle = '#b08050'; g.fillRect(x - 1, y - 12, 1, 12);
    g.fillStyle = '#6e4a2e'; g.fillRect(x - 1, y - 9, 2, 1); return; }
  if (kind === 'wire') { g.fillStyle = 'rgba(60,50,44,.75)'; g.fillRect(x - 1, y - 9, 1, 22); g.fillRect(x + 1, y - 4, 1, 22); g.fillStyle = 'rgba(200,196,186,.5)'; g.fillRect(x - 1, y - 9, 1, 2); return; }
  if (kind === 'stop') { g.fillStyle = '#3a2a22'; g.fillRect(x + 13, y - 34, 4, 35); g.fillStyle = '#8a8e96'; g.fillRect(x + 14, y - 33, 2, 33);
    g.fillStyle = '#3a2a22'; g.beginPath(); g.arc(x + 15, y - 36, 7, 0, 7); g.fill(); g.fillStyle = '#c8b46a'; g.beginPath(); g.arc(x + 15, y - 36, 6, 0, 7); g.fill(); g.fillStyle = '#a8944a'; g.fillRect(x + 11, y - 37, 8, 2);
    g.fillStyle = '#3a2a22'; g.fillRect(x - 16, y - 9, 28, 6); g.fillRect(x - 14, y - 3, 3, 4); g.fillRect(x + 7, y - 3, 3, 4); g.fillStyle = '#9a7048'; g.fillRect(x - 15, y - 8, 26, 3); g.fillStyle = '#c8a070'; g.fillRect(x - 15, y - 8, 26, 1);
    if (E32().bus === 2 && E32().flowers) { wlSprAt('flowers15', x - 4, y - 5, LOOK32.a, LOOK32.b, LOOK32.t); } return; }
  if (kind === 'bench') { g.fillStyle = '#3a2a22'; g.fillRect(x - 14, y - 8, 28, 6); g.fillRect(x - 12, y - 2, 3, 4); g.fillRect(x + 9, y - 2, 3, 4); g.fillStyle = '#8a8e96'; g.fillRect(x - 13, y - 7, 26, 3); g.fillStyle = '#b4b8c0'; g.fillRect(x - 13, y - 7, 26, 1); return; }
  if (kind === 'mark') { g.strokeStyle = '#3a2a22'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 7, y - 14); g.stroke(); g.strokeStyle = '#b08050'; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 7, y - 14); g.stroke();
    g.fillStyle = '#3a2a22'; g.fillRect(x - 10, y - 18, 5, 6); g.fillStyle = '#f4ece0'; g.fillRect(x - 9, y - 17, 3, 4); g.fillStyle = '#c84a3a'; g.fillRect(x - 9, y - 15, 3, 1); g.fillStyle = 'rgba(30,20,20,.35)'; g.fillRect(x - 3, y + 3, 6, 1); return; }
});
const LOOK32 = {a: 'day', b: 'day', t: 0};
function bus32Draw() { if (!(BUS32.st === 'come' || BUS32.st === 'stop' || BUS32.st === 'go')) return; const x = BUS32.x | 0, y = BUS32.y | 0, al = BUS32.st === 'go' ? BUS32.a : 1;
  g.save(); g.globalAlpha = .55 * al; g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(x, y - 22, 4, x, y - 22, 90); gr.addColorStop(0, 'rgba(255,220,140,.55)'); gr.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = gr; g.fillRect(x - 100, y - 110, 200, 160); g.restore();
  g.save(); g.globalAlpha = .78 * al; const f0 = g.filter; g.filter = 'saturate(.25) sepia(.35) hue-rotate(150deg) brightness(1.05)'; wlSprAt('bus17', x, y, 'day', 'day', 0); g.filter = f0; g.globalCompositeOperation = 'lighter'; g.fillStyle = 'rgba(255,214,130,.6)';
  for (let i = 0; i < 6; i++) g.fillRect(x - 38 + i * 12, y - 34, 9, 9); g.restore();
  g.save(); g.globalAlpha = .45 * al; g.fillStyle = 'rgba(220,230,255,1)'; for (let i = 0; i < 6; i++) if (i !== 3) { g.beginPath(); g.arc(x - 34 + i * 12, y - 30, 2.5, 0, 7); g.fill(); g.fillRect(x - 36 + i * 12, y - 28, 5, 3); } g.restore();
  if (BUS32.st === 'stop' || BUS32.st === 'come') { const wx = x - 38 + 3 * 12; g.save(); g.globalAlpha = .9 * al; g.fillStyle = '#e8d8c0'; g.fillRect(wx + 2, y - 33, 5, 4); g.fillStyle = '#2a2230'; g.fillRect(wx + 2, y - 34, 5, 2); g.fillStyle = '#3a4458'; g.fillRect(wx + 1, y - 29, 7, 4); g.fillStyle = '#e8e4da'; g.fillRect(wx + 4, y - 29, 1, 3); g.fillStyle = '#b02a3a'; g.fillRect(wx + 4, y - 28, 1, 2);
    if (BUS32.st === 'stop') { g.fillStyle = 'rgba(240,230,210,.85)'; g.fillRect(wx + 7, y - 33, 2, 3); } g.restore(); } }
function wisps32Draw() { for (const w of BUS32.wisps) { const al = w.a * (w.up ? Math.max(0, 1 - w.up / 1.2) : 1); if (al <= 0) continue; const yy = w.y - (w.up ? w.up * 30 : 0) + Math.sin(anim * 3 + w.x) * 2;
    g.save(); g.globalAlpha = al * .85; const gr = g.createRadialGradient(w.x, yy - 10, 1, w.x, yy - 10, 16); gr.addColorStop(0, 'rgba(200,210,240,.9)'); gr.addColorStop(.6, 'rgba(120,110,170,.55)'); gr.addColorStop(1, 'rgba(60,50,100,0)');
    g.fillStyle = gr; g.beginPath(); g.ellipse(w.x, yy - 10, 10, 14, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(20,16,40,.9)'; g.fillRect(w.x - 4, yy - 13, 2, 3); g.fillRect(w.x + 2, yy - 13, 2, 3); g.restore(); }
  for (const a of BUS32.arr) { if (a.t >= 1.4) continue; const k = Math.min(1, a.t), x = a.x0 + (a.x1 - a.x0) * k, y = a.y0 + (a.y1 - a.y0) * k;
    g.save(); g.globalAlpha = a.t > 1 ? Math.max(0, 1 - (a.t - 1) / .4) : 1; g.strokeStyle = '#f0e6d0'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x - 14, y - 10); g.lineTo(x, y); g.stroke(); g.restore(); } }
// ---- hooks ------------------------------------------------------------------------------------------------------------------------
if (!window.__k32) {
  const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { vw(items_, a, b, t, n); if (scene !== 'wild') return; LOOK32.a = a; LOOK32.b = b; LOOK32.t = t;
    const hx = hero.x, hy = hero.y, near = (x, y, r) => Math.abs(x - hx) < r && Math.abs(y - hy) < r;
    if (near(FARM32.tree[0], FARM32.tree[1], 700)) {
      items_.push({x: FARM32.tree[0], y: FARM32.tree[1], hw: 30, hh: 96, d: () => f32('tree')});
      for (let y = FARM32.fence[1]; y <= FARM32.fence[2]; y += 22) if (Math.abs(y - FARM32.tree[1]) > 10) { items_.push({x: FARM32.fence[0], y, hw: 2, hh: 13, d: () => f32('post', FARM32.fence[0], y)}); if (y + 22 <= FARM32.fence[2] && !(FARM32.tree[1] > y - 4 && FARM32.tree[1] < y + 26)) items_.push({x: FARM32.fence[0], y: y + 11, hw: 1, hh: 10, d: () => f32('wire', FARM32.fence[0], y)}); }
      items_.push({x: FARM32.mm.hut[0], y: FARM32.mm.hut[1], hw: 22, hh: 40, d: () => wlSprAt('hut15', FARM32.mm.hut[0], FARM32.mm.hut[1], a, b, t)});
      for (const [x, y] of FARM32.mm.hives) items_.push({x, y, hw: 6, hh: 16, d: () => wlSprAt('hive15', x, y, a, b, t)});
      items_.push({x: FARM32.nm.shed[0], y: FARM32.nm.shed[1], hw: 28, hh: 44, d: () => wlSprAt('shedx17', FARM32.nm.shed[0], FARM32.nm.shed[1], a, b, t)});
      items_.push({x: FARM32.nm.fire[0], y: FARM32.nm.fire[1], hw: 8, hh: 6, d: () => { if (!E32().sick || E32().salt) wlSprAt('fire15', FARM32.nm.fire[0], FARM32.nm.fire[1], a, b, t); }});
      items_.push({x: FARM32.mm.cot[0], y: FARM32.mm.cot[1], hw: 8, hh: 8, d: () => wlSprAt('swag15', FARM32.mm.cot[0], FARM32.mm.cot[1], a, b, t)});
      items_.push({x: FARM32.nm.cot[0], y: FARM32.nm.cot[1], hw: 8, hh: 8, d: () => wlSprAt('swag15', FARM32.nm.cot[0], FARM32.nm.cot[1], a, b, t)}); }
    if (near(BENCH32[0], BENCH32[1], 600)) items_.push({x: BENCH32[0], y: BENCH32[1] - 2, hw: 14, hh: 8, d: () => f32('bench', BENCH32[0], BENCH32[1] - 2)});
    if (near(STOP32.x, STOP32.y, 700)) { items_.push({x: STOP32.x, y: STOP32.y, hw: 16, hh: 40, d: () => f32('stop', STOP32.x, STOP32.y)}); items_.push({x: BUS32.x, y: BUS32.y, hw: 50, hh: 50, d: bus32Draw}); }
    if (BUS32.wisps.length || BUS32.arr.length) items_.push({x: hx, y: hy + 400, hw: 1, hh: 1, d: wisps32Draw});
    if (E32().arrows && !story.ranger) for (const [x, y] of (E32().fell || [])) if (near(x, y, 600)) items_.push({x, y, hw: 4, hh: 10, d: () => f32('mark', x, y)});
    if (E32().arrows && !story.ranger) for (const [x, y] of MARKS32) if (near(x, y, 600)) items_.push({x, y, hw: 4, hh: 10, d: () => f32('mark', x, y)}); };
  const sa = story13After; story13After = function (dt) { sa(dt); vhStep(); ring32Step(dt); bus32Step(dt); const e = E32();
    if (e.bus === 2 && !e.flowers && (S17().hd || 0) > 0 && hour > 5 && hour < 16 && scene === 'wild' && Math.hypot(hero.x - STOP32.x, hero.y - STOP32.y) > 400) e.flowers = 1;
    if (e.bus === 3) { const days = Math.max(0, (S17().hd || 0) - (e.busHd || 0)); coat32.pale = 1 - Math.min(.45, days * .15); coat32.grey = days; }
    if (e.arrows && !story.ranger && scene === 'wild' && Math.hypot(hero.x - CAMP_BACK.x, hero.y - CAMP_BACK.y) < 90 && !cut && !convo) meet32(); };
  window.__k32 = {ev: s => eval(s)};
}
// solid things: the shed, the hut, the hives, the tree's trunk, the fence posts, the stop's pole and bench
{ const SOL32 = [[442, 2978, 500, 2998], [682, 2972, 722, 2988], [736, 3006, 748, 3014], [752, 3016, 764, 3024], [579, 2988, 591, 3000], [1985, 3604, 2014, 3612], [2012, 3608, 2018, 3614]];
  const wb = wlBlock; wlBlock = function (x, y) { if (scene === 'wild') {
      // the haven's south gate and postern, shut from outside except when they're open (v17GateBlock still used the old land's y)
      if (y > GATE17.y - 14 && y < GATE17.y + 4 && hero.y > GATE17.y - 2 && ((x > GATE17.arch[0] && x < GATE17.arch[1]) || (x > GATE17.post[0] && x < GATE17.post[1])) && !v17GateOpen()) return true;
      for (const [x0, y0, x1, y1] of SOL32) if (x >= x0 && x <= x1 && y >= y0 && y <= y1) return true;
      if (Math.abs(x - FARM32.fence[0]) < 2 && y > FARM32.fence[1] && y < FARM32.fence[2]) return true; }
    return wb(x, y); }; }
// ---- the hand-off: the arrows lead to a fire under the haven's back wall (M3 rebuilds this as the Arrow Tree) -----------------------
{ const rs0 = rangerStep; rangerStep = function (dt) { const S = story, e = E32(); if (S.dogGone && !S.ranger && !e.arrows) { RNG17.st = 'off'; return; } if (S.dogGone && !S.ranger && e.arrows && RNG17.st !== 'camp') { RNG17.st = 'camp'; rngAt(CAMP_BACK.x, CAMP_BACK.y, 0); return; } return rs0(dt); }; }
function meet32() { const e = E32(), s = S17(); if (e.met32) return; e.met32 = 1;
  say2([['boy', 'A small fire under the haven\'s back wall. A young man with a bow and a sack of old things, sitting very still.'], ['boy', 'Arrows in a bundle by his knee. Same fletching as the ones in the ground.'],
    ['ranger', 'You walked the old highway. Alone. At night.'], ['boy', 'Those were yours.'], ['ranger', 'Don\'t do it again. I haven\'t got that many.'],
    ['ranger', '...They turned me away too. Same gate. Years back.'], ['ranger', 'I\'ll walk with you. It\'s just... worse, alone.']],
    () => { RNG17.st = 'off'; beat('ranger'); s.outT = 0; questSync(); saveGame('ranger'); setTimeout(() => kcHint17('pass'), 600); }); }
// ---- quest lines ----------------------------------------------------------------------------------------------------------------
{ const q0 = questText; questText = function () { const S = story, s = (S.s17 ? S17() : null); if (s && m2On() && S.ranger && !s.vouched) { s.vouched = true; try { return q0(); } finally { s.vouched = false; } } if (!s || !m2On() || S.ranger) return q0();
    const e = E32();
    if (!s.vouched) {
      if (!e.told) return q0();
      if (!e.hands) return vhOpen() ? (insideHaven32() ? 'Ask after her. The bell\'s at one.' : 'Visiting hour. In, before the bell.') : hour < 12 ? 'Visiting hour\'s at noon.' : 'Missed it. Noon tomorrow.';
      if (!e.met) return 'Somewhere to sleep, close enough to come back.';
      if (e.paid) return !e.bus ? ((hour >= 17 && hour < 23.5) ? 'The bus stop on the old highway. The twenty-past.' : 'The old highway, at dusk. Her long way round.') : !e.arrows ? 'Stay put.' : 'The arrows all point one way.';
      if (e.sick && !e.eat) return mmUp() ? 'He\'s sick. The other one should know.' : 'He\'s sick. The other one talks in the mornings.';
      if (e.eat && !e.salt) return 'Soup, for over the fence. Don\'t say who from.';
      if (e.salt) return mmUp() ? 'It wants salt, he says.' : 'It wants salt, he says. Mornings, over the fence.';
      if (e.carry === 'mm') return mmUp() ? 'Word for word, over the fence.' : 'Word for word, over the fence. He talks in the mornings.';
      if (e.carry === 'nm') return nmUp() ? 'Word for word, over the fence.' : 'Word for word, over the fence. He talks after dark.';
      return 'The two farms on the line.'; }
    if (!e.trade) return q0();
    if (!e.bus) return (hour >= 17 && hour < 23.5) ? 'The bus stop on the old highway. The twenty-past.' : 'The old highway, at dusk. Her long way round.';
    if (!e.arrows) return 'Stay put.';
    return 'The arrows all point one way.'; }; }
// ---- a small card helper (dim, a line, change the world, undim) ----------------------------------------------------------------
function card32(text, change, after) { runCut([{at: 0, fn: () => { talkClose(); sayEl && sayEl.classList.remove('on'); document.body.classList.add('carding'); }}, {at: 0, dur: 1.0, during: k => { cardDim = k; }},
  {at: 1.2, fn: () => { cardText = text; }}, {at: 4.6, fn: () => { cardText = ''; change && change(); }},
  {at: 4.8, dur: 1.2, during: k => { cardDim = 1 - k; if (k > .5) document.body.classList.remove('carding'); }},
  {at: 6.2, fn: () => { cardDim = 0; document.body.classList.remove('carding'); saveGame('card32'); questSync(); after && after(); }}]); }
Object.assign(ITEMS, {egg32: {name: 'Two eggs', key: false, d: 'Paid in eggs and terrible advice.'}, soup32: {name: 'A jar of soup', key: true, d: 'A spoon tied to the lid with string. Don\'t say who it\'s from.'}});
