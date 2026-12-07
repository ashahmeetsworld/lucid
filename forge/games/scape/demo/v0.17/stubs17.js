// =====================================================================================================================
// v0.17 · STUBS (stubs17.js): Parts F-H at placeholder level (the checker's cut, section 4): the road east (the old gate line, the
// roadhouse night 1.46, the grand stair 1.47), Kindlewick's additions (the gate coin, the booking clerk 1.50, the papermaker on two
// visits 1.51), the Undercroft as three fog rooms with one true/false fork (1.52), the witch joining on the stair (1.53, G1: the grille
// came down behind her and is found jammed half-open one morning), the music (1.54), bad papers (1.55), the Landing (1.57, H2: kept by
// the city over the water) and the crossing as an end card (1.58, Q1 lean A: the witch vouches).
// =====================================================================================================================
Object.assign(ROLES, {witch: 'Witch'});
// the witch as a party member (crew Take A, "Blazer and Wand"; one still frame per facing for now, walk = a bob)
PARTY_SPRITES.witch = {sheet: null, w: 36, h: 48, ox: 18, oy: 46, rows: 8, cols: 7, shoot: 6};
PARTY_IMG.witch = {};
{ const im = new Image(); im.onload = () => { for (const m of ['day', 'gold', 'dusk', 'night', 'in']) PARTY_IMG.witch[m] = im; }; im.src = WITCH17_PNG; }
SPK.witch = () => { const p = party.find(q => q.id === 'witch'); return p ? [p.x, p.y, p.y - 34] : scene === 'under2' ? [WITCH17.x, WITCH17.y, WITCH17.y - 34] : [hero.x, hero.y, hero.y - 30]; };
const WITCH17 = {x: 160, y: 72};
// ---- Part F: the road east -------------------------------------------------------------------------------------------------------------
function roadStep(dt) { const s = S17(), S = story; if (!s.left || scene !== 'wild') return;
  if (!s.oldGateR && Math.hypot(hero.x - OLDGATE[0], hero.y - OLDGATE[1]) < 90 && party.some(p => p.id === 'ranger')) { s.oldGateR = true; say2([['boy', 'The old gate. Hanging open since the night of the stones.'], ['ranger', 'Wasn\'t me. Wasn\'t anyone, apparently.']]); }
  if (!s.stair && v17Lv(hero.x, hero.y) === 4) { s.stair = true; say('Bells, over the top of the stair. Lanterns in the orchards below. The next step up, in view.', 4); }
  if (!s.kwGate && inCity(hero.x, hero.y)) { s.kwGate = true; const c = Math.min(2, inv.coins); inv.coins -= c; coinSync(true);
    say2([['captain', 'State your business. ...Any business. Business is business.'], ['captain', 'A coin a head. Two heads. Two coins.'], ['boy', c < 2 ? 'You haven\'t got two. He takes what you\'ve got, and smiles.' : 'Two coins. He smiles.']]); }
}
{ const hut = V15_STOPS.find(st => st.kind === 'hut'); const RH = hut ? [hut.x, hut.y] : [7600, 1200];
  INTERACT.wild.push({x: RH[0], y: RH[1] + 4, r: 22, label: 'to knock', badge: [RH[0], RH[1] - 34], when: () => !!S17().left && !S17().roadhouse, act() { const s = S17();
    say2([['boy', 'A roadhouse, halfway. One cook, one room, one bed. You get the bed. He sleeps by the door.'], ['ranger', 'They wouldn\'t let Dad back in. After.'], ['ranger', 'Said his papers were from a post that wasn\'t there any more.'],
      ['ranger', '...'], ['ranger', 'Anyway. Eat your chips.']], () => { s.roadhouse = true; s.lastRest = {sc: 'wild', x: RH[0], y: RH[1] + 16}; hour = Math.max(hour, 6.5) > 18 ? 6.5 : hour; saveGame('roadhouse'); questSync(); }); }}); }
// ---- Part G: Kindlewick's additions ------------------------------------------------------------------------------------------------------
const clerkF = npc17('clerk17', 'wild', 9392, 1424, 11, true, () => !!S17().left, f => { const s = S17();
  if (!s.clerk) return say2([['clerk17', 'Ferry? Papers from your line, stamped by your haven.'], ['boy', 'I haven\'t got a line. Not on any wall.'], ['clerk17', 'No line, no boat. It\'s not me, it\'s the boat.']], () => { s.clerk = true; questSync(); saveGame('clerk'); });
  say2([['clerk17', ['Next.', 'It\'s not me. It\'s the boat.', 'Papers from your line. Not from a drawer.'][f.line++ % 3]]]); });
