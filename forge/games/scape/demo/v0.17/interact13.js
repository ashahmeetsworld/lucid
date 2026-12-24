// ==== v0.13 · a world you can poke at ==========================================================================================
// Breakables (tall grass, pots, crates, barrels, sacks, the neighbour's fence): a punch breaks them, they drop a coin or a thing.
// Enter on the world's props for a look (wells, troughs, notice boards, windows, graves...). A handful of small secrets.
// Consequences: the neighbour remembers his fence; the storekeeper puts prices up once. All of it is saved (story.broken / story.mem).
const BRK = /^(grass_|pots$|barrel|c_barrel|crate_|c_crate|bucket$|sack$|picket$|fencefrag$|old$|rail$)/;
const IXR = (id, s) => wlH(id, 3, s);                                                      // a fixed roll per object (same every visit)
function brkOk(o) { if (!BRK.test(o.s)) return false; if (o.tag === 'fence' || /^(picket|fencefrag|old|rail)$/.test(o.s)) return (o.x < 2000 && o.y > 4400) || o.x > 8600; return true; }
function ixInit() { if (!story.broken || typeof story.broken !== 'object') story.broken = {}; if (!story.mem || typeof story.mem !== 'object') story.mem = {}; }
function brkApply() {                                                                       // after load: take away what's already broken
  ixInit(); if (!WL_READY) return;
  for (const id in story.broken) { const o = WL_OBJ[+id]; if (o && !o.gone) brkRemove(o); }
}
const BRK_GONE = [], DBR_CELLS = [];
function brkRemove(o) {
  o.gone = true; BRK_GONE.push(o); const b = WL_BUCK.get((o.x >> 8) + ',' + (o.y >> 8)); if (b) { const i = b.indexOf(o); if (i >= 0) b.splice(i, 1); }
  if (o.tag === 'grass') return;
  const w = o.I.r[2], hw = Math.max(4, Math.min(14, w / 2 - 1));
  for (let y = o.y - 6; y <= o.y + 2; y += 2) for (let x = o.x - hw; x <= o.x + hw; x += 2) cgSet(x | 0, y | 0, 0);
}
function brkHit(o) {
  ixInit(); const id = WL_OBJ.indexOf(o), grass = o.tag === 'grass' || /^grass_/.test(o.s), fence = /picket|fence|^old$|^rail$/.test(o.s);
  const col = grass ? ['rgba(120,200,90,A)', 'rgba(170,230,120,A)'] : /pots/.test(o.s) ? ['rgba(200,120,80,A)', 'rgba(160,90,60,A)'] : /sack/.test(o.s) ? ['rgba(220,200,150,A)', 'rgba(240,230,190,A)'] : ['rgba(170,120,70,A)', 'rgba(120,80,50,A)'];
  for (let i = 0; i < (grass ? 12 : 16); i++) puff(o.x + (Math.random() - .5) * 8, o.y - 6, (Math.random() - .5) * 70, -20 - Math.random() * 40, col[i % 2], 0, 30 + Math.random() * 30, .7, grass ? 1 : 2);
  if (!grass) shakeT = Math.max(shakeT, .08);
  brkRemove(o); if (!grass) story.broken[id] = 1;
  const r = IXR(id, 7);                                                                     // what falls out
  if (grass) { if (r < .14) ixDrop(o, 'coin', 1); else if (r > .96) ixDrop(o, 'bloom', 1); }
  else if (/pots/.test(o.s)) { story.mem.pots = (story.mem.pots || 0) + 1; if (story.mem.pots === 13) { ixDrop(o, 'coin', 5); say2([['note', 'Inside the thirteenth pot, a folded note: "Please stop breaking my pots." It isn\'t signed.']]); } else if (r < .5) ixDrop(o, 'coin', 1 + (r < .15 ? 1 : 0)); }
  else if (/crate_ap|c_crate/.test(o.s)) ixDrop(o, r < .5 ? 'apple' : 'coin', r < .5 ? 1 : 2);
  else if (/crate|barrel/.test(o.s)) { if (r < .6) ixDrop(o, 'coin', 1 + Math.floor(r * 4)); else if (r < .8) ixDrop(o, 'twine', 1); }
  else if (/sack|bucket/.test(o.s)) { if (r < .5) ixDrop(o, 'coin', 1); }
  // who saw it
  if (fence && o.x < 2000 && !story.mem.fence) story.mem.fence = 1;
  if (!grass && LANE_DOORS.store && Math.hypot(o.x - LANE_DOORS.store.out[0], o.y - LANE_DOORS.store.out[1]) < 260 && !story.mem.shop) story.mem.shop = 1;
  if (!grass) saveGame('break');
}
function ixDrop(o, item, n) {
  if (item === 'coin') { invAdd('coin', n); sfx.coin && sfx.coin(); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; puff(o.x, o.y - 6, Math.cos(a) * 30, Math.sin(a) * 18 - 12, 'rgba(255,230,120,A)', 0, 0, .5, 1); } say(n > 1 ? `${n} coins.` : 'A coin.', 1.6); }
  else { invAdd(item, n); puff(o.x, o.y - 6, 0, -20, 'rgba(255,240,180,A)', 0, 0, .5, 1); say('You find: ' + ITEMS[item].name.toLowerCase() + '.', 2); }
}
const SCARECROWS = WL_PLACES.filter(([k]) => k === 'scarecrow').map(([, x, y]) => [x, y]);
// the punch lands on the nearest breakable in front of him
function brkStep() {
  if (!hero.punch || hero.hitDone || !WL_READY) return; const P = punchPose(); if (!P.live) return;
  let best = null, bd = 13;
  for (let j = (P.fy >> 8) - 1; j <= (P.fy >> 8) + 1; j++) for (let i = (P.fx >> 8) - 1; i <= (P.fx >> 8) + 1; i++) { const b = WL_BUCK.get(i + ',' + j); if (!b) continue;
    for (const o of b) { if (o.gone || !brkOk(o)) continue; const d = Math.hypot(o.x - P.fx, (o.y - 5 - P.fy) * 1.2); if (d < bd) { bd = d; best = o; } } }
  if (best) { hero.hitDone = true; brkHit(best); return; }
  for (const [sx, sy] of SCARECROWS) if (Math.hypot(sx - P.fx, sy - 14 - P.fy) < 14) { hero.hitDone = true; ixInit(); story.mem.crow = (story.mem.crow || 0) + 1; puff(sx, sy - 20, 0, -20, 'rgba(230,200,120,A)', 0, 0, .5, 2);
    if (story.mem.crow === 3) say2([['boy', 'His hat comes off and rolls into the furrow. He looks a lot less sure of himself without it.']]); else if (story.mem.crow < 3) say('Straw everywhere. He takes it well.', 1.8); }
}
// ---- looking at things --------------------------------------------------------------------------------------------------------
const LOOKS = {
  well: ['A well with a mossy lip. You drop a pebble. A long time later: plink.', 'Cold air comes up the shaft, smelling of stone and something like rain.'],
  noticeboard: ['LOST: one goat, answers to "Oi". FOUND: one goat, does not answer to anything.', 'A notice about the creek bridge, three seasons old. Someone has drawn a duck on it.', 'Dance at the hall, Saturday. The "Saturday" has been crossed out four times.'],
  trough: ['The trough is full and green at the edges. A water spider skates across.', 'Tadpoles. Hundreds. They all go still when your shadow falls on them.'],
  tank: ['A corrugated tank. You knock on it: half full, by the sound.', 'Somebody has painted a sunflower on the tank. It\'s peeling, but it\'s trying.'],
  windmill: ['The windmill ticks round. The tail fin has a dent from a hailstorm before you were born.'],
  mailbox: ['An old letterbox. Empty, except for a very settled spider.', 'Flag down. Nothing in it but a pine cone somebody posted as a joke.'],
  cartwheel: ['A cartwheel, three spokes missing. Ivy is trying to finish it.'], wheelbarrow: ['A wheelbarrow with a flat tyre, full of rainwater and one leaf.'],
  shed: ['Through the crack in the door: tools on nails, each one drawn round in pencil so you know where it goes.', 'A shed. It smells of oil and old apples.'],
  woodpile: ['Split wood, stacked bark-up so the rain runs off. Someone knew what they were doing.'], chopblock: ['An axe-scarred block. The axe is gone, put away properly.'],
  bench: ['A bench, worn pale where people sit. Two initials carved in a heart, and one of them scratched out.'],
  lamppost: ['A lamppost. Moths have already booked it for tonight.'], stonelantern: ['A stone lantern. Wax drips down one side, still soft.'],
  ruin: ['Old stones fitted without mortar. They\'ve stood longer than anything else out here.'], cabin: ['Through the window: a table set for two, and dust on both plates.'],
  farmhouse: ['Lace curtains. A cat on the sill watches you the whole time you watch it.'], kennel: ['A kennel with a name painted over the door, too faded to read.'],
  pump: ['A hand pump. Two strokes and it coughs up water so cold it hurts your teeth.'], planter: ['Geraniums in a cut-down barrel. Somebody waters them every morning.'],
  flowercart: ['A cart of cut flowers in buckets. A card: "Pay what they\'re worth to you."'], cafetable: ['Two cups, one with lipstick on the rim. Still warm.'],
  streettree: ['A street tree in an iron collar. Somebody has hung a little wooden bird on the lowest branch.'],
  cairn: ['Stones piled neat by careful hands. Scratched on the top one: BESS. A GOOD MARE.', 'A cairn. People add a stone when they pass. You add one.'],
  snag: ['A dead tree, white as bone. A kookaburra on the top branch is laughing at something.'], bale: ['A hay bale. It\'s warm in the middle, like it\'s been asleep.'],
  scarecrow: ['A scarecrow in a good wool hat, better than the one you\'ve got.'], sawhorse: ['A sawhorse with every leg a different length, somehow still level.'],
  tower: ['A wall tower, slate roof, a pennant gone pink with weather.'], gatearch: ['The gate arch. Initials cut into the keystone, a date, and a tiny carved apple.'],
  banner: ['A banner with a lantern stitched on it. One corner has been mended in a different colour.'],
  c_stall_fruit: ['Russets, Pink Ladies, a box of windfalls marked FREE (TAKE TWO, NOT TEN).'], c_stall_flower: ['Buckets of dahlias the size of your head. They smell like pepper.'],
  c_stall_bread: ['Cob loaves, scrolls, a sign: "Yesterday\'s bread, today\'s price."'], c_undercroft: ['Stairs down behind an iron grille. Faded posters for bands. Music must have come up these stairs every night once.'],
  c_hall: ['The music hall: THE LOW NOTE in tubes of light, one letter flickering. Muffled drums through the doors.'],
  c_house: ['Through the window: a family at dinner, everyone talking at once. The littlest one waves at you.', 'A window box of herbs. Inside, somebody practising the fiddle, badly, happily.', 'Curtains drawn. A radio playing something soft.'],
  c_cottage: ['Through the window: a kitchen hung with drying apples on strings.', 'A cottage window. A cat asleep in a fruit bowl.'],
  c_shop: ['Shop windows stacked with jars, maps, a stuffed owl wearing a tiny hat.', 'CLOSED, says the sign, and under it, smaller: "probably".'],
  c_tailor: ['A tailor\'s dummy in the window wearing a coat with forty buttons. You count. Forty-one.'], c_stable: ['A horse looks out over the half-door, decides you have no apples, and looks away.'],
  lane_: ['Through the window: shelves, warm light, someone reading with their feet up.'],
};
function lookKey(s) { if (s.startsWith('c_house') || s === 'c_records' || s === 'c_pub' || s === 'c_guard' || s === 'c_bakery') return 'c_house'; if (s.startsWith('c_cottage')) return 'c_cottage'; if (s.startsWith('c_shop')) return 'c_shop';
  if (s.startsWith('cairn')) return 'cairn'; if (s.startsWith('snag')) return 'snag'; if (s.startsWith('lane_')) return 'lane_'; if (s === 'cabin_broken') return 'cabin'; return LOOKS[s] ? s : null; }
