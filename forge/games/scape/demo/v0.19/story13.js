// ==== v0.13 · the first three days ============================================================================================
// Day 1: chores for Grandma, jam next door, the dog's ways, a light at dusk, bed. Day 2: the eggs to the haven (the dog leads),
// the way home (the dog bolts for the stones), the spirit wood as before, home late. Day 3: a swim at
// the dam, the fight that gets away from him, the dog. Then the empty house, the road, the Ranger, the hearing ruin, Kindlewick.
// Placeholder dialogue throughout (his own lines come later). Role tags only, never names.
// v0.15: one order only. On the way home from the haven the dog bolts into the stones after a light and the boy follows. (The old
// variant where Grandma warns him off is deleted: no warnings, his call.)
Object.assign(ROLES, {neighbour: 'Neighbour', guard: 'Gate guard', guard2: 'Gate guard', baker: 'Baker', fiddler: 'Fiddler', orchardist: 'Orchardist', trader: 'Trader',
  traveller2: 'Traveller', traveller3: 'Traveller', wary: 'Farmer', kid: 'Kid', dancer2: 'Dancer', elder: 'Elder', neonkid: 'Kid', porter: 'Night porter', publican: 'Publican',
  recordist: 'Record seller', mum: 'Orchard mum', captain: 'Guard captain', busker2: 'Busker', regular2: 'Regular', sergeant: 'Gate sergeant', drummer: 'Drummer', crier: 'Town crier',
  bakerin: 'Baker', orchardkid: 'Kid', gran2: 'Old neighbour', guardin: 'Guard'});
A.ambush = {w: WL.w, h: WL.h, block: [], occl: []};
LOOK_NAMES.ambush = 'The dam paddock';
const FOLKIMG2 = {};

// ---- new game, load ---------------------------------------------------------------------------------------------------------
function newGame13() { ix13New(); chores14New(); story.day = 1; dogC.st = 'heel'; chase.on = false; wisp.on = false; stick.on = false; dam.n = 0; dam.swim = false; amb.stage = 0; amb.fin = false; glim.t = -1; }
function loadGame13() { ix13Load(); chores14Load(); if (!story.day) story.day = 1; if (story.dogFire) dogC.on = false; chase.on = !!(story.chasing && !story.chased); chase.s = 0; }

// ---- the yard's gates: each day has its own reason to stay a minute --------------------------------------------------------
function outGate13(side) {
  const S = story;
  if (!S.talkedGran) return 'Better see Grandma first. She is out in the yard.';
  if (S.dogGone) return null;
  if (S.day === 1 && choresLeft() > 0) return 'Chores first, or Grandma will have your hide.';
  if (S.day === 1 && !S.jam) return 'Grandma wanted you for something. She is in the yard.';
  if (S.day === 2 && !S.eggs) return 'Grandma is calling you from the yard.';
  if (S.day >= 3 && !S.d3talk) return 'Grandma is calling you from the yard.';
  if (S.dogFire) return 'It\'s nearly dark. Bed, Grandma said.';
  if (side === 'n' && !S.hasDog && S.day >= 2) return 'Grandma said to take the dog.';
  return null;
}

// ---- beats ------------------------------------------------------------------------------------------------------------------
function beat13(id) {
  const S = story;
  if (id === 'chores') S.chores = true;
  if (id === 'jam') { S.jam = true; items.add('jam'); }
  if (id === 'jamDone') { S.jamDone = true; items.delete('jam'); }
  if (id === 'glimmer') S.glimmer = true;
  if (id === 'fire') { S.dogFire = true; S.hasDog = false; dogC.on = false; }
  if (id === 'day2' || id === 'day3') { S.day = id === 'day2' ? 2 : 3; S.dogFire = false; S.talkedGran = true; }
  if (id === 'chase') S.chasing = true;
  if (id === 'chased') { S.chasing = false; S.chased = true; }
  if (id === 'home2') S.home2 = true;
  if (id === 'd3talk') S.d3talk = true;
  if (id === 'ambush') S.ambush = true;
  if (id === 'city') S.city = true;
  if (id === 'h2done') S.h2done = true;
}

// ---- Grandma ------------------------------------------------------------------------------------------------------------------
ITEMS.jam = {name: 'Jar of plum jam', key: true, d: 'Grandma\'s. The lid has a gingham hat and a label in her writing.'};
const GRAN_D1 = [['gran', 'There he is. Sleep all right, love?'], ['gran', 'Hens want their breakfast. Feed\'s in that old crate by the steps. Lid\'s swollen shut again, so give it a good thump.'],
  ['gran', 'There\'s one last round of wood by the block wants splitting, and the trough wants filling.'], ['gran', 'Dog\'s been up since dawn waiting on you. Take him along if you like.']];
const GRAN_JAM = [['gran', 'Good lad. Look at that, done before smoko.'], ['gran', 'Now. Take this jar of plum jam next door for me. The neighbour gave us eggs when the hens went off the lay.'],
  ['gran', 'Out the side gate, west along the back track. Past the scarecrow.'], ['gran', 'Be home before the light goes.']];
const GRAN_D2 = [['gran', 'Morning, love. You were dead to the world.'], ['gran', 'Run these eggs up to the haven for me. The grocer\'s expecting them.'],
  ['gran', 'North at the crossroads, then up the hill. Mind the basket.'],
  ['gran', 'Take the dog. He knows that road better than you do.'], ['gran', 'And tell the grocer her tomatoes beat mine this year. She\'ll know I don\'t mean it.']];
const GRAN_D3 = [['gran', 'No errands today. You\'ve done enough running about.'], ['gran', 'Why don\'t you take him down the dam for a swim? He\'s earned it, the old bugger.'],
  ['gran', 'Back for tea, mind. I\'m doing a roast.']];
const GRAN_HOME2 = [['gran', 'There you are! I was about to send the neighbour out with a lantern.'], ['gran', 'Look at the pair of you. Burrs to the knees.'],
  ['boy', 'Sorry, Grandma.'], ['gran', '...He\'s favouring that back leg. What\'ve you two been into?'], ['boy', 'Nothing.'], ['gran', 'Mm. Nothing, is it.'], ['gran', 'Wash up. Bed. Both of you.']];