const paperF = npc17('papermaker', 'wild', 9616, 1424, 2, true, () => !!S17().left, f => { const s = S17();
  if (!s.clerk) return say2([['papermaker', 'Paper, love. All sorts. What do you need writing on?']]);
  if (!s.paper1) return say2([['papermaker', 'Papers? Easy. Lovely. Costs a bit.'], ['papermaker', 'Come back tomorrow, I\'ll have thought about how much.']], () => { s.paper1 = true; s.paperDay = dayNo(); saveGame('paper1'); });
  if (!s.paper2 && dayNo() > (s.paperDay || 0)) return say2([['papermaker', 'Costs a bit more, now I\'ve thought about it.'], ['papermaker', '...Did you hear? The grille under the square. Jammed half up, this morning. Nobody owns to it.'],
    ['papermaker', 'Now that\'s open... bring me something from down there and we\'ll call it square.']], () => { s.paper2 = true; questSync(); saveGame('paper2'); });
  if (s.paper2 && s.undercroft && !items.has('papers17')) return say2([['boy', 'You hand over the old cider tap from the dance hall.'], ['papermaker', 'Oh, that\'s lovely. There. Papers. Beautiful, aren\'t they?'],
    ['witch', 'Those won\'t fool a clerk. Those wouldn\'t fool a goat.'], ['papermaker', 'Goats aren\'t the market, love.'], ['witch', 'I\'m going over anyway. Obviously. You may as well come and be wrong at the Landing.']],
    () => { items.add('papers17'); questSync(); saveGame('papers'); });
  if (!s.paper2) return say2([['papermaker', 'Tomorrow, love. I\'m still thinking.']]);
  say2([['papermaker', ['Something from down there. Anything. Nobody else can get it.', 'Lovely papers, these will be. Lovely.'][f.line++ % 2]]]); });
// a day count that survives the night (hours since the act began, in days)
function dayNo() { const s = S17(); return (s.hd || 0) * 1 + (s.camps || 0) * 1 + (s.roadhouse ? 1 : 0) + (s.kwNights || 0); }
// the Undercroft door: the grille, jammed half-open after the second visit
SCENES.wild.doors.push({x0: 9506, x1: 9554, y0: 1372, y1: 1390, to: 'under1', at: A.under1.entry, dir: 1, kind: 'press', label: 'to go down', badge: [9530, 1338], when: () => !!S17().paper2 && !S17().undercroft});
INTERACT.wild.push({x: 9530, y: 1392, r: 22, label: 'to look', badge: [9530, 1338], when: () => !S17().paper2 || !!S17().undercroft, act() { say2([['boy', S17().undercroft ? 'The grille\'s right up now. Music comes up the stairs.' : 'Stairs down behind an iron grille. Faded posters for bands.']]); }});
// a bed in Kindlewick (the old woman's spare, she asks nothing): rest + save + a night
INTERACT.wild.push({x: 9904, y: 1394, r: 22, label: 'to knock', badge: [9904, 1340], when: () => !!S17().left, act() { const s = S17();
  say2([['boy', 'An old woman opens the door, looks at you both, and steps aside. She asks nothing. People in the street look at her funny.']], () => { s.kwNights = (s.kwNights || 0) + 1; hour = 6.5; hearts = HMAX; s.lastRest = {sc: 'wild', x: 9904, y: 1404}; saveGame('kwbed'); questSync(); say('The next morning.', 2.6); }); }});
// ---- the Undercroft (D3 stub): the fork (true trail = the lantern that leans toward the draught), the witch, the dance hall --------------
INTERACT.under1.push({x: 92, y: 74, r: 20, label: 'to go through', badge: [92, 40], act() { say2([['boy', 'Toast. Warm toast, and a fire. ...Then wet dog. Then nothing.'], ['boy', 'Fog, all round. You come out where you went in.']], () => { hero.x = 160; hero.y = 150; }); }});
INTERACT.under1.push({x: 228, y: 74, r: 20, label: 'to go through', badge: [228, 40], act() { go({to: 'under2', at: [160, 150], dir: 1}); }});
INTERACT.under1.push({x: 160, y: 120, r: 26, label: 'to look', badge: [160, 90], act() { say2([['boy', 'Two arches. A lantern by each. One flame leans in, toward the dark, like something\'s breathing it.']]); }});
INTERACT.under2.push({x: () => WITCH17.x, y: () => WITCH17.y + 4, r: 26, label: 'to talk', badge: () => [WITCH17.x, WITCH17.y - 50], when: () => !party.some(p => p.id === 'witch'), act() {
  say2([['boy', 'Halfway down, on the landing: a girl in a blazer, far too well dressed for a cellar.'], ['witch', 'Don\'t. Touch. The coat.'], ['witch', 'I\'m not lost. I\'m thorough.'],
    ['witch', 'The grille? It may have been me. It was stiff. It came down behind me. I\'m not discussing it.'], ['ranger', '...'], ['boy', 'The Ranger has gone very still.'],
    ['witch', 'Fine. You can follow me. Since you\'re going my way.']], () => { addParty('witch', true); const p = party.find(q => q.id === 'witch'); if (p) { p.x = WITCH17.x; p.y = WITCH17.y; } S17().witch = true; questSync(); saveGame('witch'); }); }});