let lookT = null;
function lookStep() {
  lookT = null; if (!WL_READY || convo || talk.on) return; let bd = 1e9;
  for (let j = (hero.y >> 8) - 1; j <= (hero.y >> 8) + 1; j++) for (let i = (hero.x >> 8) - 1; i <= (hero.x >> 8) + 1; i++) { const b = WL_BUCK.get(i + ',' + j); if (!b) continue;
    for (const o of b) { if (o.gone) continue; const k = lookKey(o.s); if (!k) continue; const w = o.I.r[2], big = w > 50, lx = big ? o.x - w * .3 : o.x, ly = o.y + (big ? 6 : 3), r = big ? 22 : 16;
      const d = Math.hypot(hero.x - lx, (hero.y - ly) * 1.25); if (d < r && d < bd) { bd = d; lookT = {o, k, x: lx, y: ly, big}; } } }
}
INTERACT.wild.push({x: () => lookT ? lookT.x : -999, y: () => lookT ? lookT.y : -999, r: 24, label: () => lookT && lookT.big ? 'to peek in' : 'to look', badge: () => lookT ? [lookT.x, lookT.o.y - Math.min(60, lookT.o.I.r[3]) - 4] : [0, 0], when: () => !!lookT,
  act() { const T = lookT, L = LOOKS[T.k], id = WL_OBJ.indexOf(T.o); ixInit(); const n = story.mem['l' + id] = (story.mem['l' + id] || 0) + 1;
    if (T.k === 'well' && n === 3) { say2([['boy', 'You drop a third pebble. Plink. Then, very faintly, a plink back up.']]); return; }
    if (T.k === 'windmill' && n === 5) { say2([['boy', 'The windmill creaks something that sounds a lot like "g\'day".']]); return; }
    if (T.k === 'scarecrow' && story.mem.crow >= 3 && !story.mem.hat) { story.mem.hat = 1; say2([['boy', 'You put his hat back on. He looks enormously relieved.']]); return; }
    say2([['boy', L[(id + n - 1) % L.length]]]); }});