function choresLeft() { return (story.hens ? 0 : 1) + (story.wood ? 0 : 1) + (story.water ? 0 : 1); }
function home2() { if (story.home2 || convo) return; say2(GRAN_HOME2, () => { beat('home2'); dogToFire(); }); }
function granTalk13() {
  aWas = true; aTap = false; const S = story, L = arr => talkOpen(arr[gran.line++ % arr.length], 'gran');
  if (S.dogGone) return L(GRAN_LINES);
  if (S.day === 1) {
    if (!S.talkedGran) return say2(GRAN_D1, () => beat('granTalk'));
    if (choresLeft() > 0) return L([`${choresLeft() === 3 ? 'Hens, kindling, trough' : 'Nearly there'}. Go on.`, !story.feedGot ? 'Feed\'s in the crate by the steps. Thump the lid, it sticks.' : 'Mind the rooster. He thinks he runs the place.',
      !story.wood ? 'That round\'s got a knot in it like a fist. Put your whole weight behind it.' : 'The pump\'s by the garden. Lean on it.']);
    if (!S.jam) return say2(GRAN_JAM, () => beat('jam'));
    if (!S.jamDone) return L(['West along the back track, love. Past the scarecrow.', 'Don\'t you eat that jam on the way.']);
    if (!S.backSaid19) { S.backSaid19 = true; const h = hour;   // v0.19: she notices what time he got back
      return talkOpen(h < 15 ? 'Back already? Did you run the whole way?' : h < 17.5 ? 'There he is. Did they like the jam?' : h < 19.5 ? 'What took so long? Supper\'s on the table.' : h < 21.5 ? 'Look at the time! Supper\'s gone cold. Sit.' : 'It\'s past ten! I was about to come looking with the lantern.', 'gran'); }
    return L(hour < 17 ? ['Did they like the jam? Course they did.', 'Go and get yourself washed. Supper\'s at six.', 'Funny light today.']
      : hour < 19.5 ? ['Supper\'s nearly on. Wash your hands.', 'Did they like the jam? Course they did.', 'Funny light tonight.']
      : ['Bed. Go on. Long day.', 'Leave the dishes, love. I\'ve got them.', 'Funny light tonight. Bed soon.']);
  }
  if (S.day === 2) {
    if (!S.eggs) return say2(GRAN_D2, () => beat('eggs'));
    if (S.dungeon1Done && !S.home2) return home2();
    if (!S.haven1) return L(['Go on, the eggs won\'t walk there themselves.', 'Dog\'s by his kennel. Give him a whistle.', 'Back before dark, love.']);
    return L(['Bed, love. You\'re asleep on your feet.', 'He\'s already by the fire. Sensible animal.']);
  }
  if (!S.d3talk) return say2(GRAN_D3, () => beat('d3talk'));
  return L(['Go on, before the day gets away.', 'Take a towel. No, you won\'t. Never mind.', 'Roast at six.']);
}

// ---- the yard's chores (day 1) ----------------------------------------------------------------------------------------------
const CHORE = {hens: [272, 166], wood: [176, 160], water: [308, 194]};
function chore(id, label, lines, need = () => true) {
  INTERACT.out.push({x: CHORE[id][0], y: CHORE[id][1], r: 20, label, badge: [CHORE[id][0], CHORE[id][1] - 26], when: () => story.day === 1 && story.talkedGran && !story[id] && need(),
    act() { story[id] = true; if (id === 'hens') items.delete('feed'); for (let i = 0; i < 10; i++) puff(CHORE[id][0], CHORE[id][1] - 6, (Math.random() - .5) * 50, -10 - Math.random() * 20, id === 'water' ? 'rgba(170,220,255,A)' : id === 'hens' ? 'rgba(240,220,150,A)' : 'rgba(200,160,110,A)', 0, 0, .6, 1);
      say2(lines, () => { if (choresLeft() === 0) { beat('chores'); say('That\'s the chores. Grandma will want to know.', 3); } else { questSync(); saveGame('chore'); } }); }});
}
chore('hens', 'to feed the hens', [['boy', 'You scatter the feed. The hens arrive all at once, like gossip. The rooster pretends he isn\'t hungry.']], () => items.has('feed') && !!story.rooster);
chore('water', 'to work the pump', [['boy', 'The pump coughs, sulks, then runs. The trough fills, cold and clear.']]);

// ---- the neighbour takes the jam (day 1) -------------------------------------------------------------------------------------
{ const f = FOLK.find(q => q.id === 'farmer');
  INTERACT.wild.unshift({x: () => f.x, y: () => f.y, r: 24, label: 'to give the jam', badge: () => [f.x, f.y - 34], when: () => items.has('jam'),
    act() { f.hop = .2; say2([['farmer', 'Is that plum? Oh, she shouldn\'t have. She should, actually. Tell her she should.'], ['farmer', 'You\'re Grandma\'s young one, aren\'t you. Look at you, all legs.'],
      ['farmer', 'And there\'s the dog. Hello, mate. Hello. He\'s a good worker, that one. Better than mine.'], ['farmer', 'Sun\'s getting low. Off home with you, before she sends out a search party.']],
      () => { beat('jamDone'); hour = Math.max(hour, 17.4); }); }}); }

// ---- the dog's own moments: fetch, the fire, the chase, the dam -------------------------------------------------------------
const stick = {on: false, st: '', x: 0, y: 0, sx: 0, sy: 0, t: 0, n: 0};          // the stick: flying, lying, in his mouth
function dogMove(tx, ty, sp, dt) {
  const dx = tx - dogC.x, dy = ty - dogC.y, d = Math.hypot(dx, dy); dogC.moving = d > 1.5; dogC.run = sp > 60;
  if (dogC.moving) { const st = Math.min(d, sp * dt), nx = dogC.x + dx / d * st, ny = dogC.y + dy / d * st; const ok = FIGHTSC.has(scene) ? fightFree : free;
    if (ok(nx, ny)) { dogC.x = nx; dogC.y = ny; } else if (ok(nx, dogC.y)) dogC.x = nx; else if (ok(dogC.x, ny)) dogC.y = ny; else { dogC.x = nx; dogC.y = ny; }
    if (Math.abs(dx) > .4) dogC.face = dx > 0 ? 1 : -1; dogC.ft += dt * (dogC.run ? 13 : 8); }
  return d;
}
function throwStick() {
  const [dx, dy] = DIRV[hero.dir]; let tx = hero.x + (dx || (dy ? 0 : 1)) * 80, ty = hero.y + dy * 50 + 4;
  for (let k = 0; k < 10 && !free(tx, ty); k++) { tx = hero.x + (tx - hero.x) * .8; ty = hero.y + (ty - hero.y) * .8; }
  stick.on = true; stick.st = 'fly'; stick.t = 0; stick.sx = hero.x; stick.sy = hero.y - 14; stick.x = tx; stick.y = ty; stick.n++; dogC.bark = .4; sfx.woof && sfx.woof();
}
function dogOwn13(dt, hd) {
  if (chase.on) return chaseStep(dt, hd);
  if (dam.swim && scene === 'wild') return damDogStep(dt, hd);
  if (stick.on && (scene === 'out' || scene === 'wild')) {
    stick.t += dt;
    if (stick.st === 'fly') { if (stick.t > .55) { stick.st = 'lie'; puff(stick.x, stick.y, 0, -10, 'rgba(200,180,140,A)', 0, 0, .4, 1); } dogMove(stick.x, stick.y, 96, dt); return true; }
    if (stick.st === 'lie') { if (dogMove(stick.x, stick.y, 96, dt) < 4 || stick.t > 5) { stick.st = 'mouth'; dogC.bark = .3; } return true; }
    if (stick.st === 'mouth') { const d = dogMove(hero.x + (dogC.x > hero.x ? 18 : -18), hero.y + 3, 70, dt);
      if (d < 4 || stick.t > 9) { stick.on = false; dogC.moving = false; dogC.face = hero.x > dogC.x ? 1 : -1;
        const L = ['He drops it at your feet and sits, quivering. Again. Again. Again.', 'He brings it back, then won\'t let go of it. That\'s the game now.', 'He drops it. Picks it up. Drops it, very pointedly.'];
        say(L[(stick.n - 1) % L.length], 3); } return true; }
  }
  return false;
}
function dogLead(dt, hd) {   // v0.19: he leads the jam errand too, and leads further ahead on both (v19Lead, story17.js)
  if (story.day === 1 && items.has('jam') && !story.jamDone) return typeof v19Lead === 'function' && v19Lead(dt, hd, LEAD_JAM, LEAD_JAM_STOPS, 'jam');
  if (story.day < 2 || !story.eggs || story.haven1) return false;
  if (scene === 'wild' && typeof v19Lead === 'function') return v19Lead(dt, hd, LEAD_W, LEAD_STOPS, 'eggs');
  return dogLead0(dt, hd); }