INTERACT.under2.push({x: 160, y: 72, r: 22, label: 'to go down', badge: [160, 30], when: () => party.some(p => p.id === 'witch'), act() { go({to: 'under3', at: [160, 150], dir: 1}); }});
INTERACT.under3.push({x: 160, y: 72, r: 30, label: 'to look', badge: [160, 26], act() { const s = S17(); if (s.undercroft) return say2([['boy', 'The tap\'s gone from the bar. The music goes on without it.']]);
  say2([['boy', 'A dance hall, gone quiet. Chairs up on the tables. An old cider tap on the bar, brass, still shining.'], ['boy', 'You lift it off. Somewhere under the floor, a low note.'],
    ['boy', 'Then another. Then music, coming up through the boards.'], ['witch', 'I don\'t dance.'], ['boy', 'Her foot\'s tapping.']], () => { s.undercroft = true; questSync(); saveGame('undercroft'); }); }});
SCENES.under3.doors[0].to = 'wild'; SCENES.under3.doors[0].at = [9530, 1400];
// ---- Part H: the Landing (a door, not a haven: kept by the city over the water) and the crossing as an end card ------------------------
const LANDING17 = [9400, 330];
WL_PLACES.push(['shedx17', LANDING17[0], LANDING17[1]], ['sign17', LANDING17[0] - 40, LANDING17[1] + 6]);
SCENES.wild.doors.push({x0: LANDING17[0] - 8, x1: LANDING17[0] + 8, y0: LANDING17[1] - 4, y1: LANDING17[1] + 8, to: 'ferry17', at: A.ferry17.entry, dir: 1, kind: 'press', label: 'to go in', badge: [LANDING17[0], LANDING17[1] - 34]});
SCENES.ferry17.doors[0].at = [LANDING17[0], LANDING17[1] + 14];
INTERACT.wild.push({x: LANDING17[0] - 40, y: LANDING17[1] + 10, r: 20, label: 'to read', badge: [LANDING17[0] - 40, LANDING17[1] - 24], act() { say2([['boy', '"THE LANDING. Kept by the city over the water. Papers at the office."']]); }});
const fclerk = npc17('fclerk', 'ferry17', 160, 84, 9, false, () => true, f => { const s = S17();
  if (!items.has('papers17')) return say2([['fclerk', 'Papers.'], ['boy', 'I haven\'t got any.'], ['fclerk', 'Then you haven\'t got a ferry. Next.']]);
  if (!party.some(p => p.id === 'witch')) return say2([['fclerk', 'These have been made. Papers aren\'t made. Papers are issued.']]);
  say2([['fclerk', 'These have been made. Papers aren\'t made. Papers are issued.'], ['hguard', 'Rules are rules. I didn\'t make \'em. I\'d have made \'em shorter.'], ['witch', 'He\'s with me.'],
    ['fclerk', '...'], ['fclerk', '...Go on, then.'], ['witch', 'Never ask me to do that again.']], () => { s.landing = true; saveGame('landing'); endCard17(); }); }, {r: 30});
const hguard = npc17('hguard', 'ferry17', 236, 110, 5, true, () => true, f => say2([['hguard', ['Kept by the city over the water. Their papers, their rules.', 'I\'d help if I could. I can\'t. I\'d like that on record.'][f.line++ % 2]]]), {face: -1});
function endCard17() {
  runCut([{at: 0, fn: () => { talkClose(); document.body.classList.add('carding'); }}, {at: 0, dur: 1.6, during: k => { cardDim = k; }},
    {at: 2, fn: () => { cardText = 'On the water at night, the last look back: the whole Climb, step on step. The haven\'s tree. Kindlewick\'s lanterns.'; }},
    {at: 7.4, fn: () => { cardText = ''; }}, {at: 8, fn: () => { cardText = 'Across the water.'; }}, {at: 11, fn: () => { cardText = 'End of Act 1 (demo).'; }}]);
}
// ---- the gates on the road east (the old v0.10 town scene stays reachable; nothing stops him walking) ---------------------------------------
function v17SacralGate() { return null; }
function stubStep(dt) { roadStep(dt); }
function stubRoomOver() { if (scene === 'under2' && !party.some(p => p.id === 'witch') && PARTY_IMG.witch.in) drawMember({id: 'witch', x: WITCH17.x, y: WITCH17.y, dir: 0, moving: false, walk: 0, shot: 0}, 'in', 'in', 0); }
// ---- retired folk stop talking: every "to talk" bound to a person now follows that person's visibility (their own when) ----------------
{ const used = new Set();
  for (const sc in INTERACT) { const L = INTERACT[sc]; if (!Array.isArray(L)) continue;
    for (const q of L) { if (q.label !== 'to talk' || typeof q.x !== 'function' || typeof q.y !== 'function') continue; let qx, qy; try { qx = q.x(); qy = q.y(); } catch (e) { continue; }
      const f = FOLK.find(f_ => !used.has(f_) && f_.scene === sc && Math.abs(f_.x - qx) < .01 && qy - f_.y >= -.01 && qy - f_.y <= 40); if (!f) continue; used.add(f);
      const w0 = q.when; q.when = () => (!f.when || f.when()) && (!w0 || w0()); } } }