// ---- small secrets (more above: the 13th pot, the third pebble, the scarecrow's hat, the windmill's g'day) ---------------------
Object.assign(ROLES, {dsign: 'Sign'});
INTERACT.wild.push({x: 1420, y: 1552, r: 18, label: 'to look', badge: [1420, 1522], act() { ixInit(); const n = story.mem.frog = (story.mem.frog || 0) + 1;
  if (n === 1) say2([['boy', 'In the reeds, a frog is sitting on a coin. It looks at you. It will not move.']]); else if (n === 2) { say2([['boy', 'The frog has moved. The coin hasn\'t. You take it. It feels like a fair deal.']]); invAdd('coin', 1); sfx.coin && sfx.coin(); saveGame('frog'); }
  else say2([['boy', 'The frog is back, sitting on nothing in particular, with great dignity.']]); }});
INTERACT.wild.push({x: 2500, y: 1306, r: 16, label: 'to sit', badge: [2500, 1276], act() { const [a, b, t] = mixAt(hour), n = NIGHTNESS[a] * (1 - t) + NIGHTNESS[b] * t; ixInit();
  if (n > .6) { story.mem.star = 1; say2([['boy', 'A shooting star, right over the haven roofs. You make a wish.'], ['boy', 'You don\'t tell anyone what it was.']]); }
  else say2([['boy', 'You sit a minute. The haven bells do the hour, slightly out of time with each other.']]); }});