INTERACT.out.push({x: 150, y: 172, r: 18, label: 'to throw a stick', badge: [150, 146], when: () => dogC.on && !stick.on && Math.hypot(dogC.x - hero.x, dogC.y - hero.y) < 90, act: throwStick});
INTERACT.wild.push({x: 2860, y: 4150, r: 20, label: 'to throw a stick', badge: [2860, 4124], when: () => dogC.on && !stick.on && !dam.swim && !amb.stage && Math.hypot(dogC.x - hero.x, dogC.y - hero.y) < 90, act: throwStick});
// the fire: he sleeps by it, nose on his paws
function dogToFire() { beat('fire'); }
INTERACT.out.push({x: 196, y: 186, r: 18, label: 'to pat him', badge: [196, 166], when: () => story.dogFire && !story.dogGone,
  act() { say2([['boy', story.day === 1 ? 'He\'s asleep by the fire, nose on his paws. One ear turns toward you.' : 'He thumps his tail twice without opening his eyes. Burrs in his coat. A sore paw.']]); }});

// ---- dusk, day 1: a light out past the windmill -------------------------------------------------------------------------------
const glim = {t: -1, x: 458, y: 128};
function glimStep(dt) {
  if (scene !== 'out' || !story.jamDone || story.glimmer || cut || convo || pending) return;
  if (glim.t < 0) { glim.t = 0; hour = Math.max(hour, 19.0); }
  glim.t += dt;
  if (glim.t > 1.2 && glim.t - dt <= 1.2) { if (dogC.on) { dogC.bark = 1.4; dogC.face = 1; } say('The dog goes stiff. A low growl, at nothing.', 3); }
  if (glim.t > 4.2) { beat('glimmer'); say2([['boy', 'Out past the windmill: a light, violet, like a struck match in the trees.'], ['boy', 'Then nothing. Just the windmill ticking over.'],
    ['gran', 'Supper, love! And bring that dog in off the cold.']], () => { dogToFire(); say('He goes straight to the fire pit and flops down by the warm stones.', 3.4); }); }
}

// ---- sleep: the bed ends the day ----------------------------------------------------------------------------------------------
function sleepOK13() { const S = story; return !S.dogGone && ((S.day === 1 && S.glimmer) || (S.day === 2 && S.home2)); }
function sleep13() {
  const next = story.day === 1 ? 'day2' : 'day3';
  runCut([
    {at: 0, fn: () => { talkClose(); sayEl && sayEl.classList.remove('on'); document.body.classList.add('carding'); }},
    {at: 0, dur: 1.4, during: k => { cardDim = k; }},
    {at: 1.6, fn: () => { cardText = next === 'day2' ? 'Rain on the tin roof, then none. The windmill, ticking.' : 'You dream of nothing. He snores by the fire.'; }},
    {at: 4.8, fn: () => { cardText = ''; }},
    {at: 5.4, fn: () => { cardText = 'The next morning.'; }},
    {at: 7.6, fn: () => { cardText = ''; hour = 6.9; story.hasDog = false; dogC.on = false; beat(next); }},
    {at: 7.8, dur: 1.6, during: k => { cardDim = 1 - k; if (k > .5) document.body.classList.remove('carding'); }},
    {at: 9.5, fn: () => { cardDim = 0; document.body.classList.remove('carding'); say(next === 'day2' ? 'Morning. Grandma is calling from the yard.' : 'Morning. The kitchen smells of toast.', 3.4); }}]);
}

// ---- day 2: the way home, and the light again (the dog bolts) --------------------------------------------------------------------
const CH_P = (() => { const o = WL_ROADS.find(r => r.id === 'oldroad').pts, s = WL_ROADS.find(r => r.id === 'stones').pts; return polyOf([...o, ...s.slice(1)]); })();
const chase = {on: false, s: 0, t: 0, said: 0};
const wisp = {on: false, x: 0, y: 0, s: 0};
function chaseStart() {
  beat('chase'); chase.on = true; chase.t = 0; chase.s = Math.max(polyProj(CH_P, dogC.x, dogC.y).s, polyProj(CH_P, hero.x, hero.y).s + 46); chase.said = 0;
  { const [px, py] = polyPt(CH_P, chase.s); dogC.x = px; dogC.y = py + 3; dogC.face = 1; }   // he's already gone a few bounds, hackles up
  wisp.on = true; wisp.s = chase.s + 70; [wisp.x, wisp.y] = polyPt(CH_P, wisp.s);
  dogC.bark = 1.2; sfx.woof && sfx.woof();
  say2([['boy', 'Something small and bright, low over the old road. It bobs, like it\'s waiting.'], ['boy', 'The dog sees it too.']], () => { say('He\'s off! Down the old road, east, after the light.', 3.4); });
}
function chaseStep(dt, hd) {
  if (scene === 'circle') { dogC.moving = false; dogC.face = -1; if (Math.random() < dt * .6) dogC.bark = .5; return true; }
  if (scene !== 'wild') return false;
  chase.t += dt; if (convo) { dogC.moving = false; return true; }
  const hp = polyProj(CH_P, hero.x, hero.y), ahead = chase.s - hp.s;
  const sp = Math.hypot(hero.x - dogC.x, hero.y - dogC.y) < 28 ? 130 : ahead > 170 || hp.d > 160 ? 0 : 98;   // never underfoot                                           // he waits (barking back at you) when you lag
  chase.s = Math.min(CH_P.L, chase.s + sp * dt); wisp.s = Math.min(CH_P.L + 40, Math.max(wisp.s, chase.s + 60 + Math.sin(chase.t * 2) * 10));
  [wisp.x, wisp.y] = wisp.s <= CH_P.L ? polyPt(CH_P, wisp.s) : [5580, 2886 - (wisp.s - CH_P.L)];
  const [px, py] = polyPt(CH_P, chase.s); dogMove(px, py + 3, 112, dt);
  if (Math.hypot(dogC.x - px, dogC.y - py) > 60) { dogC.x = px; dogC.y = py + 3; }
  if (!sp) { dogC.face = hero.x > dogC.x ? 1 : -1; if (Math.random() < dt * .8) { dogC.bark = .5; lead.bang = 1; sfx.woof && sfx.woof(); } dogC.moving = false;
    if (chase.said < 1 && chase.t > 4) { chase.said = 1; say('He barks back at you, then at the light. Come ON.', 3); } }
  if (chase.s >= CH_P.L - 2) { dogC.moving = false;
    if (chase.said < 2) { chase.said = 2; wisp.on = false; say('He\'s through the gap in the stones. You can hear him barking in there.', 3.6); }
    dogC.x = 5580; dogC.y = 2900; }
  return true;
}
// in the circle: the dog at the stone, whining; grabbing him is what breaks it
const runeMay = () => false;   // v0.18: the stone is never broken on purpose; only the grab-the-dog hold breaks it
let denyT13 = 0;
function runeNo() { if (denyT13 > 0) return; denyT13 = 2.5; say2([['boy', 'Cold stone, all over little marks. Under your hand it hums, like a held breath.']]); }
INTERACT.circle.push({x: () => MONO[0] + 16, y: () => MONO[1] + 12, r: 26, label: 'to grab the dog', badge: () => [MONO[0] + 16, MONO[1] - 14], when: () => !!story.chasing && rune.state === 'intact',
  act() { say2([['boy', 'He\'s up on his hind legs at the big stone, scrabbling, whining at the marks on it.'], ['boy', 'You grab his collar and haul. Your other hand goes flat on the stone.'],
    ['boy', 'It\'s cold as ice. And then it isn\'t.']], () => { breakRune(); chase.on = false; beat('chased'); dogC.on = true; dogC.st = 'heel'; }); }});

