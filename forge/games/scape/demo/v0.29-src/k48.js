// =====================================================================================================================
// v0.29 · EP 21 "ACROSS ANYWAY" (k48.js, loads after k47). M8. The Act 1 finale: quiet and big.
//   Image: her lamp, lit again for the first time since the humming dark, hung on the ferry's bow.
//   Feeling: leaving is how you keep things. (Never said.)
//   The ferry out of the port at night. Two rooms at sea: SCENES.ferry48 (the deck) and SCENES.hold48 (the hold, cargo).
//   papers === 'false' (on the list, on deck): the last look back from the stern rail is a slow wordless pan of the whole land he
//     crossed, port to ranch, going down under the horizon. Anything else ('cargo'): out past the cove the hand shuts the cargo
//     below till the heads; he gets the land going by as sounds in the dark, a strip of light through the planks.
//   A ferry hand steered by a light inland one night (the lighthouse, ep 15). A passenger: the city over the water knows all
//   about the rot and the night things; it's everywhere over there, the city's built against it (one light hint, never explained).
//   The lamp (item lamp34) lit with the keeper's measure (item measure38), hung on the bow. Then the long crossing: wordless
//   panels of time at sea (stars, rain, storm, still dawn, winter, summer), the lamp kept lit; then "End of Act 1".
// Hand-off in: S17().e47.done (k47): party on the ferry's deck at the port jetty, night 23.2.
// Hand-off out: S17().e48 = {done: 1}; after the end card the player is left on the deck room, free to walk, lamp lit (no doors).
// =====================================================================================================================
const E48 = () => { const s = S17(); if (!s.e48 || typeof s.e48 !== 'object') s.e48 = {}; return s.e48; };
const pre48 = () => !!story.s17 && !!(S17().e47 && S17().e47.done);
const on48 = () => pre48() && !E48().done;
const deck48 = () => S17().papers === 'false';
const hasW48 = () => party.some(p => p.id === 'witch');
const W48 = l => hasW48() ? [['witch', l]] : [];
const at48 = () => scene === 'ferry48' || scene === 'hold48';
// ---- the deck (laid out by how it works) ------------------------------------------------------------------------------------------
// 320x180, the ferry seen from above, bow to the east (where it's going), stern to the west (where it's been). Wheelhouse aft
// (the skipper steers looking forward over the deck), the hold hatch amidships (cargo goes straight down into the belly), crates
// lashed either side of the hatch where they were swung aboard, a bench along the lee rail for the passengers, the bow post with
// its hook right forward (a light there is for being seen coming). The stern rail looks back over the wake.
const F48 = {entry: [200, 112], hand: [192, 78], pax: [122, 122], bow: [290, 98], stern: [44, 98], hatch: [164, 95], kid: [258, 112]};
const SEA48 = ['#060c18', '#0a1424', '#12203a', '#1e3456', '#3a5a80'];
r17Make('ferry48', R => { const {q, P} = R; P(0, 0, 320, 180, SEA48[1]);
  for (let y = 0; y < 180; y += 3) for (let x = (y * 7) % 13; x < 320; x += 13) P(x, y, 5, 1, (x + y) % 3 ? SEA48[0] : SEA48[2]);
  // the hull: a black hull, white band, the deck planks inside it
  const hull = [[28, 54], [236, 54], [312, 98], [236, 142], [28, 142]], deck = [[34, 60], [234, 60], [302, 98], [234, 136], [34, 136]];
  q.fillStyle = '#3a2418'; q.beginPath(); hull.forEach(([x, y], i) => i ? q.lineTo(x, y) : q.moveTo(x, y)); q.closePath(); q.fill();
  q.fillStyle = '#c8a060'; q.beginPath(); [[30, 56], [236, 56], [309, 98], [236, 140], [30, 140]].forEach(([x, y], i) => i ? q.lineTo(x, y) : q.moveTo(x, y)); q.closePath(); q.fill();
  q.fillStyle = '#9a6a44'; q.beginPath(); deck.forEach(([x, y], i) => i ? q.lineTo(x, y) : q.moveTo(x, y)); q.closePath(); q.fill();
  q.save(); q.beginPath(); deck.forEach(([x, y], i) => i ? q.lineTo(x, y) : q.moveTo(x, y)); q.closePath(); q.clip();
  for (let y = 61; y < 136; y += 4) { const k = (y / 4) | 0; P(34, y, 270, 1, '#6a4e34'); P(34 + (k % 5) * 41, y - 3, 1, 3, '#5a4030'); } q.restore();
  // rails (top and bottom), the stern rail
  P(34, 58, 202, 2, '#e8c070'); P(34, 136, 202, 2, '#b88a3a'); P(30, 58, 3, 82, '#e8c070'); for (let y = 62; y < 136; y += 8) P(31, y, 1, 4, '#5a3e2c'); for (let x = 40; x < 232; x += 12) { P(x, 57, 2, 2, '#5a3e2c'); P(x, 136, 2, 2, '#5a3e2c'); }
  // wheelhouse aft: red roof lip, white walls, two windows forward
  { const OL = '#22202a'; P(45, 31, 61, 53, OL);                                                                       // outline
    P(46, 32, 58, 32, '#7a5034'); P(46, 32, 58, 1, '#b88a5a'); for (let y = 36; y < 62; y += 4) P(48, y, 54, 1, '#5a3a26'); P(100, 33, 4, 31, '#4a3020');   // roof, seen from above
    P(46, 62, 58, 3, '#b88a3a'); P(46, 62, 58, 1, '#e8c070');                                                            // red trim at the roof edge
    P(46, 65, 58, 18, '#8a6040'); for (let x = 46; x < 104; x += 5) P(x, 65, 1, 18, '#6a4832'); P(46, 65, 58, 1, '#5a3a26'); P(46, 65, 2, 18, '#b88a5a'); P(98, 65, 6, 18, '#5a3e2c'); P(46, 82, 58, 1, '#5a5e6a');   // the front wall, lit left, shadow right
    P(58, 69, 11, 14, '#3a2a22'); P(59, 70, 9, 12, '#4e3a2e'); P(66, 76, 1, 1, '#c8a060');                               // the door
    for (const wx of [74, 86]) { P(wx, 69, 8, 6, '#3a3a44'); P(wx + 1, 70, 6, 4, '#ffd884'); P(wx + 1, 70, 6, 1, '#fff0b8'); }
    P(104, 44, 2, 10, '#ffd884'); P(104, 58, 2, 4, '#ffd884'); }
  // the hatch amidships: a lidded square of boards, iron ring
  P(150, 86, 30, 20, '#4a3226'); P(151, 87, 28, 18, '#6a4832'); for (let x = 151; x < 179; x += 6) P(x, 87, 1, 18, '#4a3226'); P(163, 94, 4, 3, '#a8aeb8');
  // crates lashed either side of it; the bench along the lee rail
  for (const [x, y] of [[214, 64], [130, 64], [222, 120]]) { r17Box(R, x, y + 12, 18, 6, 6, RW.wood, {free: true}); P(x + 8, y, 1, 12, '#3a2418'); P(x, y + 8, 18, 1, '#3a2418'); }
  P(100, 126, 46, 6, '#5a3a28'); P(100, 126, 46, 1, '#8a6040');
  // a coil of rope, a bucket by the wheelhouse door
  for (let r = 0; r < 3; r++) { q.strokeStyle = '#b8945c'; q.beginPath(); q.ellipse(252, 76, 7 - r * 2, 4 - r, 0, 0, Math.PI * 2); q.stroke(); }
  P(84, 84, 6, 6, '#5a6470'); P(84, 84, 6, 1, '#9aa4ae');
  // the bow post with its hook
  P(288, 90, 4, 12, '#3a2a22'); P(289, 90, 2, 1, '#8a6040'); P(291, 86, 1, 5, '#6a6474');
  // the hull's near side under the lee rail (already in the night): planked, a gold band, gunports, the dark waterline, a broken reflection
  for (let x = 30; x < 300; x++) { const top = x > 236 ? Math.round(140 - (x - 236) * .6) : 140, bot = x > 236 ? Math.round(156 - (x - 236) * .9) : 156;
    for (let y = top; y < bot; y++) { const d = y - top; P(x, y, 1, 1, d === 0 ? '#a8884e' : d === 4 ? '#7a6234' : y >= bot - 2 ? '#06040a' : (d === 7 && x % 16 < 4) ? '#0a0608' : y % 3 === 0 ? '#22160e' : '#33221a'); }
    if (x < 236 && (x * 7) % 11 < 6) P(x, 158 + (x % 3), 1, 1, '#1a1a28'); }
  // deck dressing: barrels lashed by the bow rail, a lantern on the wheelhouse corner
  for (const [x, y] of [[246, 116], [254, 120]]) { P(x, y, 8, 9, '#3a2418'); P(x + 1, y + 1, 6, 7, '#6a4a2a'); P(x + 1, y + 3, 6, 1, '#2a2a30'); P(x + 1, y + 1, 6, 1, '#8a6a40'); }
  P(106, 74, 1, 6, '#24242c'); P(105, 80, 3, 4, '#24242c'); P(106, 81, 1, 2, '#ffd884');
  for (const [mx, my] of [[112, 60], [200, 60]]) { q.save(); q.globalAlpha = .28; P(mx + 2, my + 1, 30, 2, '#1a1012'); P(mx + 14, my - 14, 2, 30, '#1a1012'); for (let i = 0; i < 18; i++) { P(mx - 18 + i, my - 30 + i * 2, 1, 1, '#1a1012'); P(mx + 4 + i, my + 4 + i * 2, 1, 1, '#1a1012'); } q.restore(); }
  // it's night out here: the whole boat takes the dark (the sea is already night), then the lit windows go back in
  q.save(); q.beginPath(); hull.forEach(([x, y], i) => i ? q.lineTo(x, y) : q.moveTo(x, y)); q.closePath(); q.rect(44, 30, 63, 55); q.clip();
  q.globalCompositeOperation = 'multiply'; q.fillStyle = 'rgb(104,116,168)'; q.fillRect(0, 0, 320, 180); q.restore();
  for (const wx of [74, 86]) { P(wx + 1, 70, 6, 4, '#ffd884'); P(wx + 1, 70, 6, 1, '#fff0b8'); } P(104, 44, 2, 10, '#ffd884'); P(104, 58, 2, 4, '#ffd884'); },
  {entry: F48.entry, exit: {x0: -60, x1: -50, y0: -60, y1: -50}, lights: [[100, 58, 30, .5], [106, 82, 46, .55], [290, 98, 30, .3]],
   block: [[[0, 0], [320, 0], [320, 66], [0, 66]], [[0, 134], [320, 134], [320, 180], [0, 180]], [[0, 0], [40, 0], [40, 180], [0, 180]],
     [[232, 60], [320, 60], [320, 92], [290, 92]], [[232, 136], [290, 104], [320, 104], [320, 136]], [[284, 92], [320, 92], [320, 104], [284, 104]],
     [[44, 30], [106, 30], [106, 84], [44, 84]], [[148, 88], [182, 88], [182, 106], [148, 106]], [[128, 62], [150, 62], [150, 78], [128, 78]], [[212, 62], [234, 62], [234, 78], [212, 78]],
     [[220, 118], [242, 118], [242, 132], [220, 132]], [[98, 124], [148, 124], [148, 136], [98, 136]], [[244, 70], [262, 70], [262, 82], [244, 82]], [[244, 114], [264, 114], [264, 130], [244, 130]]]});