INTERACT.wild.push({x: 4112, y: 2104, r: 18, label: 'to look', badge: [4112, 2076], when: () => !!story.called, act: () => say2([['boy', 'A blue-tongue lizard on a warm rock. "Hi, Gerald." He sticks his tongue out. Rude, or hello.']])});
INTERACT.wild.push({x: 9272, y: 2040, r: 16, label: 'to read', badge: [9272, 2010], act: lineTo('dsign', 'KINDLEWICK. No dogs on the high street (except good ones). No running in Lantern Square (except dancing).')});
INTERACT.cottage.push({x: 96, y: 136, r: 18, label: 'to pat the cat', badge: [96, 110], act: () => say2([['boy', 'The cat in the basket allows it. Once. Then she puts a paw on your hand to say: that will do.']])});
INTERACT.records.push({x: 100, y: 112, r: 20, label: 'to listen', badge: [100, 86], act: () => say2([['recordist', 'That one? Rain on a tin roof. Forty minutes of it.'], ['boy', 'It sounds exactly like home.']])});
// ---- the neighbour remembers his fence; the storekeeper puts the prices up (once) ----------------------------------------------
{ const f = FOLK.find(q => q.id === 'farmer');
  INTERACT.wild.unshift({x: () => f.x, y: () => f.y, r: 24, label: 'to talk', badge: () => [f.x, f.y - 34], when: () => !!story.mem && story.mem.fence === 1 && !items.has('jam'),
    act() { f.hop = .2; story.mem.fence = 2; say2([['farmer', 'Someone\'s been at my fence. Rails all over the paddock.'], ['farmer', '...Was it you? It was you. Look at your face.'], ['farmer', 'Kids. Next time, help me fix it after, eh.']], () => saveGame('fence')); }}); }