// ---- day 3: the dam, and the fight that gets away from him ----------------------------------------------------------------------
const DAM = {x: 3100, y: 4220, edge: [3010, 4196]};
const dam = {n: 0, swim: false, t: 0};
const AMB = {x: 2900, y: 4168};
function damDogStep(dt, hd) {
  dam.t += dt; const [ex, ey] = DAM.edge, sx = ex + 30 + Math.sin(dam.t * .7) * 18, sy = ey + 14 + Math.cos(dam.t * .5) * 8;
  dogC.x += (sx - dogC.x) * Math.min(1, dt * 2); dogC.y += (sy - dogC.y) * Math.min(1, dt * 2); dogC.face = Math.cos(dam.t * .7) > 0 ? 1 : -1; dogC.moving = true; dogC.run = false; dogC.ft += dt * 5;
  if (Math.random() < dt * 3) puff(dogC.x + (Math.random() - .5) * 10, dogC.y, (Math.random() - .5) * 20, -10, 'rgba(220,240,255,A)', 0, 0, .5, 1);
  if (dam.t > 6) { dam.swim = false; dam.n++; dogC.x = ex - 10; dogC.y = ey; dogC.moving = false; for (let i = 0; i < 14; i++) puff(dogC.x, dogC.y - 6, (Math.random() - .5) * 60, -20 - Math.random() * 20, 'rgba(200,230,255,A)', 0, 0, .6, 1);
    say(dam.n === 1 ? 'He shakes himself off. All over you. On purpose.' : 'Out again, grinning, pond weed on one ear.', 3); }
  return true;
}
INTERACT.wild.push({x: DAM.edge[0] - 14, y: DAM.edge[1], r: 30, label: () => dam.n ? 'to throw the stick in' : 'to let him swim', badge: [DAM.edge[0] - 14, DAM.edge[1] - 26],
  when: () => story.day >= 3 && story.d3talk && !story.dogGone && dogC.on && !dam.swim && !stick.on && !amb.stage,
  act() { dam.swim = true; dam.t = 0; dogC.bark = .4; sfx.woof && sfx.woof(); for (let i = 0; i < 18; i++) puff(DAM.edge[0] + 24, DAM.edge[1] + 10, (Math.random() - .5) * 70, -30 - Math.random() * 30, 'rgba(210,236,255,A)', 0, 0, .7, 1);
    say(dam.n ? 'Stick, splash, dog. The yabbies scatter.' : 'He\'s in before you finish saying it, paddling circles, delighted with himself.', 3); }});

// the ambush: the world stays the world (drawn by drawWorld), but it's a fight
SCENES.ambush = {w: WL.w, h: WL.h, timed: true, zone: true, fight: true, dodge: true, doors: []};
const amb = {stage: 0, t: 0, wt: 0, fin: false};
function ambArena(x, y) { return ((x - AMB.x) / 124) ** 2 + ((y - AMB.y - 6) / 80) ** 2 < 1; }
function ambSpirit(kind, x, y, i) { const K = SPIRIT_KINDS[kind];
  const s = {kind, K, i, x, y, hx: x, hy: y, z: K.float, vx: 0, vy: 0, state: 'notice', t: .4, hp: K.hp, mood: .7, calmK: 0, flash: 0, face: 1, tx: x, ty: y, cd: .8 + Math.random(), shot: 0, bob: i * 2, orbOut: false, alt: 0,
    enc: kind === 'hush' || kind === 'echo' ? 'hearing' : 'spiritWood', seen: 1};
  calmInit(s); for (let k = 0; k < 12; k++) puff(x, y - 8, (Math.random() - .5) * 50, -Math.random() * 40, `rgba(${K.glow.join(',')},A)`, 0, 0, .7, 1); return s; }