ROOMS17.push('ferry48'); INTERACT.ferry48 = INTERACT.ferry48 || [];
SCENES.ferry48 = {w: 320, h: 180, room: true, doors: []};
// ---- the hold: under the deck, ribs and crates, no window; the light comes through the gaps in the planks overhead -----------------
const H48 = {entry: [196, 118], sit: [112, 120], ladder: [164, 70]};
r17Make('hold48', R => { const {P} = R; P(0, 0, 320, 180, '#040306');
  P(40, 40, 240, 112, '#120e10'); for (let x = 40; x < 280; x += 22) { P(x, 40, 4, 112, '#1e1612'); P(x, 40, 1, 112, '#2a1e18'); }        // the ribs
  for (let y = 60; y < 150; y += 5) P(40, y, 240, 1, '#0c0a0c');
  P(40, 30, 240, 10, '#1a1210'); for (let x = 40; x < 280; x += 10) P(x, 30, 9, 10, '#22170f');                                  // planks overhead (the deck)
  for (let y = 44; y < 76; y += 6) P(158, y, 12, 2, '#3a2a1e'); P(157, 40, 2, 38, '#2a1e16'); P(169, 40, 2, 38, '#2a1e16');        // ladder up to the hatch
  for (const [x, y] of [[60, 70], [80, 82], [226, 74], [246, 90], [236, 128], [58, 128]]) { r17Box(R, x, y + 16, 22, 8, 8, ['#0c0608', '#1e1410', '#2a1e16', '#3a2a1e', '#4e3a28'], {deep: 18, plain: true}); P(x + 10, y + 1, 2, 7, '#160e0a'); } },
  {entry: H48.entry, exit: {x0: -60, x1: -50, y0: -60, y1: -50}, lights: [],
   block: [[[0, 0], [320, 0], [320, 78], [0, 78]], [[0, 0], [44, 0], [44, 180], [0, 180]], [[276, 0], [320, 0], [320, 180], [276, 180]], [[0, 148], [320, 148], [320, 180], [0, 180]],
     [[78, 80], [104, 80], [104, 100], [78, 100]], [[244, 88], [270, 88], [270, 108], [244, 108]], [[234, 126], [260, 126], [260, 146], [234, 146]], [[56, 126], [82, 126], [82, 146], [56, 146]]]});