let shopUp = false;
function shopHook13(on) {
  ixInit();
  if (on && story.mem.shop === 1 && !shopUp) { shopUp = true; for (const k of STOCK) ITEMS[k].buy++; setTimeout(() => say('Storekeeper: "Saw what happened to my barrels. Everything\'s a coin dearer for you today."', 3.6), 200); }
  if (!on && shopUp) { shopUp = false; for (const k of STOCK) ITEMS[k].buy--; story.mem.shop = 2; }
}
// ---- the dream slip outside fights: a bridge that's only half there ------------------------------------------------------------
// At the washed-out creek bridge, holding the slip shows planks that aren't there; punch the glowing knot on the post and they stay.
const DBR = {x: 442, y0: 3374, y1: 3420, knot: [456, 3426]};
function dbrOpen(quiet) { for (let y = DBR.y0; y <= DBR.y1; y += 2) for (let x = DBR.x - 8; x <= DBR.x + 8; x += 2) { const i = (y >> 2) * CGW + (x >> 2); if (WL_CG[i]) DBR_CELLS.push(i); cgSet(x, y, 0); } if (!quiet) { story.mem.bridge = 1; saveGame('bridge'); } }
function dbrStep() {
  if (!story.mem || story.mem.bridge || !hero.punch || hero.hitDone || slip.k < .4) return; const P = punchPose(); if (!P.live) return;
  if (Math.hypot(P.fx - DBR.knot[0], P.fy - (DBR.knot[1] - 10)) < 18) { hero.hitDone = true; flashT = .12; shakeT = .25; for (let i = 0; i < 24; i++) puff(DBR.x, DBR.y0 + Math.random() * 46, (Math.random() - .5) * 60, (Math.random() - .5) * 30, 'rgba(214,196,255,A)', 0, 0, .8, 1);
    dbrOpen(); say('The half-there planks go solid under your feet. A bridge, out of nothing. It stays.', 3.6); }
}
function dbrItems(items_) {
  if (!WL_READY || Math.abs(hero.x - DBR.x) > 400 || Math.abs(hero.y - 3400) > 300) return; const open = story.mem && story.mem.bridge, k = open ? 1 : slip.k;
  if (k > .02) items_.push({x: DBR.x, y: DBR.y0 - 1, hw: 10, hh: 4, d: () => { g.globalAlpha = open ? 1 : Math.min(.85, k);
    for (let y = DBR.y0; y <= DBR.y1; y += 4) { g.fillStyle = open ? (y % 8 ? '#8a6a8a' : '#7a5a7c') : '#cdb8ff'; g.fillRect(DBR.x - 9, y, 19, 3); g.fillStyle = open ? '#4a3450' : '#8a70c8'; g.fillRect(DBR.x - 9, y + 3, 19, 1); }
    g.fillStyle = open ? '#5a4060' : '#a890e0'; g.fillRect(DBR.x - 10, DBR.y0 - 2, 2, DBR.y1 - DBR.y0 + 6); g.fillRect(DBR.x + 9, DBR.y0 - 2, 2, DBR.y1 - DBR.y0 + 6); g.globalAlpha = 1; }});
  if (!open && slip.k > .05) items_.push({x: DBR.knot[0], y: DBR.knot[1], hw: 4, hh: 14, d: () => { glow(DBR.knot[0], DBR.knot[1] - 10, 12, 'rgba(214,196,255,A)', .5 * slip.k); g.fillStyle = `rgba(240,230,255,${slip.k.toFixed(2)})`; g.fillRect(DBR.knot[0] - 1, DBR.knot[1] - 11, 3, 3); }});
}
INTERACT.wild.push({x: DBR.knot[0], y: DBR.knot[1] + 2, r: 18, label: 'to look', badge: [DBR.knot[0], DBR.knot[1] - 26], when: () => !(story.mem && story.mem.bridge),
  act: () => say2([['boy', 'The old bridge post. If you squint, half-asleep, you can almost see where the planks went.']])});
// ---- hooks --------------------------------------------------------------------------------------------------------------------
function ix13Step() { if (scene !== 'wild') return; brkStep(); dbrStep(); lookStep(); }
function ix13Items(items_) { dbrItems(items_); }
// a new game (or a load) starts from the world as built: put back what was broken, close the dream bridge
function brkRestoreAll() {
  for (const o of BRK_GONE.splice(0)) { o.gone = false; const k = (o.x >> 8) + ',' + (o.y >> 8); let b = WL_BUCK.get(k); if (!b) WL_BUCK.set(k, b = []); b.push(o);
    if (o.I.b && o.I.b.length) for (const p of o.I.b) cgPoly(p, o.x, o.y, o.f); }
  for (const i of DBR_CELLS.splice(0)) WL_CG[i] = 1;
}
function ix13New() { brkRestoreAll(); story.broken = {}; story.mem = {}; }
function ix13Load() { brkRestoreAll(); ixInit(); brkApply(); if (story.mem.bridge) dbrOpen(true); }
function ix13Hooks() { return {LOOKS, get lookT() { return lookT; }, brkOk, brkHit, BRK, DBR, dbrOpen, SCARECROWS, shopHook13, ix13Load}; }