function ambWave(n) {
  const pts = [[AMB.x + 90, AMB.y + 20], [AMB.x + 70, AMB.y - 40], [AMB.x - 80, AMB.y - 30], [AMB.x - 70, AMB.y + 40], [AMB.x + 10, AMB.y - 54], [AMB.x + 40, AMB.y + 55], [AMB.x - 100, AMB.y + 5]];
  const W_ = [['pip', 'moss', 'hush'], ['elder', 'echo', 'pip', 'moss'], ['pip', 'pip', 'hush', 'echo', 'pip']][n];
  W_.forEach((k, i) => { let [x, y] = pts[(i + n * 2) % pts.length]; for (let j = 0; j < 8 && !inClearing(x, y); j++) { x += (AMB.x - x) * .25; y += (AMB.y - y) * .25; } spirits.push(ambSpirit(k, x, y, spirits.length)); });
  amb.stage = n + 1; amb.wt = 0;
  if (n === 1) { say('More of them. Out of the trees, where he was staring.', 3); shakeT = .3; }
  if (n === 2) { say('Too many. The dog won\'t stop barking.', 3); shakeT = .5; vignette = .3; }
}
function ambStart() {
  beat('ambush'); amb.t = 0; amb.wt = 0; amb.fin = false; spirits = []; FIRE_ = [AMB.x, AMB.y]; orbs.length = 0; shots.length = 0; arrows.length = 0; hearts = HMAX; atkTok = null; tokCd = 0;
  dam.swim = false; stick.on = false; hour = Math.max(hour, 17.3);
  if (!ambArena(hero.x, hero.y) || !free(hero.x, hero.y)) { hero.x = AMB.x - 40; hero.y = AMB.y + 10; }
  scene = 'ambush'; uiSync(); fit(); snapCam(); questSync(); dogC.x = hero.x + 20; dogC.y = hero.y + 4; dogC.st = 'heel'; dogC.cd = 1; dogC.wait = 0;
  say2([['boy', 'The windmill stops. The water goes flat as glass.'], ['boy', 'Then the reeds light up from underneath.']], () => { ambWave(0); });
}
function ambStep(dt) {
  if (cut || convo || amb.fin || !amb.stage) return;
  amb.t += dt; amb.wt += dt; vignette = amb.stage >= 3 ? .25 + .1 * Math.sin(amb.t * 3) : Math.max(0, vignette - dt * .2);
  const live = spirits.filter(s => s.state !== 'calm').length;
  if (amb.stage === 1 && (live <= 1 || amb.wt > 32)) ambWave(1);
  else if (amb.stage === 2 && (live <= 1 || amb.wt > 40)) ambWave(2);
  else if (amb.stage === 3 && (amb.wt > 9 || live <= 1)) ambFinale();
  if (amb.stage >= 3 && hearts <= 2 && !amb.fin) ambFinale();
  if (dogC.on && Math.random() < dt * (amb.stage >= 3 ? 1.6 : .4)) dogC.bark = .4;
}
function ambItems(items_) {
  for (const s of spirits) items_.push({x: s.x, y: s.y, hw: 11, hh: 24 + s.z, d: () => drawSpirit(s)});
  for (const o of orbs) if (!o.taken) items_.push({x: o.x, y: o.y, hw: 4, hh: 10, d: () => drawOrb(o)});
  for (const o of shots) items_.push({x: o.x, y: o.y, hw: 4, hh: 14, d: () => drawShot(o)});
}
// the dog: the big one goes for the boy, and the dog gets there first
function ambFinale() {
  amb.fin = true; amb.stage = 4; const hx = hero.x, hy = hero.y;
  big.on = true; big.scene = 'ambush'; big.k = 0; big.break = 0; big.wind = 0;
  const side = (typeof DAM !== 'undefined' && DAM.x + 330 < hx) ? -1 : 1; big.x = hx + side * 110; big.y = hy - 70;   // v0.18: from the treeline where the presence stood big.z = 6;
  hero.moving = false; hero.inv = 99; hero.punch = 0; hero.charge = null; dogC.st = 'cut'; dogC.on = true; atkTok = null; hero.down = 0;
  for (const s of spirits) { s.state = 'idle'; s.t = 9; s.vx = (s.x - hx) * 1.5; s.vy = (s.y - hy); }
  runCut([
    {at: 0, dur: 1.2, during: k => { vignette = Math.max(vignette, k * .6); }},
    {at: .3, fn: () => { say('Something comes out of the trees. The thing from before. It doesn\'t stop.', 2.6); dogC.bark = 1.4; dogC.face = side; shakeT = .4; }},
    {at: .9, dur: 1.8, during: k => { big.k = k; big.z = 6 + k * 5; }},
    {at: 2.7, dur: 1.4, during: (k, dt) => { big.x += (hx + side * 34 - big.x) * Math.min(1, dt * 2.4); big.y += (hy - 4 - big.y) * Math.min(1, dt * 2.4); hero.dir = dir8(big.x - hero.x, big.y - hero.y); }},
    {at: 4.1, dur: .9, during: k => { big.wind = k; shakeT = Math.max(shakeT, .05); }},
    {at: 4.2, dur: .7, during: (k, dt) => { dogC.x += (hx + side * 20 - dogC.x) * Math.min(1, dt * 9); dogC.y += (hy + 1 - dogC.y) * Math.min(1, dt * 9); dogC.face = side; dogC.moving = true; dogC.run = true; dogC.ft += dt * 14; }},
    {at: 4.95, fn: () => { dogC.moving = false; dogC.bark = .6; }},
    {at: 5.05, fn: () => { big.wind = 0; flashT = .4; shakeT = .55; hitstop = .14; dogC.x = hx + side * 19; dogC.y = hy + 2;
      for (let i = 0; i < 34; i++) { const a = i / 34 * Math.PI * 2; puff(big.x - side * 10, big.y - 18, Math.cos(a) * 90, Math.sin(a) * 56, i % 2 ? 'rgba(200,170,255,A)' : 'rgba(255,255,255,A)', 0, 0, 1.1, 1); }
      for (const s of spirits) for (let k = 0; k < 8; k++) puff(s.x, s.y - 10, (Math.random() - .5) * 60, -Math.random() * 40, `rgba(${s.K.glow.join(',')},A)`, 0, 0, .9, 1);
      spirits.length = 0; shots.length = 0; }},
    {at: 5.2, dur: 1.6, during: k => { big.break = k; }},
    {at: 5.7, fn: () => { dogC.dead = true; dogC.deadScene = 'ambush'; dogC.on = false; }},
    {at: 6.9, fn: () => { big.on = false; }},
    {at: 7.6, fn: () => say2([['boy', 'He went straight at it. He didn\'t even slow down.'], ['boy', '...Hey. Hey. Come on, up you get.'], ['boy', 'He doesn\'t get up.']])},
    {at: 7.8, dur: .1, during: () => { if (convo) cut.t = 7.8; }},
    {at: 8.2, fn: () => { talkClose(); sayEl && sayEl.classList.remove('on'); document.body.classList.add('carding'); }},
    {at: 8.2, dur: 2.4, during: k => { blackout = k; vignette = .6 * (1 - k); }},
    {at: 10.6, fn: () => { dogC.dead = false; hero.inv = 0; hearts = HMAX; FIRE_ = DG_.fire; spirits = spiritsD1; beat('dogGone'); hour = 18.9; scene = 'out'; hero.x = GRAVE[0] - 20; hero.y = GRAVE[1] + 4; hero.dir = 3;
      unstick(); pending = null; parts.length = 0; uiSync(); fit(); snapCam(); cardDim = 1; vignette = 0; questSync(); }},
    {at: 10.7, dur: 1.2, during: k => { blackout = 1 - k; }},
    {at: 11.2, fn: () => { cardText = 'You carried him home.'; }},
    {at: 14.6, fn: () => { cardText = ''; }},
    {at: 15.0, dur: 2.2, during: k => { cardDim = 1 - k; blackout = 0; }},
    {at: 17.3, fn: () => { blackout = 0; vignette = 0; cardDim = 0; document.body.classList.remove('carding'); say('The porch lamp is lit. The yard is very quiet.', 3.6); }},
  ]);
}

// ---- after: the road (travellers, a wary farmer, a kid), then the Ranger ------------------------------------------------------
function roadFolk(id, x, y, row, lines, when, opt = {}) { const f = folk(id, 'wild', x, y, row, lines, opt); f.sheet2 = true; f.when = when;
  INTERACT.wild.push({x: () => f.x, y: () => f.y, r: 24, label: 'to talk', badge: () => [f.x, f.y - 34], when, act() { f.hop = .2; say2(f.lines[f.line++ % f.lines.length]); }}); return f; }