ROOMS17.push('hold48'); INTERACT.hold48 = INTERACT.hold48 || [];
SCENES.hold48 = {w: 320, h: 180, room: true, doors: []};
// ---- people ----------------------------------------------------------------------------------------------------------------------
Object.assign(ROLES, {hand48: 'Ferry hand', pax48: 'Passenger'});
const hand48 = npc32('hand48', 'ferry48', F48.hand[0], F48.hand[1], 0, () => pre48(), f => handTalk48(f), {face: 1});
const pax48 = npc17('pax48', 'ferry48', F48.pax[0], F48.pax[1], 6, true, () => pre48(), f => paxTalk48(f), {face: 1});
SPK.hand48 = () => [hand48.x, hand48.y, hand48.y - 31]; SPK.pax48 = () => [pax48.x, pax48.y, pax48.y - 31];
const KID48 = {at() { if (scene === 'hold48') return [hero.x + (hero.dir === 2 ? 12 : -12), hero.y + 3]; return E48().lamp ? [F48.bow[0] - 26, F48.bow[1] + 10] : [hero.x + (hero.dir === 2 ? 12 : -12), hero.y + 3]; }};
{ const sk = SPK.kid47; SPK.kid47 = () => { if (!at48()) return sk ? sk() : [hero.x, hero.y, hero.y - 30]; const [x, y] = KID48.at(); return [x, y, y - 22]; }; }
// ---- sound (own gain, same context as k34): the engine under everything; the land going by for the hold ---------------------------
const AU48 = {eng: null, g: null};
function au48Out() { const ac = AU34.ac; if (!ac) return null; if (!AU48.g) { AU48.g = ac.createGain(); AU48.g.gain.value = 0; AU48.g.connect(ac.destination); } return AU48.g; }
function au48Noise(sec) { const ac = AU34.ac, b = ac.createBuffer(1, ac.sampleRate * sec | 0, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b; }
function snd48(kind) { const ac = AU34.ac, out = au48Out(); if (!ac || !out) return; const t = ac.currentTime; try {
  const env = (node, a, peak, dur) => { const g_ = ac.createGain(); g_.gain.setValueAtTime(0, t + a); g_.gain.linearRampToValueAtTime(peak, t + a + .02); g_.gain.exponentialRampToValueAtTime(.0001, t + a + dur); node.connect(g_); g_.connect(out); return g_; };
  if (kind === 'bell') for (const [a, f] of [[0, 660], [1.6, 660], [3.4, 622]]) { for (const m of [1, 2.76]) { const o = ac.createOscillator(); o.type = 'sine'; o.frequency.value = f * m; env(o, a, m === 1 ? .22 : .06, 2.6); o.start(t + a); o.stop(t + a + 2.8); } }
  if (kind === 'dog') for (const a of [0, .32, 1.4]) { const o = ac.createOscillator(), lp = ac.createBiquadFilter(); o.type = 'square'; o.frequency.setValueAtTime(320, t + a); o.frequency.exponentialRampToValueAtTime(180, t + a + .14); lp.type = 'lowpass'; lp.frequency.value = 700; o.connect(lp); env(lp, a, .07, .18); o.start(t + a); o.stop(t + a + .3); }
  if (kind === 'surf') { const s = ac.createBufferSource(), lp = ac.createBiquadFilter(), g_ = ac.createGain(); s.buffer = au48Noise(7); lp.type = 'lowpass'; lp.frequency.value = 520; s.connect(lp); lp.connect(g_); g_.connect(out);
    g_.gain.setValueAtTime(0, t); g_.gain.linearRampToValueAtTime(.32, t + 2.2); g_.gain.linearRampToValueAtTime(.08, t + 3.6); g_.gain.linearRampToValueAtTime(.26, t + 5); g_.gain.linearRampToValueAtTime(0, t + 7); s.start(t); s.stop(t + 7); }
  if (kind === 'wick') { const s = ac.createBufferSource(), bp = ac.createBiquadFilter(); s.buffer = au48Noise(.6); bp.type = 'bandpass'; bp.frequency.value = 2400; s.connect(bp); env(bp, 0, .12, .5); s.start(t); s.stop(t + .6); }
  } catch (e) {} }
function au48Step() { const ac = AU34.ac; if (!ac) return; const out = au48Out(), live = at48() && !TITLE && (on48() || cut);
  out.gain.setTargetAtTime(live ? au34Vol() : 0, ac.currentTime, .3);
  if (live && !AU48.eng) { try { const o = ac.createOscillator(), lp = ac.createBiquadFilter(), g_ = ac.createGain(); o.type = 'sawtooth'; o.frequency.value = 44; lp.type = 'lowpass'; lp.frequency.value = 110; g_.gain.value = 0;
      o.connect(lp); lp.connect(g_); g_.connect(out); o.start(); AU48.eng = {o, g: g_}; } catch (e) {} }
  if (AU48.eng) AU48.eng.g.gain.setTargetAtTime(!live ? 0 : scene === 'hold48' ? .2 : .07, ac.currentTime, .4); }
// ---- the way out: the port goes small; deck people stay up, cargo goes below till the heads -----------------------------------------
function start48() { const e = E48(); if (e.st) return; e.st = 1; const deck = deck48();
  runCut([{at: 0, fn: () => { talkClose(); document.body.classList.add('carding'); }}, {at: 0, dur: 1.2, during: k => { cardDim = k; }},
    {at: 1.3, fn: () => { cardText = deck ? 'The jetty lamps go small. Then the cove. Then the shore is just the dark where the land is.' : 'The lines come off. The cove goes by somewhere over your head.'; }},
    {at: 5.4, fn: () => { cardText = ''; hour = Math.max(hour, 23.4); if (deck) __scape.setScene('ferry48', F48.entry[0], F48.entry[1], 0); else __scape.setScene('hold48', H48.entry[0], H48.entry[1], 3); }},
    {at: 5.6, dur: 1.3, during: k => { cardDim = 1 - k; if (k > .5) document.body.classList.remove('carding'); }},
    {at: 7.0, fn: () => { cardDim = 0; document.body.classList.remove('carding'); questSync(); saveGame('ferry-out');
      if (deck) say2([['ranger', '...'], ...W48('I don\'t like boats. I want that on the record.'), ['kid47', '(She\'s found the rail, and she\'s holding on to it with both hands.)']]);
      else say2([['boy', 'Dark. Crates. The engine, right up through the soles of your feet.'], ['boy', 'Over your head, a strip of light between two planks.'], ...W48('Lovely. A box in a box.')]); }}]); }
// ---- the hold: the land goes by, and he's not there to look at it -------------------------------------------------------------------
const HOLD48 = {slit: 0};
function hold48() { const e = E48(); if (e.hold) return;
  const C = (t, txt) => ({at: t, fn: () => { cardText = txt; }});
  runCut([{at: 0, fn: () => { talkClose(); document.body.classList.add('carding'); }}, {at: 0, dur: 1, during: k => { cardDim = .55 * k; }},
    {at: 0, dur: 21, during: k => { HOLD48.slit = k; }},
    C(1.2, 'You sit with your back to the ribs of the boat. Knees up.'), C(4.4, ''),
    {at: 5, fn: () => snd48('dog')}, C(5.4, 'A dog, somewhere on the shore. Then not.'), C(8.6, ''),
    {at: 9.2, fn: () => snd48('bell')}, C(9.6, 'The bell on the heads, going by.'), C(13.6, ''),
    {at: 14, fn: () => snd48('surf')}, C(14.6, 'Surf on the reef. Then the swell comes under, long and slow.'), C(19, 'Then only the engine.'), C(21.6, ''),
    {at: 22, dur: 1.2, during: k => { cardDim = .55 * (1 - k); if (k > .5) document.body.classList.remove('carding'); }},
    {at: 23.4, fn: () => { cardDim = 0; document.body.classList.remove('carding'); e.hold = 1; saveGame('ferry-hold');
      say2([['hand48', '(The hatch lifts. A square of night, and stars in it.)'], ['hand48', 'Heads are behind us. Up you come.']], () => {
        __scape.setScene('ferry48', F48.hatch[0] + 4, F48.hatch[1] + 18, 0); questSync(); saveGame('ferry-up'); }); }}]); }
INTERACT.hold48.push({x: H48.sit[0], y: H48.sit[1], r: 18, label: 'to sit', badge: [H48.sit[0], H48.sit[1] - 30], when: () => on48() && !E48().hold, act: hold48});
INTERACT.hold48.push({x: H48.ladder[0], y: H48.ladder[1] + 12, r: 16, label: 'to look', badge: [H48.ladder[0], H48.ladder[1] - 30], when: () => on48() && !E48().hold, act() {
  say2([['boy', 'The hatch is shut. A crack of light all the way round it, like a lid on a lamp.']]); }});
// ---- talk on deck -------------------------------------------------------------------------------------------------------------------
function handTalk48(f) { const e = E48();
  if (!e.hand) return say2([['hand48', 'Calm one tonight.'], ['hand48', 'Had a night not long back, black as the hold. No moon. Lost the shore altogether.'],
    ['hand48', 'Then there was a light. Inland, up on a rise. Going round and round.'], ['hand48', 'We steered by it. Thought we\'d gone mad.'],
    ['hand48', 'There\'s no light up there. Never has been.'], ['ranger', '(He looks at you. Then at the water.)'], ['boy', '...']], () => { e.hand = 1; questSync(); saveGame('ferry-hand'); });
  say2([['hand48', ['Tide\'s with us.', 'She rolls a bit past the heads. Then she settles.', 'Long way over. Longer than people think.', 'Skipper\'s been doing this run since before I could swim. Still can\'t.'][f.line++ % 4]]]); }
function paxTalk48(f) { const e = E48();
  if (!e.pax) return say2([['pax48', 'First time over?'], ['boy', 'Yeah.'], ['pax48', 'Thought so. You\'ve got that side all over your boots.'],
    ['pax48', 'Them things that come out at night.'], ['pax48', 'Over there they know all about that, love.'],
    ...W48('...Lovely.'), ['pax48', '(She goes back to her basket of eggs, like she\'s told you where the shops are.)']],
    () => { e.pax = 1; questSync(); saveGame('ferry-pax'); });
  say2([['pax48', ['Eggs. Can\'t get a decent egg over there.', 'Over and back, twice a year. Every time I say it\'s the last.', 'You\'ve got a good face for a long trip. Some don\'t.'][f.line++ % 3]]]); }
// ---- the lamp at the bow --------------------------------------------------------------------------------------------------------------
function lamp48() { const e = E48(); if (e.lamp) return say2([['boy', ['Her lamp, on the hook at the bow. It swings a little with the boat, and the flame stays put.', 'The light goes out ahead of the boat, onto the water, where nobody\'s been yet.'][(e.ln = (e.ln || 0) + 1) % 2]]]);
  if (!items.has('lamp34')) return say2([['boy', 'A hook on the bow post. Nothing on it.']]);
  const m = items.has('measure38');
  say2([['boy', 'Her lamp. Brass, off the kitchen hook. Cold since the night the dark hummed.'],
    ...(m ? [['boy', 'The little bottle the keeper made you keep. You pull the rag out with your teeth.'], ['boy', 'Just enough. He measured it.']] : [['boy', 'A splash of oil from the hand\'s can. Just enough.']]),
    ...(items.has('line40') ? [['boy', 'One of her new wicks, out of the waxed paper.']] : []),
    ['boy', 'The wick takes it slowly. Then all at once.'], ['boy', 'You hang it on the hook at the bow. It swings, and settles.'],
    ['kid47', '...That\'s nice, that.'], ['boy', 'Yeah. It is.'], ['ranger', '(He moves his crate a bit closer to it, and sits.)'], ['kid47', '(She\'s asleep against your arm. Still holding your sleeve.)']],
    () => { e.lamp = 1; if (m) items.delete('measure38'); snd48('wick'); ITEMS.lamp34.d = 'Brass, off the kitchen hook. Lit, on the bow of the ferry.'; uiSync(); questSync(); saveGame('ferry-lamp'); });
  setTimeout(() => snd48('wick'), 1200); }
INTERACT.ferry48.push({x: F48.bow[0] - 10, y: F48.bow[1], r: 18, label: () => E48().lamp ? 'to look' : items.has('lamp34') ? 'to hang the lamp' : 'to look', badge: [F48.bow[0], F48.bow[1] - 34], when: () => pre48(), act: lamp48});
// ---- the last look back (deck: the whole land, a slow wordless pan; cargo: only water by now) ---------------------------------------
const PAN48 = {on: false, t: 0, prof: null};
function look48() { const e = E48();
  if (e.look) return say2([['boy', 'The wake, going white behind the boat, and then not.']]);
  if (!deck48()) return say2([['boy', 'Nothing back there now. Just the water, and the wake going white.']], () => { e.look = 1; questSync(); });
  runCut([{at: 0, fn: () => { talkClose(); document.body.classList.add('carding'); }}, {at: 0, dur: 1.2, during: k => { cardDim = k; }},
    {at: 1.2, fn: () => { PAN48.on = true; PAN48.t = 0; }}, {at: 1.2, dur: 22, during: k => { PAN48.t = k; }},
    {at: 23.3, fn: () => { PAN48.on = false; PAN48.t = 0; }}, {at: 23.3, dur: 1.2, during: k => { cardDim = 1 - k; if (k > .5) document.body.classList.remove('carding'); }},
    {at: 24.6, fn: () => { cardDim = 0; document.body.classList.remove('carding'); e.look = 1; saveGame('ferry-look');
      say2([['ranger', '(He stands at the rail with you till there\'s nothing left to look at. Then a bit longer.)']], () => questSync()); }}]); }
INTERACT.ferry48.push({x: F48.stern[0] + 4, y: F48.stern[1], r: 18, label: () => 'to look back', badge: [F48.stern[0] - 4, F48.stern[1] - 34], when: () => pre48(), act: look48});
INTERACT.ferry48.push({x: F48.hatch[0], y: F48.hatch[1] - 12, r: 14, label: 'to look', badge: [F48.hatch[0], F48.hatch[1] - 26], when: () => pre48(), act() {
  say2([['boy', deck48() ? 'The hold. Crates, and whatever else goes over without a name.' : 'The hold. A strip of light all the way round the lid. You know what it looks like from underneath.']]); }});
// the land's profile from the sea, west to east, out of the blueprint itself (the highest ground in each column)
function prof48() { if (PAN48.prof) return PAN48.prof; const w = WL.w, h = WL.h, n = Math.ceil(w / 8), P = new Float32Array(n), B = new Uint8Array(n);
  const nz = x => Math.sin(x * .013) * .5 + Math.sin(x * .037 + 1.3) * .3 + Math.sin(x * .11 + 2.1) * .15;   // the lie of the ground between the levels
  for (let i = 0; i < n; i++) { let m = 0, s = 0, c = 0, bb = 0; for (let y = 0; y < h; y += 24) { const v = l21v(i * 8, y), lv = v & 7; s += lv; c++; if (lv > m) { m = lv; bb = (v >> 3) & 15; } }
    P[i] = Math.max(.4, m * .55 + (s / c) * 1.1 + 1 + nz(i * 8) * 1.4); B[i] = bb; }
  const S = new Float32Array(n); for (let i = 0; i < n; i++) { let s = 0, c = 0; for (let j = -4; j <= 4; j++) { const k = i + j; if (k >= 0 && k < n) { s += P[k]; c++; } } S[i] = s / c; }
  PAN48.prof = {S, B, n}; return PAN48.prof; }
const PL48 = {windmill: 480, ranch: 1152, haven: 1152, lighthouse: 4704, overpass: 4128, kindle: 4560, port: 5280, fells: 6048};
function pan48Draw() { const t = PAN48.t * 22, {S, B, n} = prof48(), WW = WL.w;
  g.setTransform(1, 0, 0, 1, 0, 0);
  const sky = g.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#04050e'); sky.addColorStop(.6, '#0e1630'); sky.addColorStop(.62, '#0a1222'); sky.addColorStop(1, '#03060c');
  g.fillStyle = sky; g.fillRect(0, 0, W, H);
  let r = 11; const R = () => (r = (r * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < 140; i++) { const x = R() * W | 0, y = R() * H * .58 | 0, b = .3 + .7 * R(); g.fillStyle = `rgba(220,228,255,${(b * (.6 + .4 * Math.sin(anim * 1.3 + i))).toFixed(2)})`; g.fillRect(x, y, 1, 1); }
  // the view: pan from the port back west to where it all started, then pull out to the whole land, then the land goes under
  const ease = k => k < 0 ? 0 : k > 1 ? 1 : k * k * (3 - 2 * k);
  const a = ease(t / 11), b = ease((t - 11.5) / 4), c = ease((t - 16) / 5.5);
  const wid0 = 1700, cx0 = 5300 + (760 - 5300) * a, wid = wid0 + (WW * 1.05 - wid0) * b, cx = cx0 + (WW / 2 - cx0) * b;
  const x0 = cx - wid / 2, sc = W / wid, hz = Math.round(H * .6), hk = (H * .26) / 9 * (1 - b * .55), sink = c * (H * .36 + 6);
  const X = wx => (wx - x0) * sc, Y = lv => hz - (2 + lv * hk) + sink;
  // the land, a silhouette, a breath of colour from what grows there
  const tint = ['#16201a', '#1e1a22', '#141a16', '#142018', '#121a18', '#201a16', '#1c1a14', '#1a1a20', '#181c22', '#1a2026', '#201c12', '#1a1c20', '#20222a'];
  for (let sx = 0; sx < W; sx++) { const wx = x0 + sx / sc, bk = Math.min(hz, Y(3.2 + Math.sin(wx * .004) * 1.6 + Math.sin(wx * .0011 + 2) * 1.8 + Math.sin(wx * .017) * .4));   // the far ranges, further back
    g.fillStyle = '#1a2038'; g.fillRect(sx, bk, 1, hz - bk); }
  for (let sx = 0; sx < W; sx++) { const wx = x0 + sx / sc, i = Math.max(0, Math.min(n - 1, (wx / 8) | 0)); const top = Math.min(hz, Y(S[i]));
    g.fillStyle = tint[B[i]] || '#16181e'; g.fillRect(sx, top, 1, hz - top); g.fillStyle = 'rgba(120,140,190,.18)'; g.fillRect(sx, top, 1, 1); }
  const ground = wx => Y(S[Math.max(0, Math.min(n - 1, (wx / 8) | 0))]), on = (wx, fn) => { const sx = Math.round(X(wx)), gy = Math.round(ground(wx)); if (sx > -20 && sx < W + 20 && gy < hz) fn(sx, gy); };
  const lit = (x, y, k) => { g.fillStyle = `rgba(255,210,130,${k.toFixed(2)})`; g.fillRect(x, y, 1, 1); g.fillStyle = `rgba(255,200,120,${(k * .18).toFixed(2)})`; g.fillRect(x - 1, y - 1, 3, 3); };
  const kk = 1 - c * .9;
  on(PL48.port, (x, y) => { for (let i = 0; i < 4; i++) lit(x - 4 + i * 3, y - 1, .9 * kk); });
  on(PL48.lighthouse, (x, y) => { g.fillStyle = '#0a0a10'; g.fillRect(x - 1, y - 9, 3, 9); const on_ = S17 && typeof R24 === 'function' && R24().lh24; if (on_) { const sw = Math.sin(anim * 1.6); g.fillStyle = `rgba(255,240,200,${(.25 * kk * Math.max(0, sw)).toFixed(2)})`; g.fillRect(x + 2, y - 9, 14, 1); lit(x, y - 9, .9 * kk); } });
  on(PL48.overpass, (x, y) => { g.fillStyle = '#0a0a10'; g.fillRect(x - 8, y - 5, 12, 1); g.fillRect(x - 6, y - 5, 1, 5); g.fillRect(x + 1, y - 5, 1, 5); });
  on(PL48.kindle, (x, y) => { g.fillStyle = `rgba(255,190,140,${(.12 * kk).toFixed(2)})`; g.fillRect(x - 3, y - 4, 7, 3); });
  on(PL48.haven, (x, y) => { for (let i = 0; i < 6; i++) lit(x - 6 + i * 2 + (i % 2), y - 1 - (i % 3), .5 * kk); });
  on(PL48.windmill, (x, y) => { g.fillStyle = '#0a0a10'; g.fillRect(x, y - 8, 1, 8); const s = anim * .8; for (let j = 0; j < 4; j++) { const an = s + j * Math.PI / 2; g.fillRect(Math.round(x + Math.cos(an) * 3), Math.round(y - 8 + Math.sin(an) * 3), 1, 1); } });
  on(PL48.ranch, (x, y) => { g.fillStyle = '#0a0a10'; g.fillRect(x - 2, y - 3, 5, 3); g.fillRect(x - 1, y - 4, 3, 1); });
  // the sea, over everything below the horizon (the land sinks behind it)
  const sea = g.createLinearGradient(0, hz, 0, H); sea.addColorStop(0, '#0c1830'); sea.addColorStop(1, '#03060c'); g.fillStyle = sea; g.fillRect(0, hz, W, H - hz);
  for (let y = hz + 2; y < H; y += 3) { const d = (y - hz) / (H - hz); for (let x = ((y * 13 + (anim * 6 | 0)) % 17); x < W; x += 17) { g.fillStyle = `rgba(110,140,200,${(.08 + .12 * d).toFixed(2)})`; g.fillRect(x, y, 2 + d * 6 | 0, 1); } }
  g.fillStyle = 'rgba(140,160,210,.35)'; g.fillRect(0, hz, W, 1);
  // the stern rail across the bottom, and the wake
  g.fillStyle = '#0a0c12'; g.fillRect(0, H - 14, W, 14); g.fillStyle = '#2a2e38'; g.fillRect(0, H - 16, W, 2); for (let x = 6; x < W; x += 24) g.fillRect(x, H - 14, 2, 14);
  g.fillStyle = 'rgba(200,215,240,.25)'; g.fillRect(W / 2 - 10, H - 20, 20, 2); g.fillRect(W / 2 - 4, H - 26, 8, 1); }
// ---- the long crossing: wordless panels of time at sea, the lamp kept lit; then the end card --------------------------------------------
const CROSS48 = {i: -1, k: 0};
function cross48Draw() { const i = CROSS48.i, k = CROSS48.k; if (i < 0) return; g.setTransform(1, 0, 0, 1, 0, 0);
  const SK = [['#02030a', '#101a3a', '#0a1428'], ['#4a5260', '#7a8290', '#3a4452'], ['#05060c', '#141a26', '#0a0e16'], ['#5a4a6a', '#e8a88a', '#3a4a6a'], ['#6a7a8e', '#b8c4d0', '#4a5a6e'], ['#03061a', '#1a2a5a', '#0a1838']][i];
  const sky = g.createLinearGradient(0, 0, 0, H * .62); sky.addColorStop(0, SK[0]); sky.addColorStop(1, SK[1]); g.fillStyle = sky; g.fillRect(0, 0, W, H);
  const hz = Math.round(H * .58) + Math.round(Math.sin(anim * (i === 2 ? 1.6 : .7)) * (i === 2 ? 6 : i === 1 ? 3 : 1));
  let r = 31 + i; const R = () => (r = (r * 9301 + 49297) % 233280) / 233280;
  if (i === 0 || i === 5) { const cx = W * .7, cy = H * .1, rot = anim * .05 + i; for (let j = 0; j < 220; j++) { const rr = R() * W * .9, an = R() * 6.283 + rot, x = cx + Math.cos(an) * rr, y = cy + Math.sin(an) * rr * .9; if (y < hz && y > 0) { g.fillStyle = `rgba(230,235,255,${(.3 + .6 * R()).toFixed(2)})`; g.fillRect(x | 0, y | 0, 1, 1); } }
    if (i === 5) { g.fillStyle = '#f4ecd0'; g.beginPath(); g.arc(W * .22, H * .2, 7, 0, 6.3); g.fill(); g.fillStyle = 'rgba(244,236,208,.08)'; g.beginPath(); g.arc(W * .22, H * .2, 18, 0, 6.3); g.fill(); } }
  if (i === 3) { g.fillStyle = '#ffe0b0'; g.fillRect(W * .5 - 10, hz - 3, 20, 3); g.fillStyle = 'rgba(255,220,170,.25)'; g.fillRect(W * .5 - 30, hz - 6, 60, 3); }
  const sea = g.createLinearGradient(0, hz, 0, H); sea.addColorStop(0, SK[2]); sea.addColorStop(1, '#03050a'); g.fillStyle = sea; g.fillRect(0, hz, W, H - hz);
  for (let y = hz + 2; y < H; y += i === 2 ? 4 : 3) { const d = (y - hz) / (H - hz); for (let x = ((y * 11 + (anim * (i === 2 ? 30 : 8) | 0)) % 19); x < W; x += 19) { g.fillStyle = `rgba(${i === 3 ? '255,200,170' : '170,190,230'},${(.06 + .14 * d).toFixed(2)})`; g.fillRect(x, y, 2 + d * 8 | 0, 1); } }
  if (i === 1 || i === 2) { g.strokeStyle = i === 2 ? 'rgba(170,190,220,.35)' : 'rgba(200,210,225,.3)'; g.lineWidth = 1; g.beginPath(); for (let j = 0; j < 160; j++) { const x = (R() * W + anim * 90) % W, y = (R() * H + anim * 220) % H; g.moveTo(x, y); g.lineTo(x - 3, y + 7); } g.stroke(); }
  if (i === 2 && Math.sin(anim * 2.3) > .985) { g.fillStyle = 'rgba(230,235,255,.5)'; g.fillRect(0, 0, W, H); }
  if (i === 4) for (let j = 0; j < 90; j++) { const x = (R() * W + Math.sin(anim + j) * 6) % W, y = (R() * H + anim * 18) % H; g.fillStyle = 'rgba(240,244,250,.8)'; g.fillRect(x | 0, y | 0, 1, 1); }
  // the bow from behind, rising and falling; the post; her lamp on the hook, lit
  const by = Math.round(Math.sin(anim * (i === 2 ? 1.6 : .7) + .6) * (i === 2 ? 5 : 2)), bx = W / 2;
  g.fillStyle = '#0a0b10'; g.beginPath(); g.moveTo(bx - W * .34, H); g.lineTo(bx, H * .7 + by); g.lineTo(bx + W * .34, H); g.closePath(); g.fill();
  g.fillStyle = '#e8e8e4'; g.globalAlpha = i === 2 || i === 0 || i === 5 ? .25 : .5; g.beginPath(); g.moveTo(bx - W * .34, H); g.lineTo(bx, H * .7 + by); g.lineTo(bx + 2, H * .7 + by + 3); g.lineTo(bx - W * .34 + 6, H); g.closePath(); g.fill(); g.globalAlpha = 1;
  g.fillStyle = '#16120e'; g.fillRect(bx - 2, H * .52 + by, 4, H * .2); g.fillRect(bx, H * .52 + by, 10, 2);
  const sw = Math.sin(anim * (i === 2 ? 2.2 : 1)) * (i === 2 ? 3 : 1), lx = Math.round(bx + 9 + sw), ly = Math.round(H * .52 + by + 4), fl = .85 + .15 * Math.sin(anim * 7) * Math.sin(anim * 3.1);
  const L = typeof IMG34 !== 'undefined' && IMG34.lampcold; if (L && L.im && L.im.complete) g.drawImage(L.im, lx - L.ax, ly - L.ay + 18); else { g.fillStyle = '#c8a048'; g.fillRect(lx - 3, ly, 7, 10); }
  g.save(); g.globalCompositeOperation = 'lighter'; const gl = g.createRadialGradient(lx, ly + 8, 1, lx, ly + 8, 34); gl.addColorStop(0, `rgba(255,210,130,${(.55 * fl).toFixed(2)})`); gl.addColorStop(1, 'rgba(255,190,110,0)');
  g.fillStyle = gl; g.fillRect(lx - 40, ly - 30, 80, 80); g.fillStyle = `rgba(255,236,180,${fl.toFixed(2)})`; g.fillRect(lx, ly + 6, 1, 3); g.restore();
  if (i === 3) { g.fillStyle = '#1a1612'; g.fillRect(bx + 4, H * .52 + by - 3, 3, 3); g.fillRect(bx + 6, H * .52 + by - 4, 2, 1); }   // a bird on the post
  // through black between panels
  const a = Math.min(1, k * 5, (1 - k) * 5); g.fillStyle = `rgba(4,3,8,${(1 - Math.max(0, a)).toFixed(3)})`; g.fillRect(0, 0, W, H); }
function finale48() { const e = E48(); if (e.fin) return; e.fin = 1; const P = 3.4, N = 6, T0 = 1.6;
  const steps = [{at: 0, fn: () => { talkClose(); document.body.classList.add('carding'); }}, {at: 0, dur: 1.4, during: k => { blackout = k; }}, {at: 1.5, fn: () => { blackout = 0; cardDim = 0; }}];
  for (let i = 0; i < N; i++) steps.push({at: T0 + i * P, dur: P, during: k => { CROSS48.i = i; CROSS48.k = k; }});
  const T1 = T0 + N * P;
  steps.push({at: T1, fn: () => { CROSS48.i = -1; blackout = 1; hour = 21.5; }}, {at: T1 + .8, fn: () => { cardText = 'End of Act 1'; }}, {at: T1 + 6, fn: () => { cardText = ''; }},
    {at: T1 + 6.4, fn: () => { S17().e48 = Object.assign(E48(), {done: 1}); hero.x = F48.bow[0] - 40; hero.y = F48.bow[1] + 6; hero.dir = 2; questSync(); saveGame('act1-end'); }},
    {at: T1 + 6.6, dur: 2, during: k => { blackout = 1 - k; if (k > .5) document.body.classList.remove('carding'); }},
    {at: T1 + 8.7, fn: () => { blackout = 0; document.body.classList.remove('carding'); }});
  runCut(steps); }
// ---- drawing in the rooms (under the actors): the sea moving, the lamp, the light through the planks ------------------------------------
function lampItem48() { const [x, y] = F48.bow, e = E48(), L = IMG34.lampcold, sw = Math.round(Math.sin(anim * 1.1) * 1);
  if (L && L.im && L.im.complete) g.drawImage(L.im, x + 1 + sw - L.ax, y - 4 - L.ay); if (!e.lamp) return;
  const fl = .85 + .15 * Math.sin(anim * 7) * Math.sin(anim * 3.1); g.save(); g.globalCompositeOperation = 'lighter'; glow(x + 1 + sw, y - 12, 46, 'rgba(255,200,120,A)', .45 * fl); g.restore();
  g.fillStyle = `rgba(255,236,180,${fl.toFixed(2)})`; g.fillRect(x + 1 + sw, y - 14, 1, 2); }
function kidItem48() { const S = ART47 && ART47.kid; if (!S) return; const [x, y] = KID48.at(); g.drawImage(S.cv, Math.round(x - S.ax), Math.round(y - S.ay)); }
{ const ro = roomOver17; roomOver17 = function (cx, cy) { ro(cx, cy); if (!pre48()) return;
    if (scene === 'ferry48') { const t = anim; for (let j = 0; j < 46; j++) { const y = (j * 37) % 180, x = ((j * 71 - t * (12 + j % 5 * 3)) % 340 + 340) % 340 - 10;
        if (y > 52 && y < 146 && x > 24 && x < 312) continue; g.fillStyle = j % 3 ? 'rgba(90,120,170,.35)' : 'rgba(150,180,220,.3)'; g.fillRect(x | 0, y, 4 + j % 4, 1); }
      g.fillStyle = 'rgba(220,230,250,.25)'; for (let j = 0; j < 8; j++) g.fillRect(24 - j * 3 - ((t * 20) % 3), 70 + j * 7, 2, 1);   // the wake off the stern
      if (E48().lamp) glow(F48.bow[0] + 14, F48.bow[1], 40, 'rgba(255,200,120,A)', .25); }
    if (scene === 'hold48') { const k = HOLD48.slit, n = 5; for (let i = 0; i < n; i++) { const x = 50 + i * 48 + Math.round(Math.sin(anim * .3 + i + k * 6) * 10);
        g.fillStyle = 'rgba(255,214,150,.55)'; g.fillRect(x, 38, 6, 1); g.fillStyle = 'rgba(255,214,150,.06)'; g.beginPath(); g.moveTo(x, 39); g.lineTo(x + 6, 39); g.lineTo(x + 16, 150); g.lineTo(x - 6, 150); g.closePath(); g.fill(); }
      if (!E48().hold) { g.fillStyle = 'rgba(255,214,150,.5)'; g.fillRect(154, 38, 20, 1); } } }; }
{ const i13 = items13; items13 = function (out, a, b, t) { i13(out, a, b, t); if (!pre48()) return;
    if (scene === 'ferry48') { out.push({x: F48.bow[0], y: F48.bow[1] + 2, hw: 8, hh: 24, d: lampItem48}); const [x, y] = KID48.at(); out.push({x, y, hw: 8, hh: 22, d: kidItem48}); }
    if (scene === 'hold48') { const [x, y] = KID48.at(); out.push({x, y, hw: 8, hh: 22, d: kidItem48}); } }; }
{ const so = storyOverlay; storyOverlay = function () { so(); if (PAN48.on) pan48Draw(); if (CROSS48.i >= 0) cross48Draw(); }; }
// ---- flow ------------------------------------------------------------------------------------------------------------------------------
{ const sa = story13After; story13After = function (dt) { sa(dt); try { au48Step(); } catch (e) {} if (!story.s17 || !pre48()) return; const e = E48();
    if (on48() && !e.st && !cut && !convo && (scene === 'wild' || at48())) start48();
    if (scene === 'hold48' && !e.hold) party.forEach((p, i) => { const [sx, sy] = [[144, 90], [186, 90]][i % 2]; p.x = sx; p.y = sy + (i >> 1) * 14; p.moving = false; if ('tx' in p) { p.tx = p.x; p.ty = p.y; } });   // seated, apart, clear of the crates
    if (on48() && at48() && hour > 23.9) hour = 23.6;                                                 // one night at sea, held, till the crossing
    if (on48() && scene === 'ferry48' && e.lamp && e.hand && e.pax && (deck48() ? e.look : e.hold) && !e.fin && !cut && !convo) finale48(); }; }
{ const qt0 = questText; questText = function () { const r = qt0(); if (!story.s17 || !pre48()) return r; const e = E48();
  if (e.done) return 'End of Act 1.';
  if (scene === 'hold48' && !e.hold) return 'Below, with the crates. A strip of light overhead.';
  if (!e.lamp) return items.has('lamp34') ? 'Out on the water at night. Her lamp in your pack, still cold.' : 'Out on the water at night.';
  if (!e.hand) return 'Her lamp on the bow. The hand by the hatch, coiling a line.';
  if (!e.pax) return 'Her lamp on the bow. A woman on the bench with a basket of eggs.';
  if (deck48() && !e.look) return 'Her lamp on the bow. Behind the boat, the land.';
  return 'Her lamp on the bow. A long way over.'; }; }
{ const r = v17Region; v17Region = function (x, y) { if (at48()) return 'The crossing'; return r(x, y); }; }
window.__k48 = {ev: s => eval(s)};