const afterCall = () => !!story.called && !story.ranger;
roadFolk('traveller2', 2540, 3918, 6, [[['traveller2', 'Afternoon. Don\'t mind us, just resting the feet.'], ['traveller3', 'He\'s resting. I\'m carrying everything.']],
  [['traveller2', 'We\'re walking to the coast. She says it\'s a week. I say it\'s a fortnight.'], ['traveller3', 'He stops for every dog. Every single dog.']], [['traveller2', 'Here. An apple for the road. You look like you need one.']]], afterCall);
roadFolk('traveller3', 2568, 3924, 5, [[['traveller3', 'We passed your place on the way through. Lovely porch. The lamp was on.']], [['traveller3', 'Every town\'s got one road in. Kindlewick\'s got a few more than it lets on.']]], afterCall, {face: -1});
roadFolk('wary', 3250, 2896, 7, [[['wary', 'That\'s far enough, thanks.'], ['wary', '...Oh. You\'re just a kid. Sorry. Funny few days.']],
  [['wary', 'Lost three ewes this week. Not to foxes. Not to anything I can find.']], [['wary', 'The old gate up the trail\'s hanging open. Wire snapped clean. Nobody\'s owned up.']]], afterCall);
roadFolk('kid', 4072, 2196, 10, [[['kid', 'Are you going up the trail? I\'m not allowed. I\'ve been up it twice.']], [['kid', 'There\'s a lady by the mound who trims the lanterns. She talks to it. I said hello four times.']],
  [['kid', 'If you see a lizard with a blue tongue, that\'s Gerald. Say hi.']]], afterCall);
const ROAD_SAID = {};
function roadSay() {
  if (!afterCall()) return;
  for (const [id, x, y, line] of [['t', 2550, 3920, 'Two travellers on the verge, packs off, sharing an apple.'], ['w', 3250, 2896, 'A farmer by the fence line, watching you come.'], ['k', 4072, 2196, 'A kid on a rock, kicking their heels.']])
    if (!ROAD_SAID[id] && Math.hypot(hero.x - x, hero.y - y) < 170) { ROAD_SAID[id] = true; say(line, 3); }
}

// ---- the Ranger: sounds stop him dead (a stagger, a line, then he goes on) -----------------------------------------------------
const FLINCH_LINES = ['...Sorry. Loud.', 'Keep going. I\'m right behind you.', 'That noise. Every time.', 'I\'m fine. I\'m fine.', 'Just... give me a second.'];
let flinchN = 0, flinchCd = 0;
function rangerFlinch(force) {
  const p = party.find(q => q.id === 'ranger'); if (!p || flinchCd > 0 || cut) return false;
  p.flinch = .7; flinchCd = force ? 2.5 : 6;
  if (flinchN < FLINCH_LINES.length && (flinchN < 3 || Math.random() < .3)) { const L = FLINCH_LINES[flinchN++]; setTimeout(() => { if (!convo && !cut) say('Ranger: ' + L, 2.4); }, 500); }
  return true;
}
function flinchStep(dt) {
  flinchCd = Math.max(0, flinchCd - dt);
  if (!FIGHTSC.has(scene)) return;
  for (const s of spirits) { if (s.state === 'attack' && !s.flinchSeen) { s.flinchSeen = true; const p = party.find(q => q.id === 'ranger'); if (p && Math.hypot(s.x - p.x, s.y - p.y) < 90) rangerFlinch(); }
    else if (s.state !== 'attack') s.flinchSeen = false; }
}

// ---- Kindlewick: rooms to go into, folk with jobs, guards on the gates ------------------------------------------------------
ROOMS12.push('pub', 'records', 'bakery', 'cottage', 'guard');
for (const r of ['pub', 'records', 'bakery', 'cottage', 'guard']) INTERACT[r] = [];
const CITY_DOORS = {};
for (const [spr, x, fy, room] of CITY_BLD) { if (!room) continue; const C = A.city[spr], x0 = x + C.door[0], x1 = x + C.door[1];
  CITY_DOORS[room] = {x0: x0 - 3, x1: x1 + 3, y0: fy - 6, y1: fy + 8, badge: [(x0 + x1) / 2, fy - 36], out: [(x0 + x1) / 2, fy + 14]};
  SCENES.wild.doors.push({...CITY_DOORS[room], to: room, at: A[room].entry, dir: 1, kind: 'press', label: 'to go in'});
  SCENES[room] = {w: 320, h: 180, room: true, zoom: 1.5, doors: [{...A[room].exit, to: 'wild', at: CITY_DOORS[room].out, dir: 0, kind: 'auto', side: 's'}]}; }
function cityFolk(id, sc, x, y, row, lines, opt = {}) { const f = folk(id, sc, x, y, row, lines, opt); f.sheet2 = true; if (opt.still) f.still = true;
  INTERACT[sc].push({x: () => f.x, y: () => f.y + (opt.reach || 0), r: opt.r || 24, label: 'to talk', badge: () => [f.x, f.y - 34], when: opt.when,
    act() { f.hop = .2; say2([[f.id, f.lines[f.line++ % f.lines.length]]]); }}); return f; }
// the first haven's new gate
cityFolk('guard', 'wild', 2378, 822, 0, ['Morning. Mind the cart ruts, they\'ll have your ankle.', 'Gate shuts at dark. Knock loud, I\'m a heavy sleeper.', 'Nothing gets past me. Except the cat. The cat gets past me.'], {still: true});
cityFolk('guard2', 'wild', 2468, 822, 1, ['They put the walls up in my nan\'s time. Never needed them. Still nice to have.', 'You\'re the egg lad. Grandma\'s eggs. Best on the hill.', 'I count the carts. Eleven today. Twelve if you count yours.'], {still: true, face: -1});
// Kindlewick's gate and streets
cityFolk('sergeant', 'wild', 9158, 2022, 0, ['Captain does the talking. I do the standing.', 'Been on this gate since Tuesday. Which Tuesday, I couldn\'t tell you.', 'Square\'s up the top. Quiet these days. Don\'t ask me, I only do the gate.'], {still: true});
cityFolk('captain', 'wild', 9244, 2022, 1, ['Mind your mate there. The bells get everybody, first night.', 'No dogs on the high street. Unless they\'re good ones.', 'The Undercroft\'s shut. Grille\'s been down since spring.'], {still: true, face: -1});
cityFolk('baker', 'wild', 9090, 1496, 2, ['Last loaves going cheap. Well. Going.', 'Up at three, every day. Ask me how I feel about roosters.', 'Try the apple scroll. My mum\'s recipe. She\'d hate what I\'ve done to it.']);
cityFolk('fiddler', 'wild', 9150, 1080, 3, ['(She plays faster when you watch. Then slower, to see if you\'ll stay.)', 'Request? I know four songs and all of them are this one.', 'Come back after dark. The square gets loud.'], {fr: .3});
cityFolk('dancer2', 'wild', 9188, 1102, 8, ['One, two, and turn! You\'re thinking about it. Don\'t think about it.', 'My feet hurt and I\'ve never been happier.', 'Everyone dances in Kindlewick. Even the guards, after midnight.'], {fr: .35});
cityFolk('orchardist', 'wild', 8812, 1592, 4, ['Russets this side, Pink Ladies that side. Don\'t let anyone tell you different.', 'Windfalls are free. Pickings are not.', 'Bees did well this year. So did the wasps, unfortunately.']);
cityFolk('trader', 'wild', 9700, 1112, 5, ['Everything on the cloth, a coin apiece. Everything under the cloth, ask nicely.', 'Got a compass that points to wherever you left your keys. Mostly.', 'You look like a buyer. Or a looker. I like lookers too.']);
cityFolk('elder', 'wild', 9126, 862, 9, ['The Old Square\'s through the little gate. Older than the walls. Older than me, nearly.', 'When I was a girl the whole town was the square. Look at it now.', 'Sit a while. Nobody\'s in a hurry here after sundown.']);
cityFolk('neonkid', 'wild', 9590, 1112, 10, ['The hall sign flickers on the "w". Nobody fixes it. It\'s better like that.', 'I know every shortcut. That\'s my whole job.', 'Bet you can\'t find the cat on the roofs. Nobody can.']);
cityFolk('porter', 'wild', 9262, 978, 11, ['The Tipsy Lantern. Best fire in town, second-best stew.', 'Kids in by nine, out by nine-thirty. That\'s the rule.', 'Band\'s on at dusk. They\'re loud. They\'re good, but they\'re loud.'], {still: true});
cityFolk('crier', 'wild', 9300, 1160, 9, ['Hear ye! Market Saturday! Lost: one goat, answers to "Oi"!', 'Hear ye! The Undercroft remains shut until further notice!', 'Hear ye! ...That\'s all, really. I just like saying it.']);
cityFolk('busker2', 'wild', 9470, 1420, 3, ['(A tin whistle, a tune with no ending. It goes round and round.)', 'Songs for coins. Songs for nothing, too. I\'m not proud.', 'Down those stairs there used to be music every night. Now it\'s just me up here.'], {fr: .3});
cityFolk('mum', 'wild', 8770, 1516, 4, ['Wipe your feet if you\'re coming in. You\'re coming in? Wipe your feet.', 'The little one\'s got the cat in a basket again.', 'Take an apple. Take two. We\'ve got four hundred.'], {face: -1});
// inside
cityFolk('publican', 'pub', 214, 74, 2, ['What\'ll it be? Lemonade? Lemonade.', 'Stage is free after nine. Mostly free. Some nights it\'s just the one bloke and his spoons.', 'Lanterns over the bar came from the Old Square. Older than the building.'], {r: 30, reach: 26});
cityFolk('drummer', 'pub', 50, 92, 3, ['(Tap, tap-tap, tap. On the table, the glass, your shoulder.)', 'Band\'s on a break. The break\'s been about a year.', 'You\'ve got rhythm, I can tell. It\'s in the walk.'], {fr: .3});
cityFolk('regular2', 'pub', 120, 140, 7, ['This is my chair. It knows my shape.', 'They say the Undercroft had a dance floor once. Walls shook.', 'Don\'t order the stew. Order the soup. It\'s the same stew.']);
cityFolk('recordist', 'records', 160, 72, 11, ['Browse. Touch. Don\'t lick, we had an incident.', 'That one\'s a field recording. Rain on a tin roof, forty minutes. Bestseller.', 'Music\'s just remembering out loud.'], {r: 30, reach: 26});
cityFolk('bakerin', 'bakery', 214, 80, 2, ['Mind the oven door, it bites.', 'Crusts for the ducks. Not for you. Fine, one crust.', 'The whole street wakes up to this smell. Best alarm clock there is.'], {r: 30, reach: 26});
cityFolk('orchardkid', 'cottage', 110, 120, 10, ['This is Biscuit. She\'s a cat, she just lives in the basket.', 'We\'ve got an orchard and a half. The half is the neighbours\', but they don\'t know.', 'Do you want to see my rock collection? It\'s mostly the one rock.']);
cityFolk('gran2', 'cottage', 226, 86, 9, ['Sit, sit. You look like you\'ve walked a long way.', 'Everyone here is from somewhere else, love. Even me.', 'There\'s always a bed here, if you need one. Always.'], {r: 30});
cityFolk('guardin', 'guard', 214, 82, 1, ['Gatehouse. Kettle\'s there. Help yourself, just don\'t tell the captain.', 'Spears are for show. Mostly for show. Show and leaning.', 'Lost property\'s in the barrel. Three left boots and a trumpet.'], {r: 30, reach: 26});

// ---- the haven on day 2: the grocer takes the eggs and has news ----------------------------------------------------------------
NPC_LINES.vendorEggs = [['vendor', 'Ah, Grandma\'s eggs! Lovely. Tell her ta from me.'], ['vendor', 'Tomatoes? She said that? Oh, she\'s a terrible liar, your gran. Tell her thank you.'],
  ['vendor', 'Here, a plum for the walk home. One for the dog too, if he likes plums. They all like plums.']];
NPC_LINES.sitter = ['Lovely day for it.', 'My grandson\'s teaching me cards. I let him win. Mostly I just lose.', 'The tea here is never in a hurry.'];
NPC_LINES.sweeper = ['Petals everywhere this time of year.', 'Hall\'s shut, so I\'m sweeping the steps for nobody. Very peaceful.', 'Sweep, sweep. Never quite done.'];
NPC_LINES.gardener = ['They like a drink in the evening.', 'I talk to them. The tomatoes, not the bees. The bees don\'t listen.', 'This one is my favourite pot.'];

// ---- the quest line ---------------------------------------------------------------------------------------------------------
function questText() {
  const S = story;
  if (!S.dogGone) {
    if (S.day === 1) {
      if (!S.talkedGran) return 'Find Grandma out in the yard.';
      if (choresLeft() > 0) return `Chores: ${[!S.hens && 'feed the hens', !S.wood && 'split kindling', !S.water && 'fill the trough'].filter(Boolean).join(', ')}.`;
      if (!S.jam) return 'Tell Grandma the chores are done.';
      if (!S.jamDone) return 'Take the plum jam to the neighbour, west along the back track.';
      if (!S.glimmer) return 'Head home before dark.';
      return 'Bed. The day is done.';
    }
    if (S.day === 2) {
      if (!S.eggs) return 'Grandma is calling from the yard.';
      if (!S.hasDog && !S.home2 && !S.dogFire) return 'Take the dog with you. He is by his kennel.';
      if (!S.haven1) return scene === 'haven' ? 'Find the grocer\'s cart, along the market street.' : 'Take Grandma\'s eggs to the haven. The dog knows the way.';
      if (S.chasing) return 'After him! Down the old road, east, to the stones.';
      if (!S.dungeon1Done) return S.chased ? 'Go down after the dog.' : 'Head home. South at the crossroads.';
      if (!S.home2) return 'Head home. It\'s late, and Grandma will be waiting up.';
      return 'Bed. The day is done.';
    }
    if (!S.d3talk) return 'Grandma is calling from the yard.';
    if (!S.hasDog) return 'Whistle up the dog. He is by his kennel.';
    return 'Take the dog down to the dam for a swim, past the windmill.';
  }
  if (!S.sawEmpty) return 'Find Grandma.';
  if (!S.called) return 'Rest a while. The house is very quiet.';
  if (!S.ranger) return 'Go through the old gate, up the trail from the east woods.';
  if (!S.d2room1) return 'Follow the hum to the mound by the rain pond.';
  if (!S.h2done) return 'Go on down. Follow the sound of the water.';
  if (!S.city) return 'Take the road east from the rain pond, a long way, to Kindlewick.';
  return 'Explore Kindlewick. (This is as far as the demo goes.)';
}

// ---- per-frame and on-arrival hooks ------------------------------------------------------------------------------------------
function wlStep13(dt) {
  const S = story;
  if (S.day === 2 && S.haven1 && !S.chasing && !S.chased && !S.dungeon1Done && dogC.on && !cut && !convo && Math.hypot(hero.x - J2[0], hero.y - J2[1]) < 200) chaseStart();
  if (S.day >= 3 && S.d3talk && !S.dogGone && !S.ambush && dogC.on && dam.n >= 2 && !dam.swim && !cut && !convo && Math.hypot(hero.x - DAM.x, hero.y - DAM.y) < 220) ambStart();
  if (!S.city && hero.x > 8600 && hero.y > 440 && hero.y < 2200) { beat('city'); say('Kindlewick. Walls, a gatehouse, lanterns on every string. Everyone talking. Nobody playing.', 3.6); }
  roadSay(); ix13Step();
}
function story13After(dt) {
  denyT13 = Math.max(0, denyT13 - dt);
  glimStep(dt); flinchStep(dt);
}
function sceneEntered13(from) {
  const S = story;
  if (scene === 'circle' && S.chasing && !S.chased) { dogC.on = true; dogC.wait = 0; dogC.x = MONO[0] + 16; dogC.y = MONO[1] + 12; dogC.face = -1; setTimeout(() => say('He\'s at the big stone, up on his hind legs, whining.', 3), 600); }
  if (scene === 'out' && S.day === 2 && S.dungeon1Done && !S.home2 && from === 'wild') { hour = Math.max(hour, 20.2); setTimeout(() => { if (scene === 'out' && !cut) home2(); }, 900); }
  if (scene === 'out' && S.jamDone && !S.glimmer) glim.t = -1;
  if (scene === 'hear' && S.ranger) setTimeout(() => rangerFlinch(true), 1400);
  if (scene === 'hear2') h2Enter(from);
  if ((scene === 'wild' || scene === 'dungeon' || scene === 'out') && from !== 'ambush' && spirits !== spiritsD1 && !amb.stage) { spirits = spiritsD1; FIRE_ = DG_.fire; }
  if (scene === 'dungeon') { spirits = spiritsD1; FIRE_ = DG_.fire; }
}
function items13(out, a, b, t) {
  if (scene === 'out' && story.dogFire && !story.dogGone) out.push({x: 196, y: 186, hw: 10, hh: 14, d: () => { drawDogC(a, b, t, 196, 186, 7, false);
    if (Math.floor(anim * 1.2) % 3 === 0) { g.fillStyle = 'rgba(240,240,255,.7)'; const k = (anim * 8) % 8; g.fillRect(204 + Math.round(k * .4), 172 - Math.round(k), 2, 1); g.fillRect(205 + Math.round(k * .4), 171 - Math.round(k), 1, 1); } }});
  if (scene === 'out' && glim.t > 1 && (!story.glimmer || (convo && glim.t < 30))) out.push({x: glim.x, y: 400, hw: 2, hh: 2, d: () => { const k = .35 + .65 * Math.abs(Math.sin(performance.now() / 1000 * 7) * Math.sin(performance.now() / 1000 * 2.3)); glow(glim.x, glim.y, 20, 'rgba(170,100,255,A)', .7 * k); glow(glim.x, glim.y, 8, 'rgba(220,180,255,A)', .9 * k);
    g.fillStyle = `rgba(245,230,255,${k.toFixed(2)})`; g.fillRect(glim.x - 1, glim.y - 1, 2, 2);
    for (let i = 0; i < 4; i++) { const ph = performance.now() / 1000 * 1.7 + i * 1.6, r = 4 + (ph % 1) * 9; g.fillStyle = `rgba(210,170,255,${(k * (1 - ph % 1)).toFixed(2)})`; g.fillRect(Math.round(glim.x + Math.cos(i * 2.1) * r), Math.round(glim.y - (ph % 1) * 10), 1, 1); } }});
  if (stick.on && (scene === 'out' || scene === 'wild')) out.push({x: stick.st === 'mouth' ? dogC.x : stick.x, y: (stick.st === 'mouth' ? dogC.y : stick.y) + .2, hw: 4, hh: 4, d: () => {
    let x, y; if (stick.st === 'fly') { const k = Math.min(1, stick.t / .55); x = stick.sx + (stick.x - stick.sx) * k; y = stick.sy + (stick.y - stick.sy) * k - Math.sin(k * Math.PI) * 26 + k * 14; }
    else if (stick.st === 'mouth') { x = dogC.x + dogC.face * 9; y = dogC.y - 9; } else { x = stick.x; y = stick.y; }
    g.fillStyle = '#6a4424'; g.fillRect(Math.round(x) - 4, Math.round(y) - 1, 9, 1); g.fillStyle = '#8a6036'; g.fillRect(Math.round(x) - 3, Math.round(y) - 2, 6, 1); }});
  if (wisp.on && scene === 'wild') out.push({x: wisp.x, y: wisp.y + 40, hw: 3, hh: 3, d: () => { const b_ = Math.sin(anim * 5) * 2, y = wisp.y - 14 + b_; glow(wisp.x, y, 12, 'rgba(200,150,255,A)', .5);
    g.fillStyle = '#f4e8ff'; g.fillRect(Math.round(wisp.x) - 1, Math.round(y) - 1, 3, 3); g.fillStyle = '#c8a0ff'; g.fillRect(Math.round(wisp.x) - 2, Math.round(y), 1, 1); g.fillRect(Math.round(wisp.x) + 2, Math.round(y), 1, 1); }});
}
// hooks for the playtest bot (merged into window.__scape)
function s13Hooks() { return {CHORE, DAM, AMB, CH_P, CITY_DOORS, CITY_BLD, get stick() { return stick; }, dam, amb, chase, wisp, glim, choresLeft, sleepOK13, ambStart, ambArena, granTalk13, rangerFlinch,
  get spiritsNow() { return spirits; }, get hearts() { return hearts; }, set hearts(v) { hearts = v; }, get vignette() { return vignette; }, FIGHTSC, get flinchN() { return flinchN; }, MONO, get rune() { return rune; }, wlBlock}; }
