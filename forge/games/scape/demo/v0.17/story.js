// =====================================================================================================================
// v0.11 · ACT 1, THE FIRST STRETCH. Everything new in this build lives in this block (story.js), spliced into r20.js
// just before the asset loader. It adds:
//   · the outlands: three connected zones (fork, wood, pond) + edge exits joining the ranch, the first haven, the stone
//     circle, the hearing ruin and the second town
//   · the second town (a lantern square, the bar with a musician, the curio shop) and the hearing ruin's first room
//   · the story: flags, beats, gates, scripted moments, the quest line, autosave, the title screen and save / load
//   · the dog as a COMPANION (autonomous: beside, ahead, sniffing; helps in fights on its own; never in the line)
//   · the Ranger as the first PARTY member (JRPG line in the world; ranged AI in fights; "pass the swing" on E)
// Placeholder dialogue: warm, plain, short, Australian spelling, role tags only. Symbolism stays invisible.
// Parents: absent (not in the story for now). The grandfather has passed. The ranch is Grandma's.
// =====================================================================================================================
Object.assign(story, {awake: false, talkedGran: false, hasDog: false, eggs: false, haven1: false, chunk1: false, dogGone: false, granGone: false,
  sawEmpty: false, called: false, ranger: false, d2room1: false, sacral: false, bell: false, peeked: false, parents: 'absent'});
const ZN = [];                                                                            // v0.12: the boxed zones are gone; the outlands are one streamed scene, 'wild' (world.js)
const isZone = s => ZN.includes(s);
const TOWN = A.sacral, HEAR = A.hear;
// ---- scenes and exits -----------------------------------------------------------------------------------------------
// side: which way he must be walking to go through ('n' up, 's' down, 'e' right, 'w' left). gate(): a reason he can't yet.
const edge = (x0, x1, y0, y1, to, at, dir, side, gate) => ({x0, x1, y0, y1, to, at, dir, kind: 'auto', side, gate});
const WL_ENTRY = [WL_HOLES.ranch.x + 448, WL_HOLES.ranch.y - 22];
SCENES.out.doors.push(edge(418, 478, 8, 22, 'wild', WL_ENTRY, 1, 'n', () => outGate13('n')));
SCENES.out.doors.push(edge(0, 8, 250, 296, 'wild', [WL_HOLES.ranch.x - 14, WL_HOLES.ranch.y + 272], 2, 'w', () => outGate13('w')));
SCENES.wild = {w: WL.w, h: WL.h, timed: true, zone: true, wild: true, doors: WL_GATES.map(q => edge(q.x0, q.x1, q.y0, q.y1, q.to,
  q.to === 'hear' ? [HEAR.stair[0], HEAR.stair[1] - 10] : q.to === 'sacral' ? [320, 462] : q.at, q.dir, q.side,
  q.to === 'hear' ? () => story.ranger ? null : 'The dark door hums. You do not want to go in there alone.'
  : q.to === 'sacral' ? () => !story.ranger ? 'The road east is long. You would rather not walk it alone.' : !story.d2room1 ? 'The Ranger shakes his head. "That hum first. It\'ll only follow us."' : null
  : q.to === 'out' && q.side === 'e' ? () => null : null))};
A.wild = {w: WL.w, h: WL.h, block: [], occl: []};
SCENES.dungeon.fight = true;
SCENES.circle.doors.push(edge(264, 296, 372, 384, 'wild', [WL_HOLES.circle.x + 280, WL_HOLES.circle.y + WL_HOLES.circle.h + 16], 0, 's'));
SCENES.haven.doors[0].to = 'wild'; SCENES.haven.doors[0].at = [WL_HOLES.haven.x + 320, WL_HOLES.haven.y + WL_HOLES.haven.h + 16];
// v0.12: the haven goes on. Market street runs east out onto Lantern Lane (the outlands' own streamed ground, see LANE);
// the cafe's open doorway is a door now; the lane's store, library and inn each have a room (lane12.py).
SCENES.haven.doors.push(edge(632, 640, 314, 358, 'wild', [WL_HOLES.haven.x + WL_HOLES.haven.w + 14, WL_HOLES.haven.y + 336], 3, 'e'));
const CAFE_DOOR = {x0: 86, x1: 112, y0: 286, y1: 310, badge: [99, 246], out: [99, 312]};
SCENES.haven.doors.push({...CAFE_DOOR, to: 'cafe', at: A.cafe.entry, dir: 1, kind: 'press', badge: CAFE_DOOR.badge, label: 'to go in'});
SCENES.cafe = {w: 320, h: 180, room: true, zoom: 1.5, doors: [{...A.cafe.exit, to: 'haven', at: CAFE_DOOR.out, dir: 0, kind: 'auto', side: 's'}]};
const LANE_DOORS = {};
for (const [spr, ax, room] of LANE.bld) { const L_ = A.lane[spr], x0 = ax + L_.door[0], x1 = ax + L_.door[1];
  LANE_DOORS[room] = {x0: x0 - 3, x1: x1 + 3, y0: LANE.yb - 4, y1: LANE.yb + 10, badge: [(x0 + x1) / 2, LANE.yb - 38], out: [(x0 + x1) / 2, LANE.yb + 14]};
  SCENES.wild.doors.push({...LANE_DOORS[room], to: room, at: A[room].entry, dir: 1, kind: 'press', label: 'to go in'});
  SCENES[room] = {w: 320, h: 180, room: true, zoom: 1.5, doors: [{...A[room].exit, to: 'wild', at: LANE_DOORS[room].out, dir: 0, kind: 'auto', side: 's'}]}; }
SCENES.sacral = {w: TOWN.w, h: TOWN.h, timed: true, zone: true, town: true, doors: [
  edge(296, 344, TOWN.h - 8, TOWN.h, 'wild', [9132, 724], 0, 's'),
  {...TOWN.barDoor, to: 'bar', at: A.bar.entry, dir: 1, kind: 'press', badge: TOWN.barDoor.badge, label: 'to go in'},
  {...TOWN.curioDoor, to: 'curio', at: A.curio.entry, dir: 1, kind: 'press', badge: TOWN.curioDoor.badge, label: 'to go in'}]};
SCENES.bar = {w: 320, h: 180, room: true, zoom: 1.5, doors: [{...A.bar.exit, to: 'sacral', at: TOWN.barDoor.out, dir: 0, kind: 'auto', side: 's'}]};
SCENES.curio = {w: 320, h: 180, room: true, zoom: 1.5, doors: [{...A.curio.exit, to: 'sacral', at: TOWN.curioDoor.out, dir: 0, kind: 'auto', side: 's'}]};
SCENES.hear = {w: HEAR.w, h: HEAR.h, dodge: true, fight: true, doors: [
  edge(HEAR.stair[0] - 12, HEAR.stair[0] + 12, HEAR.stair[1] + 2, HEAR.stair[1] + 16, 'wild', [4300, 1026], 0, 's')]};
LOOK_NAMES.wild = 'The outlands'; LOOK_NAMES.sacral = 'Kindlewick, the Old Square';
LOOK_NAMES.hear = 'The humming mound';
// walk grids: the outland zones and the town are open ground framed by woods; this says where feet may go (4 px cells)
function zoneBlock(px, py) {
  if (scene === 'wild') return wlBlock(px | 0, py | 0);
  if (scene === 'ambush') return wlBlock(px | 0, py | 0) || !ambArena(px, py);
  if (scene === 'hear2') return !h2Walk(px, py);
  const Z = A[scene]; if (!Z || !Z.walk || !(SCENES[scene] && SCENES[scene].zone)) return false;
  const i = (py >> 2) * Z.gw + (px >> 2); if (Z.walk[i] !== '1') return true;
  if (Z.water) { for (const [ox, oy] of [[0, -4], [0, -8], [-4, -4], [4, -4], [0, 4]]) { const q = ((py + oy) >> 2) * Z.gw + ((px + ox) >> 2); if (Z.water[q] === '1') return true; } }
  return false;
}
// ---- the title screen, settings, controls, save / load --------------------------------------------------------------
const SAVE_KEY = 'scape.save.v013', OLD_SAVE_KEYS = ['scape.save.v011', 'scape.save.v012'];
let TITLE = true, settings = {volume: 70};
try { Object.assign(settings, JSON.parse(localStorage.getItem('scape.settings') || '{}')); } catch (e) {}
const titleEl = document.getElementById('title'), questEl = document.getElementById('quest');
function hasSave() { try { return !!localStorage.getItem(SAVE_KEY); } catch (e) { return false; } }
function saveGame(why) {
  if (TITLE || cut) return false;
  let sc = scene, x = hero.x, y = hero.y;
  if (sc === 'dungeon') { sc = 'circle'; x = MONO[0]; y = MONO[1] + 14; }                 // a fight is never saved mid-way: you come back up by the stone
  if (sc === 'hear' || sc === 'hear2') { sc = 'wild'; x = 4300; y = 1030; }
  if (sc === 'ambush') { sc = 'wild'; x = AMB.x - 60; y = AMB.y - 20; }
  const data = {v: 13, inv: invSave(), scene: sc, x: Math.round(x), y: Math.round(y), dir: hero.dir, hour, look: LOOK, story: {...story}, party: party.map(p => p.id),
    rune: rune.state === 'open' ? 'open' : 'intact', items: [...items], why, t: Date.now()};
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(data)); } catch (e) { return false; }
  lastSave = data; savedFlash = 1.6; return true;
}
let lastSave = null, savedFlash = 0;
function loadGame() {
  let d; try { d = JSON.parse(localStorage.getItem(SAVE_KEY)); } catch (e) { d = null; }
  if (!d) return false;
  if (d.v !== 13) { try { localStorage.removeItem(SAVE_KEY); } catch (e) {} return false; }
  Object.assign(story, d.story || {}); invLoad(d.inv); hour = d.hour ?? START_HOUR; LOOK = d.look || 'green';
  items.clear(); (d.items || []).forEach(i => items.add(i));
  party.length = 0; for (const id of d.party || []) addParty(id, true);
  if (d.rune === 'open') { rune.state = 'open'; rune.sink = rune.slide = rune.bgK = 1; }
  if (story.dungeon1Done) { for (const s of spiritsD1) { s.state = 'calm'; s.calmK = 1; s.orbOut = true; } }
  dogC.on = story.hasDog && !story.dogGone; dogC.dead = false; loadGame13();
  startPlay(d.scene, d.x, d.y, d.dir || 0); say('Welcome back.', 2.2); return true;
}
function newGame() {
  spirits = makeSpirits(); spiritsD1 = spirits; spiritsHear = null; quietShown = false; story.dungeon1Done = false; story.d1beat = false; story.saidHall = false; BEATS.length = 0;
  for (const k of Object.keys(story)) if (typeof story[k] === 'boolean') story[k] = false;
  hour = 7.2; LOOK = 'green'; items.clear(); invReset(); party.length = 0; dogC.on = false; dogC.dead = false;
  try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
  story.day = 1; newGame13();
  startPlay('house', 244, 118, 0);
  story.awake = true; beat('wake');
}
// never trapped where he lands: if the spot is solid, the nearest free ground in widening rings
function unstick() { if (free(hero.x, hero.y)) return true;
  for (let r = 2; r <= 48; r += 2) for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2, x = hero.x + Math.cos(a) * r, y = hero.y + Math.sin(a) * r; if (free(x, y)) { hero.x = x; hero.y = y; return true; } }
  return false; }
function startPlay(sc, x, y, dir) {
  TITLE = false; titleEl.classList.remove('on'); document.body.classList.remove('titling');
  scene = sc; hero.x = x; hero.y = y; hero.dir = dir; pending = null; fade = 1; parts.length = 0;
  if (sc === 'hear' || sc === 'dungeon') respawn();
  unstick();
  placeCompanions(true); uiSync(); fit(); snapCam(); questSync();
}
// title menu: arrow keys + Enter, or the mouse
const MENU = [...titleEl.querySelectorAll('[data-m]')]; let menuI = 0;
function menuSync() { MENU.forEach((b, i) => b.classList.toggle('sel', i === menuI)); const c = titleEl.querySelector('[data-m=cont]'); c.disabled = !hasSave(); }
function menuGo(m) {
  if (m === 'new') { if (hasSave() && !confirmNew) { confirmNew = true; titleEl.querySelector('[data-m=new]').textContent = 'New game (overwrites your save)'; return; } newGame(); }
  else if (m === 'cont') { if (hasSave()) loadGame(); }
  else if (m === 'set') titleEl.classList.add('settings');
  else if (m === 'ctl') titleEl.classList.add('controls');
}
let confirmNew = false;
MENU.forEach((b, i) => { b.addEventListener('click', () => { menuI = i; menuGo(b.dataset.m); }); b.addEventListener('mouseenter', () => { menuI = i; menuSync(); }); });
titleEl.querySelectorAll('[data-back]').forEach(b => b.addEventListener('click', () => titleEl.classList.remove('settings', 'controls')));
// v0.14: no sound effects, so no volume slider (the setting stays off)
document.getElementById('setfs').addEventListener('click', () => { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); });
addEventListener('keydown', e => {
  if (!TITLE) { if (e.code === 'Escape' && !cut) { openPause(); } return; }
  if (e.code !== 'KeyF' && e.code !== 'Tab') e.stopImmediatePropagation();
  if (titleEl.classList.contains('settings') || titleEl.classList.contains('controls')) { if (e.code === 'Escape' || e.code === 'Backspace' || e.code === 'Enter') { titleEl.classList.remove('settings', 'controls'); e.preventDefault(); } return; }
  if (e.code === 'ArrowDown' || e.code === 'KeyS') { do menuI = (menuI + 1) % MENU.length; while (MENU[menuI].disabled); menuSync(); e.preventDefault(); }
  if (e.code === 'ArrowUp' || e.code === 'KeyW') { do menuI = (menuI + MENU.length - 1) % MENU.length; while (MENU[menuI].disabled); menuSync(); e.preventDefault(); }
  if ((e.code === 'Enter' || e.code === 'Space') && !e.repeat) { menuGo(MENU[menuI].dataset.m); e.preventDefault(); }
}, true);
function openPause() { saveGame('menu'); TITLE = true; confirmNew = false; titleEl.querySelector('[data-m=new]').textContent = 'New game'; titleEl.classList.add('on', 'paused'); document.body.classList.add('titling'); menuI = 1; menuSync(); }
// the title backdrop: the ranch at dusk, the wordmark in pixel type (drawn, never a font)
const WM = {S: ['.####', '#....', '#....', '.###.', '....#', '....#', '####.'], C: ['.####', '#....', '#....', '#....', '#....', '#....', '.####'],
  A: ['.###.', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'], P: ['####.', '#...#', '#...#', '####.', '#....', '#....', '#....'],
  E: ['#####', '#....', '#....', '####.', '#....', '#....', '#####']};
function drawWordmark(cx, y, s) {
  const word = 'SCAPE', w = word.length * 6 * s - s, x0 = Math.round(cx - w / 2), o = Math.max(1, Math.round(s / 3));
  const each = fn => [...word].forEach((ch, k) => WM[ch].forEach((r, j) => [...r].forEach((c, i) => { if (c === '#') fn(x0 + k * 6 * s + i * s, y + j * s, j, i); })));
  g.fillStyle = 'rgba(20,10,24,.55)'; each((X, Y) => g.fillRect(X + o * 2, Y + o * 2, s, s));            // a soft drop
  g.fillStyle = '#1a0f14'; each((X, Y) => g.fillRect(X - o, Y - o, s + o * 2, s + o * 2));              // the outline
  each((X, Y, j) => { g.fillStyle = j >= 5 ? '#f0c27a' : '#f4ecdc'; g.fillRect(X, Y, s, s); });           // the face, warm at the foot
  g.fillStyle = '#ffffff'; each((X, Y, j) => { if (j === 0) g.fillRect(X, Y, s, o); });
  g.fillStyle = '#c8803a'; each((X, Y, j) => { if (j === 6) g.fillRect(X, Y + s - o, s, o); });
}
function drawTitle() {
  const L = img.out.green; if (!L.bg.dusk || !L.bg.night) return;
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  const cx = Math.max(0, Math.min(480 - W, 140 - W / 2 + 100)), cy = Math.max(0, Math.min(300 - H, 30));
  g.drawImage(L.bg.dusk, cx, cy, W, H, 0, 0, W, H); g.globalAlpha = .5; g.drawImage(L.bg.night, cx, cy, W, H, 0, 0, W, H); g.globalAlpha = 1;
  g.setTransform(1, 0, 0, 1, -cx, -cy);
  const fl = .82 + .18 * Math.sin(anim * 9.1) * Math.sin(anim * 5.3 + 1);
  glow(224, 98, 16, 'rgba(255,190,90,A)', .32 * fl); glow(208, 107, 22, 'rgba(255,170,70,A)', .18 * fl);
  bulbs.forEach(([x, y], i) => { const k = .7 * (.55 + .45 * Math.sin(anim * 2.2 + i * 1.7)); g.fillStyle = `rgba(255,224,130,${k.toFixed(2)})`; g.fillRect(x, y + 1, 1, 1); glow(x + .5, y + 1.5, 4, 'rgba(255,200,100,A)', k * .35); });
  flame(FIRE[0], FIRE[1] - 2, .7); glow(FIRE[0], FIRE[1] - 5, 34, 'rgba(255,150,60,A)', .3 * fl);
  flies.forEach(f => { f.x += Math.sin(anim * .9 + f.v) * .15; f.y += Math.cos(anim * .7 + f.p) * .1;
    const k = Math.max(0, Math.sin(anim * 2 + f.p * 3)) * .7; if (k > .05) { g.fillStyle = `rgba(214,255,140,${k.toFixed(2)})`; g.fillRect(Math.floor(f.x), Math.floor(f.y), 1, 1); glow(f.x + .5, f.y + .5, 4, 'rgba(190,255,120,A)', k * .3); } });
  g.setTransform(1, 0, 0, 1, 0, 0);
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, 'rgba(40,16,48,.55)'); gr.addColorStop(.45, 'rgba(60,24,56,.12)'); gr.addColorStop(1, 'rgba(10,6,20,.6)'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  const s = Math.max(2, Math.round(W / 84));
  drawWordmark(W / 2, Math.round(H * .14), s);
}
// ---- items --------------------------------------------------------------------------------------------------------------
const items = new Set();
// ---- the quest line (top left, under the clock; G hides it) ----------------------------------------------------------------
let questHidden = false;
function questText0() {
  const S = story;
  if (!S.talkedGran) return 'Find Grandma out in the yard.';
  if (!S.hasDog && !S.dogGone) return 'Take the dog with you. He is by his kennel.';
  if (!S.chunk1) {
    if (!S.haven1 && !S.dungeon1Done) return 'Take Grandma\'s eggs to the haven. The dog knows the way.';
    if (S.haven1 && !S.dungeon1Done) return 'Head home. Grandma will want to know the eggs got there.';
    if (!S.haven1 && S.dungeon1Done) return 'The stones are quiet. Grandma\'s eggs still need taking to the haven.';
  }
  if (!S.dogGone) return 'Head home to the ranch.';
  if (!S.sawEmpty) return 'Find Grandma.';
  if (!S.called) return 'Rest a while. The house is very quiet.';
  if (!S.ranger) return 'Go through the old gate, up the trail from the east woods.';
  if (!S.d2room1) return 'Follow the hum to the mound by the rain pond.';
  if (!S.sacral) return 'Take the road east from the rain pond.';
  return 'Explore the lantern town. (This is as far as the demo goes.)';
}
function questSync() { document.body.classList.toggle('fight', scene === 'dungeon' || scene === 'hear'); const t = questText(); if (questEl.dataset.t !== t) { questEl.dataset.t = t; questEl.querySelector('span').textContent = t; questEl.classList.remove('new'); void questEl.offsetWidth; questEl.classList.add('new'); } }
addEventListener('keydown', e => { if (e.code === 'KeyG' && !e.repeat && !TITLE) { questHidden = !questHidden; document.body.classList.toggle('noquest', questHidden); } });
// ---- story beats: one function per beat, every one autosaves ------------------------------------------------------------
const BEATS = [];
function beat(id) {
  BEATS.push(id);
  if (id === 'wake') { say('Morning. Grandma is out in the yard.', 4); }
  if (id === 'granTalk') { story.talkedGran = true; }
  if (id === 'eggs') { story.eggs = true; items.add('eggs'); }
  beat13(id);
  if (id === 'dog') { story.hasDog = true; dogC.on = true; placeCompanions(true); say('The dog is up and wagging. He is coming with you.', 3.4); }
  if (id === 'haven1') { story.haven1 = true; items.delete('eggs'); }
  if (id === 'd1') { say('The clearing is quiet.', 5); }
  if (id === 'chunk1') { story.chunk1 = true; }
  if (id === 'dogGone') { story.dogGone = true; story.granGone = true; dogC.on = false; story.dogFire = false; }
  if (id === 'empty') { story.sawEmpty = true; }
  if (id === 'called') { story.called = true; }
  if (id === 'ranger') { story.ranger = true; addParty('ranger'); }
  if (id === 'd2room1') { story.d2room1 = true; }
  if (id === 'sacral') { story.sacral = true; }
  questSync(); saveGame(id);
}
// ---- the talk box, extended: who is speaking (role tag) and where they stand --------------------------------------------
Object.assign(ROLES, {dog: 'Dog', boy: '', local: 'Mushroom local', ranger: 'Ranger', sign: 'Signpost', mailbox: 'Mailbox', cabin: 'Old cabin',
  gatep: 'Old gate', note: '', voice: '...', barkeep: 'Barkeep', musician: 'Musician', regular: 'Regular', keeper: 'Curio keeper', grower: 'Apple grower',
  lamplighter: 'Lamplighter', cards: 'Card player', dancer: 'Dancer', busker: 'Busker', owl: 'Night owl', bell: '', hall: 'Hall door', grocer: 'Grocer'});
const SPK = {};                                                                           // who -> () => [x, feetY, headY]
// v0.11.2: where a speaker stands (feet), for spacing the boy beside them when a talk opens
function spkFeet(who) {
  if (!who || who === 'boy' || who === 'voice' || who === 'note') return null;
  if (who === 'gran') return story.granGone ? null : [gran.x, gran.y];
  if (scene === 'haven' && typeof NPCS !== 'undefined') { const n = NPCS.find(q => q.id === who); if (n) return [n.x, n.y]; }
  const f = FOLK.find(q => q.id === who && q.scene === scene); if (f) return [f.x, f.y];
  if (who === 'ranger') { const p = party.find(q => q.id === 'ranger'); return p ? null : scene === 'wild' ? [rangerNpc.x, rangerNpc.y] : null; }
  return null;
}
let talkMove = null;
function talkSpace(who) {
  const sp = spkFeet(who); if (!sp) return;
  if (!boxHit(hero.x, hero.y, 16, 28, sp[0], sp[1], 18, 31)) { hero.dir = dir8(sp[0] - hero.x, sp[1] - hero.y); return; }
  const sd = hero.x >= sp[0] ? 1 : -1;
  for (const [x, y] of [[sp[0] + sd * 19, hero.y], [sp[0] - sd * 19, hero.y], [sp[0] + sd * 19, sp[1]], [sp[0] - sd * 19, sp[1]], [hero.x, sp[1] + 30], [sp[0] + sd * 19, sp[1] + 10], [sp[0] - sd * 19, sp[1] + 10]])
    if (free(x, y) && !boxHit(x, y, 16, 28, sp[0], sp[1], 18, 31)) { talkMove = {x, y, sp}; return; }
}
function talkMoveStep(dt) {
  if (!talkMove) return; const dx = talkMove.x - hero.x, dy = talkMove.y - hero.y, d = Math.hypot(dx, dy);
  if (d < .8) { hero.x = talkMove.x; hero.y = talkMove.y; hero.dir = dir8(talkMove.sp[0] - hero.x, talkMove.sp[1] - hero.y); talkMove = null; return; }
  const st = Math.min(d, 70 * dt); hero.x += dx / d * st; hero.y += dy / d * st; hero.dir = dir8(dx, dy);
}
let sayQ = null;                                                                          // a narration line held back while a talk box is up
// ---- conversations: lines in order, Enter moves on (finishes the line first), the boy stands still while they talk --------
var convo = null;
function say2(lines, done) { convo = {lines, i: -1, done}; convoNext(); }
function convoNext() {
  if (!convo) return; convo.i++;
  if (convo.i >= convo.lines.length) { const d = convo.done; convo = null; talkClose(); if (d) d(); return; }
  const [who, text] = convo.lines[convo.i]; talkOpen(text, who); talkEl.classList.toggle('voice', who === 'voice');
}
function convoStep(rdt) {
  if (!convo) return false;
  talk.t += rdt; const k = Math.min(talk.text.length, Math.floor(talk.t * 42)); if (talkLine.textContent.length !== k) talkLine.textContent = talk.text.slice(0, k);
  if ((keys.a && !aWas) || aTap) { aWas = true; aTap = false; if (k < talk.text.length) talk.t = 99; else convoNext(); }
  return true;
}
// ---- things to press Enter on, per scene ----------------------------------------------------------------------------------
// {x, y (feet line), r, label, badge [x, y], when(), act()}
const INTERACT = {out: [], house: [], wild: [], circle: [], haven: [], sacral: [], bar: [], curio: [], hear: [], lane: [], cafe: [], store: [], library: [], inn: []};
const lineTo = (who, text) => () => say2([[who, text]]);
function interactNear() {
  const L = INTERACT[scene]; if (!L) return null; let best = null, bd = 1e9;
  for (const q of L) { if (q.when && !q.when()) continue; const qx = typeof q.x === 'function' ? q.x() : q.x, qy = typeof q.y === 'function' ? q.y() : q.y;
    const d = Math.hypot(hero.x - qx, (hero.y - qy) * 1.25); if (d < q.r && d < bd) { bd = d; best = q; } }
  return best;
}
function interactPrompt() {
  if (talk.on || convo || cut) return null; const q = interactNear(); if (!q) return null;
  const b = typeof q.badge === 'function' ? q.badge() : q.badge; return {badge: b, label: typeof q.label === 'function' ? q.label() : q.label, always: true};
}
// the ranch: the dog, the bed, the grave
INTERACT.out.push({x: () => dogS.x, y: () => dogS.y, r: 22, label: 'to call the dog', badge: () => [dogS.x, dogS.y - 22],
  when: () => !story.hasDog && !story.dogGone && !story.dogFire, act() { if (!story.talkedGran) say2([['dog', 'The dog thumps his tail. He looks at you, then at Grandma.']]); else beat('dog'); }});
const GRAVE = [dogS.x + 8, dogS.y + 12];
INTERACT.out.push({x: GRAVE[0], y: GRAVE[1], r: 20, label: 'to stop a while', badge: [GRAVE[0], GRAVE[1] - 22], when: () => story.dogGone,
  act() { say2([['boy', 'A little mound under the tree, by his kennel. His collar is on the stick.'], ['boy', 'Good boy.']]); }});
INTERACT.house.push({x: 262, y: 118, r: 26, label: 'to rest', badge: [276, 70], when: () => story.sawEmpty && !story.called, act: () => dreamBeat()});
INTERACT.house.push({x: 262, y: 118, r: 26, label: 'to sleep', badge: [276, 70], when: () => sleepOK13(), act: () => sleep13()});
INTERACT.house.push({x: 262, y: 118, r: 26, label: 'to look', badge: [276, 70], when: () => (!story.sawEmpty || story.called) && !sleepOK13(),
  act() { say2([['boy', story.called ? 'The bed is still unmade. You leave it that way.' : 'Your bed. The quilt Grandma made, a bit too short now.']]); }});
// the crossroads
const FK = {sign: [2336, 2966], mailbox: [1356, 2222], cabin: [1300, 2190], gate: OLDGATE, local: [1372, 2246]};
INTERACT.wild.push({x: FK.sign[0] + 1, y: FK.sign[1] + 2, r: 20, label: 'to read', badge: [FK.sign[0] + 1, FK.sign[1] - 40],
  act: lineTo('sign', 'Up: the haven. Left: the lookout. Right: the old road east. Down: home, by the creek bridge.')});
INTERACT.wild.push({x: FK.mailbox[0], y: FK.mailbox[1] + 2, r: 16, label: 'to look', badge: [FK.mailbox[0], FK.mailbox[1] - 28],
  act: lineTo('mailbox', 'A letter, years old, sun-bleached past reading. The flag is still up.')});
INTERACT.wild.push({x: FK.cabin[0], y: FK.cabin[1] + 6, r: 18, label: 'to peek in', badge: [FK.cabin[0], FK.cabin[1] - 34],
  act() { story.peeked = true; say2([['cabin', 'Dust. A stopped clock. A coat still on its peg.'], ['cabin', 'Two cups on the table, one still full. Someone left in a hurry.']]); }});
INTERACT.wild.push({x: FK.gate[0], y: FK.gate[1] + 10, r: 22, label: () => story.called ? 'to go through' : 'to look', badge: [FK.gate[0], FK.gate[1] - 30], when: () => !story.called,
  act: lineTo('gatep', 'An old gate, wired shut, a sign hung on it with no words left. The wire is newer than the gate.')});
// the violet path: the hidden thing behind the nook's rock
const WD = {nook: [3306, 2834], box: [4140, 1580]};
INTERACT.wild.push({x: WD.nook[0] - 6, y: WD.nook[1] - 2, r: 14, label: 'to look', badge: [WD.nook[0] - 6, WD.nook[1] - 22], when: () => !story.bell,
  act() { story.bell = true; items.add('bell'); say2([['bell', 'Tucked behind the rock: a little brass bell on a frayed ribbon.'], ['bell', 'It rings once, softly, though you never shook it.']], () => saveGame('bell')); }});
INTERACT.wild.push({x: WD.box[0], y: WD.box[1] + 2, r: 16, label: 'to look', badge: [WD.box[0], WD.box[1] - 24],
  act: lineTo('mailbox', 'A bread box on a post. Inside: a heel of very old bread and a note, "back by spring".')});
// the pond: the ruin's spirals, the signpost
INTERACT.wild.push({x: 4471, y: 1076, r: 18, label: 'to read', badge: [4471, 1034], act: lineTo('sign', 'Back: the old gate. On: a town. Someone has painted little lanterns all round the word.')});
INTERACT.wild.push({x: 4318, y: 1012, r: 14, label: 'to listen', badge: [4326, 978], when: () => !story.ranger,
  act: lineTo('boy', 'The spirals by the door hum, very low, like a held note.')});
// the first haven: the grocer takes the eggs; the hall door after
const _talkTo0 = talkTo;
// the stone circle: nothing new to press; the monolith works as before
// ---- the grandmother: the first talk sends him off --------------------------------------------------------------------------
const GRAN_SEND = [['gran', 'There you are, love. Sleep all right?'], ['gran', 'Run these eggs up to the haven for me. The grocer\'s expecting them.'],
  ['gran', 'North at the crossroads, then up the hill. Mind the basket.'], ['gran', 'Say hello to the grocer for me.'],
  ['gran', 'Take the dog with you. He knows the way better than you do.']];
const GRAN_AFTER = ['Go on, the eggs won\'t walk there themselves.', 'Dog\'s by his kennel. Give him a whistle.', 'Back before dark, love.'];
// ---- townsfolk of the lantern town and the outlands' odd locals (generic actors) ---------------------------------------------
// sheet rows (A.folk): 0 barkeep, 1 musician, 2 regular, 3 keeper, 4 grower, 5 lamplighter, 6 cards, 7 dancer, 8 busker, 9 owl
const FOLK = [];
function folk(id, scene_, x, y, row, lines, opt = {}) { const f = {id, scene: scene_, x, y, hx: x, row, lines, line: 0, t: Math.random() * 3, f: 0, hop: 0, bang: 0, r: opt.r || 24, face: opt.face || 1, kind: opt.kind || 'folk', fr: opt.fr || 1.1};
  FOLK.push(f); SPK[id] = () => [f.x, f.y, f.y - (f.kind === 'local' ? 26 : 31)]; return f; }
const TF = TOWN.folk;                                                                        // spots baked with the town
folk('lamplighter', 'sacral', ...TF.lamplighter, 5, ['Every lamp, every night. Somebody has to.', 'The square looks best about now, I reckon.', 'Mind the wick. It bites.']);
folk('cards', 'sacral', ...TF.cards, 6, ['Sit down, sit down. Just a friendly hand.', 'Ha! Read me like a menu, did you?', 'Come back with pockets. Any pockets.']);
folk('dancer', 'sacral', ...TF.dancer, 7, ['The band starts late. The feet start early.', 'Can\'t stand still when the lanterns are up.', 'Shoes off. That\'s the rule.'], {fr: .35});
folk('busker', 'sacral', ...TF.busker, 8, ['One song for free. The second costs a smile.', 'My uncle taught me this one. He had two strings missing.', 'Hums along, doesn\'t he. The whole town does.'], {fr: .5});
folk('owl', 'sacral', ...TF.owl, 9, ['I sleep in the day. Best decision I ever made.', 'The stairs down there? Closed. For now, they say.', 'Lovely night. They\'re all lovely nights here.']);
folk('grower', 'sacral', ...TF.grower, 4, ['Apples are early this year. Have one. Go on.', 'The bees work the orchard, I work the bees.', 'Out past the square, that\'s the quiet end. I like it.']);
folk('barkeep', 'bar', 200, 80, 0, ['What\'ll it be? Lemonade for you, I think.', 'Musician plays till the last chair\'s empty.', 'Glasses go upside down at closing. Nobody remembers why.']);
folk('musician', 'bar', 66, 102, 1, ['(He doesn\'t stop playing. He winks.)', 'This one\'s called "Lantern Light". I wrote it this morning.', 'You\'ve got a listener\'s face, kid.'], {fr: .3});
folk('regular', 'bar', 226, 120, 2, ['Best stool in the house, this. I\'ve warmed it for years.', 'They come for the drink. They stay for the tune.', 'Ever been dancing? You should. Badly, even.']);
folk('keeper', 'curio', 160, 84, 3, ['Look all you like. Touch with your eyes.', 'That clock runs backwards on Tuesdays. Don\'t ask.', 'Everything here was somebody\'s favourite once.'], {r: 38});
folk('local', 'wild', ...FK.local, -1, ['Oh! Don\'t mind me. I\'m just growing.', 'Rain\'s coming from the east. My cap can always tell.', 'The cabin? Nobody\'s been home in a long while.'], {kind: 'local', r: 22});
function folkHere() { const sc = typeof SEAM_SKIP !== 'undefined' && SEAM_SKIP && !SEAM_HOLE ? 'wild' : scene; return FOLK.filter(f => f.scene === sc && (!f.when || f.when())); }   // v0.14: the road's folk stay put while you stand in the haven
function folkBlock(px, py) { for (const f of FOLK) { if (f.scene !== scene || (f.when && !f.when())) continue; const inb = (x, y) => x > f.x - 5 && x < f.x + 5 && y > f.y - 4 && y < f.y + 2; if (inb(hero.x, hero.y)) continue; if (inb(px, py)) return true; } return false; }
for (const f of FOLK) INTERACT[f.scene].push({x: () => f.x, y: () => f.y, r: f.r, label: 'to talk', badge: () => [f.x, f.y - (f.kind === 'local' ? 30 : 34)],
  act() { f.hop = .2; say2([[f.id, f.lines[f.line++ % f.lines.length]]]); }});
// ---- the RANGER (party member; v0.11.1: the approved sheet, take A 'Scavenger': 8 dirs x idle 0-1, walk 2-5, shoot 6) ----
const PARTY_SPRITES = {ranger: {sheet: A.ranger, w: 28, h: 34, ox: 14, oy: 33, rows: 8, cols: 7, shoot: 6}};
const PARTY_IMG = {ranger: {}};
const RANGER_SPOT = [4200, 1080];                                                             // sitting on the log by the pond
const rangerNpc = {x: RANGER_SPOT[0] + 4, y: RANGER_SPOT[1] - 2, dir: 2};
SPK.ranger = () => { const p = party.find(q => q.id === 'ranger'); return p ? [p.x, p.y, p.y - 33] : [rangerNpc.x, rangerNpc.y, rangerNpc.y - 33]; };
INTERACT.wild.push({x: () => rangerNpc.x, y: () => rangerNpc.y + 4, r: 26, label: 'to talk', badge: () => [rangerNpc.x, rangerNpc.y - 36], when: () => !story.ranger && story.called,
  act() { say2([['ranger', 'Easy. I heard you coming a mile off.'], ['ranger', 'You\'re the kid from the ranch. Out here on your own?'],
    ['ranger', '...Yeah. Me too, for a while now. Since the outpost.'], ['ranger', 'That ruin by the water\'s been humming for days. Can\'t stand the sound of it.'],
    ['ranger', 'I\'ll walk with you. Not for you. It\'s just... worse alone.']], () => { beat('ranger'); say('The Ranger joins you.', 3); tip('pass', 'In a fight, press <b>E</b> mid-combo: the Ranger finishes it', 5); }); }});
// ---- the party (v0.11.2 follower rule): about one tile behind him and to one side, never over him or the townsfolk;
// he waits at a doorway and comes through after the boy; walking a line he follows the boy's own heading.
const party = [], trail = [];
const FOLLOW = {back: 16, side: 13, clearX: 17, clearY: 27};
function addParty(id, quiet) { if (party.some(p => p.id === id)) return; const p = {id, x: hero.x, y: hero.y + 2, dir: hero.dir, walk: 0, moving: false, cd: 1.2, shot: 0, aim: null, side: 1, wait: 0, fadeIn: 1}; party.push(p);
  if (!quiet) { trail.length = 0; } const sp = followerSpot(p, 0); if (sp) { p.x = sp[0]; p.y = sp[1]; } }
// sprite boxes (feet at y): the boy ~12 x 28, a party member ~14 x 31, a townsfolk ~16 x 31
const boxHit = (ax, ay, aw, ah, bx, by, bw, bh) => Math.abs(ax - bx) < (aw + bw) / 2 && ay - ah < by && by - bh < ay;
function memberClear(x, y, who) {                                                       // no overlap with the boy, the folk, the other members
  if (boxHit(x, y, 14, 31, hero.x, hero.y, 16, 28)) return false;
  for (const f of FOLK) if (f.scene === scene && boxHit(x, y, 14, 31, f.x, f.y, 18, 31)) return false;
  for (const q of party) if (q !== who && !q.wait && boxHit(x, y, 14, 31, q.x, q.y, 14, 31)) return false;
  if (scene === 'wild' && !story.ranger && boxHit(x, y, 14, 31, rangerNpc.x, rangerNpc.y, 14, 31)) return false;
  return true;
}
let heading = [0, 1];
function followerSpot(p, i) {
  const [ux, uy] = heading, back = FOLLOW.back * (i + 1);
  const bx = hero.x - ux * back, by = hero.y - uy * back * .85;
  // the side: the one that keeps him a little up the screen (behind the boy), else the one he is already on
  const pref = Math.abs(ux) > .3 ? (ux > 0 ? -1 : 1) : p.side || 1;
  const cands = [];
  for (const sd of [pref, -pref]) {
    let x = bx + -uy * FOLLOW.side * sd, y = by + ux * FOLLOW.side * sd * .7;
    if (Math.abs(x - hero.x) < FOLLOW.clearX && Math.abs(y - hero.y) < FOLLOW.clearY) x = hero.x + (Math.sign(x - hero.x) || sd) * FOLLOW.clearX;
    cands.push([x, y, sd]); }
  cands.push([hero.x - ux * 30, hero.y - uy * 30, p.side]);                                    // a narrow way: straight behind, further back
  cands.push([hero.x + FOLLOW.clearX, hero.y - 4, 1], [hero.x - FOLLOW.clearX, hero.y - 4, -1], [hero.x, hero.y - FOLLOW.clearY - 2, p.side], [hero.x, hero.y + FOLLOW.clearY + 2, p.side]);
  for (const [x, y, sd] of cands) if (free(x, y) && memberClear(x, y, p)) { p.side = sd; return [x, y]; }
  for (const r of [18, 24, 32, 42]) for (let k = 0; k < 16; k++) { const an = k / 16 * Math.PI * 2, x = hero.x + Math.cos(an) * r, y = hero.y + Math.sin(an) * r * .8;   // crowded: the nearest clear spot round him
    if (free(x, y) && memberClear(x, y, p)) return [x, y]; }
  return null;
}
function partyStep(dt) {
  if (hero.moving) { const [dx, dy] = DIRV[hero.dir], d = Math.hypot(dx, dy) || 1; heading = [dx / d, dy / d]; }
  party.forEach((p, i) => {
    if (p.wait > 0) {                                                                       // at the doorway: he comes through once the boy is clear of it
      p.wait += dt; const gone = Math.hypot(hero.x - p.x, hero.y - p.y);
      if ((gone > 24 && memberClear(p.x, p.y, p)) || p.wait > 1.4) { p.wait = 0; p.fadeIn = 0; if (!memberClear(p.x, p.y, p)) { const sp = followerSpot(p, i); if (sp) { p.x = sp[0]; p.y = sp[1]; } } }
      else { p.moving = false; return; } }
    p.fadeIn = Math.min(1, p.fadeIn + dt * 5);
    if (p.flinch > 0) { p.flinch -= dt; p.moving = false; return; }                            // v0.13: a sound stops him dead for a moment
    if (SCENES[scene].fight) return fightStep(p, dt);
    if (pending) { p.moving = false; return; }                                              // he waits while the boy goes through a door
    let sp = followerSpot(p, i);
    if (!sp) { p.moving = false; keepClear(p, i); return; }
    // his spot flipped to the boy's other side: round behind him (straight up the screen first, then across), never through him
    if ((sp[0] - hero.x) * (p.x - hero.x) < 0 || (Math.abs(p.x - hero.x) < FOLLOW.clearX && Math.abs(sp[0] - p.x) > 2 && Math.abs(p.y - hero.y) >= FOLLOW.clearY)) {
      if (Math.abs(p.y - hero.y) < FOLLOW.clearY + 1) { const wy = free(p.x, hero.y - FOLLOW.clearY - 3) ? hero.y - FOLLOW.clearY - 3 : hero.y + FOLLOW.clearY + 3; sp = [p.x, wy]; }
      else sp = [sp[0], p.y];                                                                 // already clear above / below him: across at this height first
      p.round = .3; }
    else if (p.round > 0) p.round -= dt;
    const dx = sp[0] - p.x, dy = sp[1] - p.y, d = Math.hypot(dx, dy);
    if (d > 90) { p.x = sp[0]; p.y = sp[1]; p.moving = false; return; }                     // fell far behind (a cliff, a corner): catches up off the beat
    if (d > 1) { const v = (keys.run && hero.moving ? 76 : 50) * (p.round > 0 ? 2.2 : d > 8 ? 1.5 : 1), st = Math.min(d, v * dt);
      let nx = p.x + dx / d * st, ny = p.y + dy / d * st;
      if (!free(nx, ny)) { if (free(nx, p.y)) ny = p.y; else if (free(p.x, ny)) nx = p.x; else { nx = p.x + dx / d * st; ny = p.y + dy / d * st; } }
      p.x = nx; p.y = ny; p.dir = dir8(dx, dy); p.moving = d > 2; p.walk += dt * (keys.run ? 12 : 8); }
    else { p.moving = false; p.dir = hero.moving ? hero.dir : dir8(hero.x - p.x, hero.y - p.y); }
    keepClear(p, i);
  });
}
// the hard rule, every frame: if the boy walks into him, he steps aside (never one stacked sprite)
function keepClear(p, i) {
  if (memberClear(p.x, p.y, p) || p.wait > 0) return;
  const sd = p.x >= hero.x ? 1 : -1;
  for (const [x, y] of [[hero.x + sd * FOLLOW.clearX, p.y], [hero.x - sd * FOLLOW.clearX, p.y], [p.x, hero.y - FOLLOW.clearY], [p.x, hero.y + FOLLOW.clearY]])
    if ((SCENES[scene].fight ? fightFree(x, y) : free(x, y)) && memberClear(x, y, p)) { p.x = x; p.y = y; return; }
  const s2 = followerSpot(p, i); if (s2) { p.x = s2[0]; p.y = s2[1]; }
}
function placeCompanions(snap) {
  trail.length = 0; trail.push([hero.x, hero.y, hero.dir]);
  const [dx, dy] = DIRV[hero.dir], dd = Math.hypot(dx, dy) || 1; heading = [dx / dd, dy / dd];
  // a new scene: they come through the doorway after him (they wait on the spot he arrived on until he has walked clear)
  party.forEach((p, i) => { p.x = hero.x; p.y = hero.y; p.dir = hero.dir; p.moving = false; p.wait = .001; p.fadeIn = 0; });
  if (dogC.on) { dogC.wait = .001; dogC.x = hero.x; dogC.y = hero.y; dogC.st = 'heel'; dogC.t = 0; if (SCENES[scene].fight) dogC.cd = Math.min(dogC.cd, 1.6); }
}
// the Ranger in a fight: hangs back, picks the boy's target (else the nearest awake spirit), looses an arrow every so often
const arrows = [];
let lastTarget = null, lastTargetT = 0;
function fightStep(p, dt) {
  const live = spirits.filter(s => s.state !== 'calm');
  const tgt = lastTarget && lastTarget.state !== 'calm' && lastTargetT > 0 ? lastTarget : live.sort((a, b) => Math.hypot(a.x - hero.x, a.y - hero.y) - Math.hypot(b.x - hero.x, b.y - hero.y))[0];
  // keep ~38 px behind the boy, away from the target
  let hx = hero.x, hy = hero.y + 20; if (tgt) { const ax = hero.x - tgt.x, ay = hero.y - tgt.y, ad = Math.hypot(ax, ay) || 1; hx = hero.x + ax / ad * 34; hy = hero.y + ay / ad * 26; }
  const dx = hx - p.x, dy = hy - p.y, d = Math.hypot(dx, dy);
  if (d > 4) { const sp = Math.min(d, 52 * dt), nx = p.x + dx / d * sp, ny = p.y + dy / d * sp; if (fightFree(nx, ny)) { p.x = nx; p.y = ny; } p.moving = true; p.walk += dt * 8; } else p.moving = false;
  keepClear(p, 0);
  if (tgt) p.dir = dir8(tgt.x - p.x, tgt.y - p.y);
  p.cd -= dt; p.shot = Math.max(0, p.shot - dt);
  if (tgt && p.cd <= 0 && !hero.down && Math.hypot(tgt.x - p.x, tgt.y - p.y) < 170) { p.cd = 1.5 + Math.random() * .5; p.shot = .25; fireArrow(p, tgt, false); }
}
function fightFree(x, y) { return scene === 'hear' ? hearWalk(x, y) : scene === 'hear2' ? h2Walk(x, y) : inClearing(x, y) || Math.hypot(x - hero.x, y - hero.y) < 30; }
function fireArrow(p, s, power) {
  const sx = p.x, sy = p.y - 16, tx = s.x, ty = s.y - s.z - 6, d = Math.hypot(tx - sx, ty - sy) || 1, sp = power ? 260 : 190;
  stats.arrows = (stats.arrows || 0) + 1; arrows.push({x: sx, y: sy, vx: (tx - sx) / d * sp, vy: (ty - sy) / d * sp, life: d / sp + .05, s, power});
}
function arrowsStep(dt) {
  for (let i = arrows.length - 1; i >= 0; i--) { const o = arrows[i]; o.life -= dt; o.x += o.vx * dt; o.y += o.vy * dt;
    if (o.life > 0) continue; arrows.splice(i, 1); const s = o.s; if (!s || s.state === 'calm') continue;
    const [E, C] = calmCfg(s), cy_ = s.y - s.z - 6, open = C && (s.openK > .4 || s.state === 'dazed' || slipOpen());
    if (o.power) {                                                                           // the passed swing: the kick's worth, whatever its guard
      s.steps = Math.max(0, s.steps - E.calm.kick); s.soft = .7; s.lastDrop = E.calm.kick; chime(s.x, cy_, s.K.glow, 9); shakeT = Math.max(shakeT, .14); hitstop = Math.max(hitstop, .07);
      fx.push({k: 'ring', x: s.x, y: cy_, r0: 3, r1: 22, t: 0, max: .35, col: '220,255,200', w: 1}); s.vx += o.vx * .3; s.vy += o.vy * .3; stats.calmHits++; gainSlip();
      if (s.state !== 'dazed') { s.state = 'hurt'; s.t = .45; s.backAfter = .7; } }
    else if (open) { s.steps = Math.max(0, s.steps - 1); s.soft = .5; s.lastDrop = 1; chime(s.x, cy_, s.K.glow, 4); stats.calmHits++; }
    else { sparks(s, s.x, cy_, 4); }
    if (s.steps <= 0) { s.state = 'calm'; s.calmT = .7; stats.calmed++; if (atkTok === s) atkTok = null; hint('calm_' + s.kind, `${s.K.name} is calm.`, 2.4);
      for (let k = 0; k < 20; k++) { const a = k / 20 * Math.PI * 2; puff(s.x, cy_, Math.cos(a) * 70, Math.sin(a) * 40, k % 2 ? 'rgba(255,236,200,A)' : 'rgba(255,190,210,A)', 0, 0, .9, 1); } } }
}
// PASS THE SWING: after jab, jab lands, E hands the finisher to the Ranger (a charged arrow worth the kick)
function passSwing() {
  if (!SCENES[scene].fight || !party.length || hero.down) return false;
  const p = party[0], s = lastTarget; if (!s || s.state === 'calm' || lastTargetT <= 0 || hero.combo !== 2) return false;
  hero.combo = 0; hero.comboT = 0; fireArrow(p, s, true); p.shot = .35; p.dir = dir8(s.x - p.x, s.y - p.y); stats.passes = (stats.passes || 0) + 1;
  fx.push({k: 'ring', x: p.x, y: p.y - 16, r0: 2, r1: 10, t: 0, max: .25, col: '220,255,200', w: 1}); return true;
}
addEventListener('keydown', e => { if (e.code === 'KeyE' && !e.repeat && !TITLE) passSwing(); });
// ---- the DOG: a companion (never in the line). Beside him, ahead of him, off sniffing; helps in a fight on its own -------
const dogC = {on: false, x: 0, y: 0, st: 'heel', t: 0, face: -1, f: 0, ft: 0, tx: 0, ty: 0, bark: 0, dead: false, tgt: null, cd: 2.5, ahead: 0, side: 1};
const DOGIMG = {};
function dogStep(dt) {
  if (!dogC.on && !dogC.dead) return;
  dogC.t += dt; dogC.bark = Math.max(0, dogC.bark - dt);
  if (dogC.dead || dogC.st === 'cut') return;
  if (dogC.wait > 0) { dogC.wait += dt; if (Math.hypot(hero.x - dogC.x, hero.y - dogC.y) > 22 || dogC.wait > .6) { dogC.wait = 0; if (dogLegs(dogC.x, dogC.y)) { const sp = dogSpot(); dogC.x = sp[0]; dogC.y = sp[1]; } } else return; }
  if (pending) { dogC.moving = false; return; }
  const fight = SCENES[scene].fight, hd = Math.hypot(hero.x - dogC.x, hero.y - dogC.y);
  if (dogOwn13(dt, hd)) return;
  if (hd > (dogLeading() ? 320 : 140)) { const sp = dogSpot(); dogC.x = sp[0]; dogC.y = sp[1]; return; }                                       // fell far behind (a door, a cliff): he catches up off-screen
  const [hdx, hdy] = DIRV[hero.dir];
  if (fight) {
    dogC.cd -= dt;
    const live = spirits.filter(s => s.state !== 'calm');
    if (dogC.st !== 'harry' && dogC.cd <= 0 && live.length) {                              // pick one the boy is NOT fighting, if there is one
      const others = live.filter(s => s !== lastTarget); const pool = others.length ? others : live;
      dogC.tgt = pool[Math.floor(Math.random() * pool.length)]; dogC.st = 'harry'; dogC.t = 0; }
    if (dogC.st === 'harry') { const s = dogC.tgt;
      if (!s || s.state === 'calm' || dogC.t > 4) { dogC.st = 'heel'; dogC.cd = 3 + Math.random() * 2; }
      else { dogC.tx = s.x + (dogC.x < s.x ? -12 : 12); dogC.ty = s.y + 3;
        if (Math.hypot(dogC.tx - dogC.x, dogC.ty - dogC.y) < 7 || Math.hypot(s.x - dogC.x, s.y - dogC.y) < 15) { dogNip(s); dogC.st = 'heel'; dogC.cd = 3.2 + Math.random() * 2.2; } } }
    if (dogC.st !== 'harry') { dogC.tx = hero.x + 20 * dogC.side; dogC.ty = hero.y + 6; }
  } else {
    // in the world: beside him (his right or left), out ahead when he walks a straight line, off sniffing when he stops
    // v0.12: on the errand to the haven he LEADS instead (world.js dogLead: ahead on the road, waits at gates and forks)
    if (dogLead(dt, hd)) {} else {
    dogC.ahead = hero.moving ? dogC.ahead + dt : Math.max(0, dogC.ahead - dt * 2);
    if (dogC.st === 'sniff') { if (dogC.t > dogC.dur || hd > 70) { dogC.st = 'heel'; dogC.t = 0; } }
    else if (!hero.moving && dogC.t > 3 && Math.random() < dt * .35 && hd < 40) {
      for (let k = 0; k < 6; k++) { const a = Math.random() * Math.PI * 2, r = 18 + Math.random() * 22, x = hero.x + Math.cos(a) * r, y = hero.y + Math.sin(a) * r * .6;
        if (free(x, y) && !dogLegs(x, y)) { dogC.st = 'sniffGo'; dogC.sx = x; dogC.sy = y; dogC.t = 0; break; } } }
    if (dogC.st === 'sniffGo') { dogC.tx = dogC.sx; dogC.ty = dogC.sy; if (Math.hypot(dogC.tx - dogC.x, dogC.ty - dogC.y) < 2) { dogC.st = 'sniff'; dogC.t = 0; dogC.dur = 1.4 + Math.random() * 1.8; } if (hero.moving && hd > 30) dogC.st = 'heel'; }
    else if (dogC.st === 'sniff') { dogC.tx = dogC.x; dogC.ty = dogC.y; }
    else if (dogC.ahead > 1.6 && (hdx || hdy)) { dogC.st = 'ahead'; dogC.tx = hero.x + hdx * 34 + (hdx ? 0 : 10 * dogC.side); dogC.ty = hero.y + hdy * 24 + 2; }
    else { dogC.st = 'heel'; if (Math.random() < dt * .1) dogC.side = -dogC.side;
      dogC.tx = hero.x + (hdx ? -hdx * 20 : 18 * dogC.side); dogC.ty = hero.y + (hdx ? 4 : -hdy * 4 + 2); }
    }
  }
  // crossing to his other side: round his front (below his feet), never through his legs
  if ((dogC.tx - hero.x) * (dogC.x - hero.x) < 0 && Math.abs(dogC.x - hero.x) < 24 && dogC.y > hero.y - 12 && dogC.y < hero.y + 16) {
    const okW = fight ? fightFree : free, wx = hero.x + (dogC.tx > hero.x ? 6 : -6);
    for (const wy of [hero.y + 18, hero.y - 13]) if (okW(wx, wy) && okW(dogC.x, wy)) { dogC.tx = wx; dogC.ty = wy; break; } }
  const dx = dogC.tx - dogC.x, dy = dogC.ty - dogC.y, d = Math.hypot(dx, dy);
  const run = d > 26 || dogC.st === 'harry' || (keys.run && hero.moving);
  dogC.moving = d > 1.5;
  if (dogC.moving) { const sp = Math.min(d, (run ? 92 : 50) * dt), nx = dogC.x + dx / d * sp, ny = dogC.y + dy / d * sp;
    const ok = fight ? fightFree(nx, ny) : free(nx, ny);
    const ox_ = dogC.x, oy_ = dogC.y;
    if (ok) { dogC.x = nx; dogC.y = ny; } else if (fight ? fightFree(nx, dogC.y) : free(nx, dogC.y)) dogC.x = nx; else if (fight ? fightFree(dogC.x, ny) : free(dogC.x, ny)) dogC.y = ny;
    dogC.stuck = dogC.x === ox_ && dogC.y === oy_ ? (dogC.stuck || 0) + dt : 0;
    if (dogC.stuck === 0) {}
    else if (d > 60 || dogC.st === 'harry' || dogC.stuck > .4) { dogC.x += dx / d * sp; dogC.y += dy / d * sp; }   // squeeze past (never stuck; in a fight he gets to his spirit)
    if (Math.abs(dx) > .4) dogC.face = dx > 0 ? 1 : -1; dogC.ft += dt * (run ? 13 : 8); dogC.run = run; }
  else if (!fight && dogC.st !== 'sniff') dogC.face = hero.x > dogC.x ? 1 : -1;
  if (dogLegs(dogC.x, dogC.y)) {                                                            // never over his legs: the dog steps aside
    const sd = dogC.x >= hero.x ? 1 : -1, ok = fight ? fightFree : free;
    for (const [x, y] of [[hero.x + sd * 19, dogC.y], [hero.x - sd * 19, dogC.y], [dogC.x, hero.y + 17], [dogC.x, hero.y - 12]]) if (ok(x, y) && !dogLegs(x, y)) { dogC.x = x; dogC.y = y; break; } }
}
// the dog's drawn box (22 x 19 sheet, the body ~18 x 15, drawn 2 px toward his face) against the boy's legs (10 x 10 at his feet)
function dogLegs(x, y) { return boxHit(x + (dogC.face > 0 ? 2 : -2), y + 1, 18, 15, hero.x, hero.y, 10, 11); }
function dogSpot() { const [hdx] = DIRV[hero.dir];
  for (const [x, y] of [[hero.x - (hdx || 1) * 20, hero.y + 4], [hero.x + (hdx || 1) * 20, hero.y + 4], [hero.x, hero.y + 18], [hero.x, hero.y - 13]]) if (free(x, y) && !dogLegs(x, y)) return [x, y];
  return [hero.x + 20, hero.y + 4]; }
function dogNip(s) {
  const [E, C] = calmCfg(s), cy_ = s.y - s.z - 6; dogC.bark = .5; stats.dogs = (stats.dogs || 0) + 1;
  fx.push({k: 'ring', x: dogC.x + dogC.face * 8, y: dogC.y - 10, r0: 2, r1: 9, t: 0, max: .3, col: '255,250,230', w: 1});
  if (C && (s.openK > .4 || s.state === 'dazed')) {                                         // a nip: half a pip
    s.steps = Math.max(0, s.steps - 1); s.soft = .5; s.lastDrop = 1; chime(s.x, cy_, s.K.glow, 4); stats.dogNips = (stats.dogNips || 0) + 1;
    if (s.steps <= 0) { s.state = 'calm'; s.calmT = .7; stats.calmed++; if (atkTok === s) atkTok = null; hint('calm_' + s.kind, `${s.K.name} is calm.`, 2.4); } }
  else {                                                                                    // a bark: it loses the thread (an attack winding up fizzles)
    stats.dogDistracts = (stats.dogDistracts || 0) + 1;
    if (s.state === 'windup') { s.state = 'notice'; s.cd = 1.2; s.alert = .3; if (atkTok === s) { atkTok = null; tokCd = Math.max(tokCd, .6); } }
    else { s.alert = Math.max(s.alert || 0, .5); s.cd = Math.max(s.cd, .8); }
    s.vx += (s.x - dogC.x) * 2; s.vy += (s.y - dogC.y) * 1.2; }
}
function drawDogC(a, b, t, x, y, frame, flip) {
  const W_ = 22, H_ = 19, im = DOGIMG; const m = a === 'in' ? (scene === 'dungeon' || scene === 'hear' ? 'night' : 'day') : a;
  g.fillStyle = 'rgba(20,14,40,.3)'; g.beginPath(); g.ellipse(Math.round(x), Math.round(y) + 1, 7, 2, 0, 0, 7); g.fill();
  g.save(); g.translate(Math.round(x), Math.round(y)); if (flip) g.scale(-1, 1);
  const B = a === 'in' ? m : b;
  layer(im, m, B, a === 'in' ? 0 : t, I => g.drawImage(I, frame * W_, 0, W_, H_, -W_ / 2, -H_ + 2, W_, H_)); g.restore();
}
function dogFrame() {
  if (dogC.dead) return 7;
  if (dogC.bark > 0) return 6;
  if (dogC.st === 'sniff') return 5;
  if (dogC.moving) return dogC.run ? 3 + (Math.floor(dogC.ft) % 2) : 1 + (Math.floor(dogC.ft) % 2);
  return 0;
}
// ---- drawing the party and the companion (merged into every scene's depth sort) ----------------------------------------------
const rcv = document.createElement('canvas'); rcv.width = 28; rcv.height = 34; const rcg = rcv.getContext('2d');
function drawMember(p, a, b, t) {
  const S_ = PARTY_SPRITES[p.id], I = PARTY_IMG[p.id], m = a === 'in' ? (scene === 'dungeon' || scene === 'hear' ? 'night' : SCENES[scene].room ? 'in' : 'day') : a;
  const x = Math.round(p.x) + (p.flinch > 0 ? (Math.floor(anim * 24) % 2 ? 1 : -1) : 0), y = Math.round(p.y);
  g.fillStyle = 'rgba(20,14,40,.3)'; g.beginPath(); g.ellipse(x + 2, y + 1, 7, 2, 0, 0, 7); g.fill();
  const col = p.flinch > 0 ? 0 : p.shot > 0 && S_.shoot ? S_.shoot : p.moving ? 2 + (Math.floor(p.walk) % 4) : Math.floor(anim * 1.2) % 2, W_ = S_.w, H_ = S_.h;
  rcg.clearRect(0, 0, W_, H_); rcg.globalAlpha = 1; rcg.drawImage(I[m] || I.day, col * W_, p.dir * H_, W_, H_, 0, 0, W_, H_);
  if (a !== 'in' && t > 0 && I[b]) { rcg.globalAlpha = t; rcg.drawImage(I[b], col * W_, p.dir * H_, W_, H_, 0, 0, W_, H_); rcg.globalAlpha = 1; }
  g.drawImage(rcv, 0, 0, W_, H_, x - S_.ox, y - S_.oy, W_, H_);
}
function drawRangerSitting(a, b, t) {                                                     // on the log, knees up, facing the pond
  const p = {id: 'ranger', x: rangerNpc.x, y: rangerNpc.y, dir: rangerNpc.dir, moving: false, walk: 0, shot: 0}; drawMember(p, a, b, t);
}
function actorItems(a, b, t) {
  const out = [];
  if ((dogC.on || dogC.dead) && !(dogC.wait > 0) && !SCENES[scene].room && scene !== 'house' && scene !== 'barn' && (dogC.dead ? scene === dogC.deadScene : true))
    out.push({x: dogC.x, y: dogC.y, hw: 10, hh: 16, d: () => drawDogC(a, b, t, dogC.x + (dogC.face > 0 ? 2 : -2), dogC.y, dogFrame(), dogC.face > 0)});
  if (scene !== 'house' && scene !== 'barn') for (const p of party) if (!(p.wait > 0)) out.push({x: p.x, y: p.y - (Math.abs(p.y - hero.y) < 1 ? .5 : 0), hw: 8, hh: 31, d: () => { g.globalAlpha = p.fadeIn; drawMember(p, a, b, t); g.globalAlpha = 1; }});
  if (scene === 'out' && story.dogGone) out.push({x: GRAVE[0], y: GRAVE[1], hw: 8, hh: 14, d: () => drawGrave(a, b, t)});
  if (scene === 'wild' && story.called && !story.ranger) out.push({x: rangerNpc.x, y: rangerNpc.y, hw: 8, hh: 31, d: () => drawRangerSitting(a, b, t)});
  for (const f of folkHere()) out.push({x: f.x, y: f.y, hw: 9, hh: 31, d: () => drawFolk(f, a, b, t)});
  items13(out, a, b, t);
  if (big.on && scene === big.scene) out.push({x: big.x, y: big.y, hw: 20, hh: 46, d: () => drawBig()});
  if (scene === 'wild' && Math.abs(hero.x - FK.gate[0]) < 400 && Math.abs(hero.y - FK.gate[1]) < 300) out.push({x: FK.gate[0], y: FK.gate[1] + 4, hw: 18, hh: 22, d: () => drawGate(a, b, t)});
  for (const o of arrows) out.push({x: o.x, y: o.y + 16, hw: 3, hh: 18, d: () => drawArrow(o)});
  if (SCENES[scene].fight) for (const o of out) if (o.y > hero.y && boxHit(o.x, o.y, o.hw * 2, o.hh, hero.x, hero.y, 16, 28)) o.y = hero.y - .05;   // the boy stays on top in a fight
  return out;
}
function drawArrow(o) { const x = Math.round(o.x), y = Math.round(o.y), d = Math.hypot(o.vx, o.vy) || 1, ux = o.vx / d, uy = o.vy / d;
  for (let k = 0; k < 7; k++) { g.fillStyle = k < 2 ? (o.power ? '#eaffd8' : '#f4ecdc') : '#8a5c34'; g.fillRect(Math.round(x - ux * k), Math.round(y - uy * k), 1, 1); }
  if (o.power) { g.fillStyle = 'rgba(200,255,180,.5)'; g.fillRect(x - 1, y - 1, 3, 3); } }
// generic townsfolk sprite (A.folk rows); the mushroom local is drawn from a grid
const FOLKIMG = {};
const MUSH = [['.....oooooo.....', '...ooRRRRRRoo...', '..oRRWWRRRRRRo..', '.oRRWWRRRRWWRRo.', '.oRRRRRRRRWWRRo.', 'oRRWWRRRRRRRRRRo', 'oRRRRRRWWRRRRRRo', '.ooooooooooooooo', '....oGGGGGGo....', '...oGGeGGeGGo...', '...oGGGGGGGGo...', '...oGgmmmmgGo...', '..oGGGGGGGGGGo..', '..oGgGGGGGGgGo..', '..oGGGGGGGGGGo..', '...oGGGGGGGGo...', '....oKo..oKo....', '....ooo..ooo....'],
  ['................', '.....oooooo.....', '...ooRRRRRRoo...', '..oRRWWRRRRRRo..', '.oRRWWRRRRWWRRo.', '.oRRRRRRRRWWRRo.', 'oRRWWRRRRRRRRRRo', 'oRRRRRRWWRRRRRRo', '.ooooooooooooooo', '....oGGGGGGo....', '...oGGeGGeGGo...', '...oGgmmmmgGo...', '..oGGGGGGGGGGo..', '..oGgGGGGGGgGo..', '..oGGGGGGGGGGo..', '...oGGGGGGGGo...', '....oKo..oKo....', '....ooo..ooo....']];
const MUSHC = {o: '#2a1a14', R: '#d84a3a', W: '#fbf2e0', G: '#7aa858', g: '#5a8a42', e: '#1a1418', m: '#f2c84a', K: '#3a2a20'};
const MUSHN = {o: '#0e0c18', R: '#8a3a4e', W: '#b8b6d0', G: '#4a6a62', g: '#3a5452', e: '#0e0c18', m: '#b09a5a', K: '#2a2230'};
function drawFolk(f, a, b, t) {
  const x = Math.round(f.x), y = Math.round(f.y), hop = f.hop > 0 ? -Math.round(Math.sin(f.hop / .2 * Math.PI) * 2) : 0;
  g.fillStyle = 'rgba(20,14,40,.3)'; g.beginPath(); g.ellipse(x + 1, y + 1, 6, 2, 0, 0, 7); g.fill();
  if (f.kind === 'local') { const n = NIGHTNESS[a] * (1 - t) + NIGHTNESS[b] * t, rows = MUSH[f.f], P = n > .5 ? MUSHN : MUSHC;
    rows.forEach((r, j) => [...r].forEach((c, i) => { if (c !== '.') { g.fillStyle = P[c]; g.fillRect(x - 8 + i, y - 17 + j + hop, 1, 1); } })); return; }
  const F = f.sheet2 ? A.folk2 : A.folk, FI = f.sheet2 ? FOLKIMG2 : FOLKIMG, m = a === 'in' ? 'in' : a;
  g.save(); g.translate(x, y + hop); if (f.face < 0) g.scale(-1, 1);
  if (a === 'in') g.drawImage(FI.in, f.f * F.w, f.row * F.h, F.w, F.h, -F.ox, -F.oy, F.w, F.h);
  else layer(FI, a, b, t, I => g.drawImage(I, f.f * F.w, f.row * F.h, F.w, F.h, -F.ox, -F.oy, F.w, F.h));
  g.restore();
}
function folkStep(dt) { for (const f of FOLK) { if (f.scene !== scene) continue; f.t += dt; f.f = Math.floor(f.t / f.fr) % 2; f.hop = Math.max(0, f.hop - dt);
  if (!talk.on && f.kind !== 'local' && !f.still && f.id !== 'musician' && f.id !== 'dancer') f.face = hero.x >= f.x ? 1 : -1; } }
// ---- the old east gate at the crossroads (wired shut until he is called; then it hangs open) ---------------------------------
const GATE_C = {wood: '#6e4a2e', lit: '#9a6e44', dark: '#3e2818', wire: '#8a8e96', o: '#241810', sign: '#d8cfb4'};
const GATE_N = {wood: '#4e4a68', lit: '#a29ec4', dark: '#2c2a40', wire: '#b4b8d4', o: '#100e1a', sign: '#8a86a6'};   // moonlit: rails keep a pale top edge
function drawGate(a, b, t) {
  const n = NIGHTNESS[a] * (1 - t) + NIGHTNESS[b] * t, [gx, gy] = FK.gate, C = n > .5 ? GATE_N : GATE_C;
  const post = x => { g.fillStyle = C.o; g.fillRect(x - 2, gy - 22, 5, 24); g.fillStyle = C.lit; g.fillRect(x - 1, gy - 21, 1, 22); g.fillStyle = C.wood; g.fillRect(x, gy - 21, 2, 22); g.fillStyle = C.lit; g.fillRect(x - 1, gy - 22, 3, 1); };
  post(gx - 16); post(gx + 16);
  if (!story.called) {                                                                      // shut: three rails, a cross brace, wire round the latch
    for (const ry of [gy - 18, gy - 11, gy - 4]) { g.fillStyle = C.o; g.fillRect(gx - 14, ry - 1, 29, 4); g.fillStyle = C.lit; g.fillRect(gx - 14, ry, 29, 1); g.fillStyle = C.wood; g.fillRect(gx - 14, ry + 1, 29, 1); }
    g.fillStyle = C.dark; for (let k = 0; k < 26; k++) g.fillRect(gx - 13 + k, gy - 4 - Math.round(k * .55), 2, 1);
    g.fillStyle = C.wire; for (let k = 0; k < 5; k++) g.fillRect(gx + 11 + (k % 2), gy - 15 + k * 2, 3, 1);
    g.fillStyle = C.sign; g.fillRect(gx - 5, gy - 16, 10, 7); g.fillStyle = C.o; g.fillRect(gx - 5, gy - 16, 10, 1); g.fillRect(gx - 5, gy - 10, 10, 1);
  } else {                                                                                  // open: the gate swung back toward you off the left post, rails seen at a slant
    for (const ry of [gy - 18, gy - 11, gy - 4]) for (let k = 0; k < 16; k++) { const x = gx - 15 - k, y = ry + Math.round(k * .5);
      g.fillStyle = C.o; g.fillRect(x, y - 1, 1, 4); g.fillStyle = C.lit; g.fillRect(x, y, 1, 1); g.fillStyle = C.wood; g.fillRect(x, y + 1, 1, 1); }
    g.fillStyle = C.o; g.fillRect(gx - 33, gy - 19 + 8, 3, 19); g.fillStyle = C.lit; g.fillRect(gx - 32, gy - 18 + 8, 1, 17);           // the gate's free end
    g.fillStyle = C.wire; g.fillRect(gx - 31, gy - 12, 2, 1); g.fillRect(gx - 30, gy - 11, 1, 2);                                         // the cut wire, hanging
  }
}
// ---- the dog's last moment: a big spirit out of the trees, the dog in the way, a fade, a quiet line ------------------------
const big = {on: false, scene: 'wild', x: 0, y: 0, z: 0, k: 0, wind: 0, break: 0};
const BIGG = half(['....aa.......', '.....aa......', '......aLLLLLL', '....LLLWWWWWW', '...LWWWWWWWWW', '..LWWWWWWWWWW', '..LWWeeWWWWWW', '..LWWeeWWWWWW', '..LWWWWWWWWWW', '..LWWWWWWWWWW', '.LWWWWWWWWWWW', 'LWWWWWWWWWWWW', 'LWWWWWWWWWWWW', 'LWWWWWWWWWWWW', '.LWWWWWWWWWWW', '.LWWWWWWWWWWW', '..LWWWWLWWWLW', '..LWWL.LWL.LW', '..MLL..ML..ML', '...M....M...M']);
const BIGC = {W: '#2c2440', L: '#4a3e6a', M: '#1a1428', e: '#f0d0ff', a: '#6a5a94'};
function drawBig() {
  if (big.k <= 0) return;
  const s = 2, w = BIGG[0].length, h = BIGG.length, x0 = Math.round(big.x - w * s / 2), y0 = Math.round(big.y - big.z - h * s), al = Math.min(1, big.k);
  g.fillStyle = `rgba(10,6,20,${(.35 * al).toFixed(2)})`; g.beginPath(); g.ellipse(Math.round(big.x), Math.round(big.y) + 1, 18, 4, 0, 0, 7); g.fill();
  g.globalAlpha = al * (big.break > 0 ? Math.max(0, 1 - big.break) : 1);
  BIGG.forEach((r, j) => [...r].forEach((c, i) => { if (c === '.' || !BIGC[c]) return; g.fillStyle = c === 'e' && big.wind > 0 ? '#ffffff' : BIGC[c]; g.fillRect(x0 + i * s, y0 + j * s + Math.round(Math.sin(anim * 3 + i * .3) * (j > h - 4 ? 1 : 0)), s, s); }));
  if (big.wind > 0) stepGlow(big.x, big.y - big.z - h, 14 + big.wind * 10, 12 + big.wind * 8, '200,170,255', .1 + big.wind * .12);
  g.globalAlpha = 1;
}
// a tiny cutscene runner: timed steps; the boy's input is off while it plays
let cut = null;
function runCut(steps) { cut = {t: 0, steps: steps.map(s => ({...s, done: false}))}; }
function cutStep(dt) {
  if (!cut) return false; cut.t += dt;
  for (const s of cut.steps) if (!s.done && cut.t >= s.at) { s.done = true; s.fn && s.fn(); }
  for (const s of cut.steps) if (s.during && cut.t >= s.at && cut.t < s.at + s.dur) s.during((cut.t - s.at) / s.dur, dt);
  if (cut.steps.every(s => s.done && (!s.during || cut.t >= s.at + s.dur))) cut = null;
  return true;
}
let vignette = 0, blackout = 0, cardText = '', cardDim = 0;   // cardDim: a card over the scene, dimmed, lit in the middle (never a black screen)
function dogDeathBeat() {
  // where: the crossroads, on the way home, once the haven and the stones are both done
  const hx = hero.x, hy = hero.y; big.on = true; big.scene = 'wild'; big.k = 0; big.break = 0; big.wind = 0;
  const side = free(hx + 90, hy - 30) ? 1 : -1; big.x = hx + side * 90; big.y = hy - 30; big.z = 6;
  hero.moving = false; dogC.st = 'cut';
  runCut([
    {at: 0, dur: 1.4, during: k => { vignette = k * .55; }},
    {at: .6, fn: () => { say('The air goes cold.', 2.4); dogC.bark = 1.2; dogC.face = side; }},
    {at: 1.2, dur: 1.6, during: (k, dt) => { big.k = k; big.z = 6 + k * 4; }},
    {at: 2.8, dur: 1.6, during: (k, dt) => { big.x += (hx + side * 34 - big.x) * Math.min(1, dt * 2.2); big.y += (hy - 4 - big.y) * Math.min(1, dt * 2.2); hero.dir = dir8(big.x - hero.x, big.y - hero.y); }},
    {at: 4.4, dur: .9, during: k => { big.wind = k; shakeT = Math.max(shakeT, .04); }},
    {at: 4.5, dur: .7, during: (k, dt) => { dogC.x += (hx + side * 20 - dogC.x) * Math.min(1, dt * 9); dogC.y += (hy + 1 - dogC.y) * Math.min(1, dt * 9); dogC.face = side; dogC.moving = true; dogC.run = true; dogC.ft += dt * 14; }},
    {at: 5.25, fn: () => { dogC.moving = false; dogC.bark = .6; }},
    {at: 5.35, fn: () => { big.wind = 0; flashT = .35; shakeT = .45; hitstop = .12; dogC.x = hx + side * 19; dogC.y = hy + 2;
      for (let i = 0; i < 30; i++) { const a = i / 30 * Math.PI * 2; puff(big.x - side * 10, big.y - 18, Math.cos(a) * 80, Math.sin(a) * 50, i % 2 ? 'rgba(200,170,255,A)' : 'rgba(255,255,255,A)', 0, 0, 1.1, 1); } }},
    {at: 5.5, dur: 1.6, during: k => { big.break = k; }},
    {at: 6.1, fn: () => { dogC.dead = true; dogC.deadScene = 'wild'; dogC.on = false; }},
    {at: 7.2, fn: () => { big.on = false; }},
    {at: 7.8, fn: () => say2([['boy', 'He stood in front of you.'], ['boy', 'He doesn\'t get up.']])},
    {at: 8.0, dur: .1, during: () => { if (convo) cut.t = 8.0; }},                        // wait for the lines
    {at: 8.4, fn: () => { talkClose(); sayEl && sayEl.classList.remove('on'); document.body.classList.add('carding'); }},
    {at: 8.4, dur: 2.2, during: k => { blackout = k; vignette = .55 * (1 - k); }},
    {at: 10.6, fn: () => { dogC.dead = false; beat('dogGone'); hour = 18.9; scene = 'out'; hero.x = GRAVE[0] - 20; hero.y = GRAVE[1] + 4; hero.dir = 3; unstick(); pending = null; parts.length = 0; uiSync(); fit(); snapCam(); cardDim = 1; vignette = 0; }},
    {at: 10.7, dur: 1.2, during: k => { blackout = 1 - k; }},
    {at: 11.2, fn: () => { cardText = 'You carried him home.'; }},
    {at: 14.4, fn: () => { cardText = ''; }},
    {at: 14.8, dur: 2.2, during: k => { cardDim = 1 - k; blackout = 0; }},
    {at: 17.1, fn: () => { blackout = 0; vignette = 0; cardDim = 0; document.body.classList.remove('carding'); say('The yard is very quiet.', 3.6); }},
  ]);
}
// the empty house, the dream, the call
function emptyBeat() {
  say2([['boy', 'Grandma?'], ['boy', 'Her shawl is on the hook. Her boots are by the door. The kettle is cold.'], ['boy', 'She isn\'t here.']], () => beat('empty'));
}
function dreamBeat() {
  runCut([
    {at: 0, fn: () => { talkClose(); sayEl && sayEl.classList.remove('on'); document.body.classList.add('carding'); }},
    {at: 0, dur: 1.6, during: k => { cardDim = k; }},
    {at: .9, fn: () => { hour = 23.2; }},
    {at: 2.2, fn: () => { cardText = '...still awake?'; }},
    {at: 5.6, fn: () => { cardText = ''; }},
    {at: 6.9, fn: () => { cardText = 'Past the old gate, the water is very still.'; }},
    {at: 10.6, fn: () => { cardText = ''; }},
    {at: 11.9, fn: () => { hour = 6.9; beat('called'); }},
    {at: 11.5, dur: .4, during: k => { blackout = k; }},
    {at: 12.0, dur: 1.8, during: k => { blackout = 1 - k; cardDim = 1 - k; if (k > .5) document.body.classList.remove('carding'); }},
    {at: 13.9, fn: () => { blackout = 0; cardDim = 0; document.body.classList.remove('carding'); say('Morning. The house is still empty.', 3.4); }}]);
}
// ---- beats fired by entering scenes, and by flags changing --------------------------------------------------------------------
function sceneEntered(from) {
  questSync();
  if (scene === 'out' && story.granGone && !story.sawEmpty && from === 'wild') say('The porch lamp is lit, the way she always leaves it.', 3.4);
  if (scene === 'house' && story.granGone && !story.sawEmpty) setTimeout(() => { if (scene === 'house') emptyBeat(); }, 500);
  // v0.14: no arrival plate for the haven (it is just more of the same world); the quest line says where the grocer is
  if (scene === 'sacral' && !story.sacral) { beat('sacral'); setTimeout(() => say('The Old Square. Lanterns on every string, music from somewhere.', 3.4), 500); }
  sceneEntered13(from);
  if (scene === 'hear') setHearSpirits();
  if (scene === 'dungeon' && from !== 'dungeon') setD1Spirits();
  if (scene !== 'title') saveGame('scene');
}
// ---- the haven: the grocer takes the eggs; the townsfolk point at the stones ---------------------------------------------------
NPC_LINES.vendorEggs = [['vendor', 'Ah, Grandma\'s eggs! Lovely. Tell her ta from me.'], ['vendor', 'Tell her the plums are in, and I\'ve put a jar aside.']];
// ---- the hearing ruin's first room: spirits you hear before you see -----------------------------------------------------------
Object.assign(SPIRIT_KINDS, {
  hush: {name: 'Hush', hp: 4, r: 6, speed: 34, notice: 120, range: 44, keep: 24, wind: .6, recover: .8, cool: 1.2, attack: 'lunge', lunge: 170, float: 6,
    grid: half(['.....L', '...LLW', '..LWWW', '.LWWWW', '.LWeWW', 'LWWeWW', 'LWWWWW', 'LWcWWW', '.LWWWW', '.LWWWW', '..LWLW', '..L.LW', '...M.M']),
    col: {W: '#f6eefc', L: '#d0b4f0', M: '#9a78d0', O: '#3a2460', e: '#241840', m: '#6a4a9a', a: '#e0c8ff'}, glow: [214, 180, 255]},
  echo: {name: 'Echo', hp: 4, r: 7, speed: 24, notice: 130, range: 110, keep: 66, wind: .6, recover: .8, cool: 1.8, attack: 'orb', float: 8,
    grid: half(['..aa...', '...aLLL', '..LWWWW', '.LWWWWW', '.LWeWWW', '.LWeWWW', '.LWWWWm', '..LWWWW', 'LLLWWWW', '..LWWWW', '..LWWWW', '..MLWWW', '...M.LW', '......M']),
    col: {W: '#fff0f6', L: '#f8b4d4', M: '#d06a9a', O: '#5a1c3c', e: '#3a1028', m: '#9a3a66', a: '#ffd0e4'}, glow: [255, 170, 210]}});
ENCOUNTERS.hearing = {...ENCOUNTERS.spiritWood, kinds: {hush: {steps: 6, open: 2.6, guard: 1.1, guardRule: 'bounce'}, echo: {steps: 7, open: 2.9, guard: 1.2, guardRule: 'bounce'}}};
const HEAR_HOMES = HEAR.homes;                                                                // [['hush', x, y], ['echo', x, y]]
let spiritsD1 = spirits, spiritsHear = null;
function makeHear() { return HEAR_HOMES.map(([k, x, y], i) => ({kind: k, K: SPIRIT_KINDS[k], i, x, y, hx: x, hy: y, z: SPIRIT_KINDS[k].float, vx: 0, vy: 0,
  state: 'idle', t: Math.random() * 2, hp: 4, mood: .35, calmK: 0, flash: 0, face: 1, tx: x, ty: y, cd: 1, shot: 0, bob: i * 2, orbOut: false, alt: 0, enc: 'hearing', steps_: [], seen: 0})).map(calmInit); }
function setHearSpirits() { if (!spiritsHear || (story.d2room1 && spiritsHear.some(s => s.state !== 'calm'))) { spiritsHear = makeHear(); if (story.d2room1) spiritsHear.forEach(s => { s.state = 'calm'; s.calmK = 1; s.orbOut = true; }); }
  spirits = spiritsHear; FIRE_ = [HEAR.c[0], HEAR.c[1]]; orbs.length = 0; shots.length = 0; arrows.length = 0; hearts = HMAX; atkTok = null; placeCompanions(true); }
function setD1Spirits() { if (spirits === spiritsHear) spirits = spiritsD1; FIRE_ = DG_.fire; arrows.length = 0; }
const hearWalk = (x, y) => { if (!(x > 6 && x < HEAR.w - 6 && y > 12 && y < HEAR.h - 2)) return false; return !HEAR.block.some(p => inPoly(x, y, p)); };
const inPondH = (x, y) => ((x - HEAR.pond[0]) / HEAR.pond[2]) ** 2 + ((y - HEAR.pond[1]) / HEAR.pond[3]) ** 2 < 1;
function hearClear(x, y) { return ((x - HEAR.c[0]) / HEAR.c[2]) ** 2 + ((y - HEAR.c[1]) / HEAR.c[3]) ** 2 < 1; }   // where spirits may float (over the pond too)
const ripples = [], steps = [];
let hearDone = false;
function hearStep(dt) {
  // where each unseen spirit is: rings on the still pond under it, little pale footfalls on the stone, a soft panned patter
  for (const s of spirits) { if (s.state === 'calm') continue;
    s.rt = (s.rt || 0) - dt; s.ft = (s.ft || 0) - dt;
    if (inPondH(s.x, s.y) && s.rt <= 0) { s.rt = .55; ripples.push({x: s.x, y: s.y + 1, t: 0, max: 1.6}); }
    if (!inPondH(s.x, s.y) && s.ft <= 0 && Math.hypot(s.vx, s.vy) + (s.state === 'notice' ? 20 : 0) > 4) { s.ft = .32; s.side = !s.side; steps.push({x: s.x + (s.side ? -2 : 2), y: s.y + 1, t: 0, max: 1.4, c: s.K.glow});
      sfx.patter && sfx.patter((s.x - hero.x) / 160, Math.max(0, 1 - Math.hypot(s.x - hero.x, s.y - hero.y) / 200)); }
    const d = Math.hypot(s.x - hero.x, s.y - hero.y), vis = d < 30 || s.state === 'windup' || s.state === 'attack' || s.state === 'dazed' || s.flash > 0 || s.soft > 0 || slip.k > .3 ? 1 : 0;
    s.seen += (vis - s.seen) * Math.min(1, dt * (vis ? 8 : 2.5)); }
  for (const s of spirits) if (s.state === 'calm') s.seen = Math.min(1, (s.seen || 0) + dt * 2);
  for (const L of [ripples, steps]) for (let i = L.length - 1; i >= 0; i--) { L[i].t += dt; if (L[i].t > L[i].max) L.splice(i, 1); }
  if (!story.d2room1 && spirits.every(s => s.state === 'calm')) { beat('d2room1'); setTimeout(() => say2([['boy', 'The ruin goes quiet. Somewhere further down, water drips.'], ['boy', 'Behind the falls of roots at the back, a stair goes on down.']]), 1200); }
}
// the patter: a tiny panned tick (WebAudio), quieter with distance; the volume setting scales it
// v0.14: no sound effects: the patter is the sound ring only
function drawHear(cx, cy) {
  const R = img.hear;
  g.fillStyle = '#07060c'; g.fillRect(0, 0, W, H); g.setTransform(1, 0, 0, 1, -cx, -cy);
  g.drawImage(R.bg, 0, 0);
  // the pond: a slow shimmer row, then the rings
  const [px, py, rx, ry] = HEAR.pond;
  for (let k = 0; k < 3; k++) { const yy = Math.round(py - ry * .5 + k * ry * .5 + Math.sin(anim * .7 + k) * 2); g.fillStyle = 'rgba(190,160,255,.09)'; g.fillRect(Math.round(px - rx * .6 + Math.sin(anim * .4 + k * 2) * 6), yy, Math.round(rx * .5), 1); }
  for (const r of ripples) { const k = r.t / r.max; g.strokeStyle = `rgba(214,190,255,${(.55 * (1 - k)).toFixed(2)})`; g.lineWidth = 1;
    for (const m of [1, .55]) { g.beginPath(); g.ellipse(Math.round(r.x) + .5, Math.round(r.y) + .5, 2 + k * 16 * m, 1 + k * 6 * m, 0, 0, 7); g.stroke(); } }
  for (const s of steps) { const k = 1 - s.t / s.max; g.fillStyle = `rgba(${s.c.join(',')},${(.6 * k).toFixed(2)})`; g.fillRect(Math.round(s.x), Math.round(s.y), 2, 1); g.fillRect(Math.round(s.x), Math.round(s.y) - 1, 1, 1); }
  // glowing mushrooms: teal and pink, stepped pulse
  HEAR.mush.forEach(([x, y, c], i) => { const p = Math.sin(anim * 1.6 + i * 1.3) > .4 ? 1 : 0; stepGlow(x, y - 3, 9, 7, c ? '255,120,200' : '90,255,220', .09 + .04 * p); });
  HEAR.glyph.forEach(([x, y], i) => { if ((i + Math.floor(anim * 3)) % 9 === 0) { g.fillStyle = 'rgba(170,160,255,.5)'; g.fillRect(x, y, 1, 1); } });
  const items = [heroItem({night: sheet.night}, 'night', 'night', 0, [])];
  for (const s of spirits) items.push({x: s.x, y: s.y, hw: 11, hh: 24 + s.z, d: () => { const a0 = g.globalAlpha, q0 = pipQ.length; g.globalAlpha = Math.max(0, Math.min(1, s.seen)); if (s.seen > .02) drawSpirit(s); g.globalAlpha = a0; if (s.seen < .7) pipQ.length = q0; }});   // unseen: no mood pips either
  for (const o of orbs) if (!o.taken) items.push({x: o.x, y: o.y, hw: 4, hh: 10, d: () => drawOrb(o)});
  for (const o of shots) items.push({x: o.x, y: o.y, hw: 4, hh: 14, d: () => drawShot(o)});
  drawSorted(items, HEAR.occl, {in: R.atlas}, 'in', 'in', 0);
  drawParts(); drawFx();
  wisps.forEach(f => { const k = Math.max(0, Math.sin(anim * 1.2 + f.p * 3)); if (k > .2) { g.fillStyle = f.c ? `rgba(200,170,255,${(k * .6).toFixed(2)})` : `rgba(110,255,220,${(k * .5).toFixed(2)})`; g.fillRect(Math.floor((f.x * 1.3) % HEAR.w), Math.floor((f.y * 1.1) % HEAR.h), 1, 1); } });
  g.setTransform(1, 0, 0, 1, 0, 0);
}
// ---- the outland zones and the lantern town: one drawer --------------------------------------------------------------------
const RAIN = Array.from({length: 120}, () => ({x: Math.random() * 640, y: Math.random() * 480, v: 160 + Math.random() * 60, l: 4 + Math.floor(Math.random() * 4)}));
const CRIT = {wood: [{x: 150, y: 250, k: 'hop', t: 0, hx: 150, hy: 250}, {x: 420, y: 210, k: 'hop', t: 1, hx: 420, hy: 210}, {x: 560, y: 198, k: 'bug', t: 0, hx: 560, hy: 198}],
  fork: [{x: 420, y: 300, k: 'hop', t: 0, hx: 420, hy: 300}], pond: [{x: 300, y: 330, k: 'frog', t: 0, hx: 300, hy: 330}, {x: 500, y: 380, k: 'frog', t: 2, hx: 500, hy: 380}]};
const HOP = [['.o..o.', 'oWooWo', 'oWWWWo', 'oWeWeo', '.oWWo.', 'oWWWWo', '.oooo.'], ['......', '.o..o.', 'oWooWo', 'oWWWWo', 'oWeWeo', 'oWWWWWo', '.ooooo.']];
const FROG = [['.oo.oo.', 'oGeoGeo', 'oGGGGGo', 'oLLLLLo', '.ooooo.'], ['.oo.oo.', 'oGeoGeo', 'oGGGGGo', 'oLLLLLLo', 'o.ooo.o']];
function critStep(dt) { for (const c of CRIT[scene] || []) { c.t += dt;
  const d = Math.hypot(hero.x - c.x, hero.y - c.y);
  if (d < 28 || (dogC.on && Math.hypot(dogC.x - c.x, dogC.y - c.y) < 22)) { const a = Math.atan2(c.y - hero.y, c.x - hero.x); c.vx = Math.cos(a) * 60; c.vy = Math.sin(a) * 30; c.jump = .3; }
  if (c.jump > 0) { c.jump -= dt; const nx = c.x + c.vx * dt, ny = c.y + c.vy * dt; if (free(nx, ny)) { c.x = nx; c.y = ny; } }
  else if (Math.hypot(c.hx - c.x, c.hy - c.y) > 50 && Math.random() < dt) { c.jump = .3; c.vx = (c.hx - c.x) * .8; c.vy = (c.hy - c.y) * .8; }
  else if (Math.random() < dt * .4) { c.jump = .25; c.vx = (Math.random() - .5) * 60; c.vy = (Math.random() - .5) * 30; } } }
function drawCrit(c, n) {
  const x = Math.round(c.x), y = Math.round(c.y), z = c.jump > 0 ? Math.round(Math.sin(c.jump / .3 * Math.PI) * 4) : 0;
  if (c.k === 'bug') { const k = Math.sin(anim * 10 + c.t) > 0; g.fillStyle = n > .5 ? '#c0ff90' : '#2a2030'; g.fillRect(x + Math.round(Math.sin(anim + c.t) * 10), y - 12 + Math.round(Math.sin(anim * 2.3) * 3), k ? 2 : 1, 1); return; }
  g.fillStyle = 'rgba(20,14,40,.28)'; g.fillRect(x - 3, y, 6, 1);
  const rows = c.k === 'frog' ? FROG[z ? 1 : 0] : HOP[z ? 1 : 0], P = c.k === 'frog' ? {o: '#1a2a14', G: n > .5 ? '#4a7a5a' : '#6aae3a', L: n > .5 ? '#8aa088' : '#c8e08a', e: '#0e0c10'} : {o: '#2a1a24', W: n > .5 ? '#9a94c0' : '#e8dcc8', e: '#1a1018'};
  rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== '.') { g.fillStyle = P[ch]; g.fillRect(x - 3 + i, y - rows.length - z + j, 1, 1); } }));
}
function zoneStep(dt) { critStep(dt); if (scene === 'pond') for (const r of RAIN) { r.y += r.v * dt; r.x -= r.v * .12 * dt; if (r.y > 480) { r.y = -8; r.x = Math.random() * 680; } } }
function drawZone(a, b, t, n, cx, cy) {
  const Z = A[scene], I = img[scene];
  layer(I.bg, a, b, t, im => g.drawImage(im, cx, cy, W, H, 0, 0, W, H));
  g.setTransform(1, 0, 0, 1, -cx, -cy);
  if (false) { const [lx, ly] = RANGER_SPOT; g.fillStyle = '#5a4a30'; g.fillRect(lx + 22, ly - 5, 6, 5); g.fillStyle = '#7a6440'; g.fillRect(lx + 22, ly - 5, 6, 1); }
  if (scene === 'out') {}
  const lights = Z.lights ? Z.lights.map(([lx, ly, r, amt]) => [lx, ly, n * amt * .6 * Math.max(0, 1 - Math.hypot(hero.x - lx, hero.y - 12 - ly) / (r * 1.1))]).filter(l => l[2] > .02) : [];
  const items = [heroItem(sheet, a, b, t, lights)];
  for (const c of CRIT[scene] || []) items.push({x: c.x, y: c.y, hw: 4, hh: 8, d: () => drawCrit(c, n)});
  if (scene === 'pond' && !story.ranger && !story.called) {}                                // he is not there yet
  coolK = SCENES[scene].town && n > .3 ? .3 * Math.min(1, (n - .3) / .7) + .06 : 0; hvN = n;
  drawSorted(items, Z.occl, I.atlas, a, b, t); coolK = 0;
  drawParts(); drawFx();
  if (scene === 'wood' && !story.bell) { const [x, y] = A.wood.nook; if (Math.hypot(hero.x - x, hero.y - y) < 46 && Math.sin(anim * 3) > .6) { g.fillStyle = '#fff4c0'; g.fillRect(x - 8, y - 6, 1, 1); g.fillRect(x - 9, y - 6, 3, 1); g.fillRect(x - 8, y - 7, 1, 3); } }
  if (SCENES[scene].town) townOver(a, b, t, n);
  if (n > .45) { const ff = scene === 'wood' ? 1 : .6; flies.forEach((f, i) => { if (i % 3 && ff < 1) return; const fx_ = (f.x * 1.33 + (scene === 'pond' ? 80 : 0)) % Z.w, fy_ = (f.y * 1.4) % Z.h;
      const k = Math.max(0, Math.sin(anim * 2 + f.p * 3)) * (n - .45) * 1.8; if (k > .05) { g.fillStyle = `rgba(214,255,140,${k.toFixed(2)})`; g.fillRect(Math.floor(fx_ + Math.sin(anim * .5 + f.v) * 6), Math.floor(fy_), 1, 1); glow(fx_ + .5, fy_ + .5, 4, 'rgba(190,255,120,A)', k * .3); } }); }
  if (scene === 'wood' && n > .3) [[120, 150], [124, 152], [360, 170], [520, 226], [300, 254]].forEach(([x, y], i) => stepGlow(x + 1, y - 2, 5, 3, '200,160,255', (.06 + .03 * (Math.sin(anim * 2 + i) > .5)) * n));
  if (scene === 'pond') { HEAR && A.pond.glyph.forEach(([x, y], i) => { if (!story.d2room1 && (i + Math.floor(anim * 4)) % 7 === 0) { g.fillStyle = 'rgba(200,190,255,.75)'; g.fillRect(x, y, 1, 1); } });
    g.fillStyle = n > .5 ? 'rgba(170,190,230,.35)' : 'rgba(220,240,255,.45)'; for (const r of RAIN) { if (r.x < cx - 4 || r.x > cx + W + 4 || r.y < cy - 8 || r.y > cy + H) continue; g.fillRect(Math.round(r.x), Math.round(r.y), 1, r.l); }
    for (let i = 0; i < 6; i++) { const rx = (i * 97 + Math.floor(anim * 3) * 53) % 640, ry = (i * 61 + Math.floor(anim * 3) * 37) % 480; if (A.pond.water && A.pond.water[(ry >> 2) * (640 >> 2) + (rx >> 2)] === '1') { const k = (anim * 3) % 1; g.strokeStyle = `rgba(230,255,250,${(.5 * (1 - k)).toFixed(2)})`; g.beginPath(); g.ellipse(rx + .5, ry + .5, 1 + k * 4, .5 + k * 1.6, 0, 0, 7); g.stroke(); } } }
  placeTalk(cx, cy);
  for (const f of folkHere()) if (f.bang > 0) drawBang(Math.round(f.x), Math.round(f.y) - 40, f.bang);
  g.setTransform(1, 0, 0, 1, 0, 0);
  if (scene === 'pond') { g.fillStyle = `rgba(40,70,110,${(.08 + .06 * n).toFixed(2)})`; g.fillRect(0, 0, W, H); }
  motes.forEach(m => { m.x = (m.x + m.s * .12) % W; const y = m.y + Math.sin(anim * .7 + m.p) * 3; const al = .25 + .2 * Math.sin(anim * 1.3 + m.p);
    g.fillStyle = n > .5 ? `rgba(200,215,255,${(al * .6).toFixed(2)})` : `rgba(255,232,180,${al.toFixed(2)})`; if (scene !== 'pond') g.fillRect(Math.floor(m.x), Math.floor(y), 1, 1); });
}
// the town's night life: string lights over the square, window glows, lantern flicker, the bar's neon sign
function townOver(a, b, t, n) {
  const T = TOWN, on = Math.max(.35, n);
  (T.strings || []).forEach(([x0, y0, x1, y1, sag], si) => { const len = Math.hypot(x1 - x0, y1 - y0), N = Math.floor(len / 7);
    for (let i = 1; i < N; i++) { const k = i / N, x = Math.round(x0 + (x1 - x0) * k), y = Math.round(y0 + (y1 - y0) * k + Math.sin(k * Math.PI) * sag);
      const c = ['255,214,120', '255,140,170', '160,220,255', '200,255,160'][(i + si) % 4], fk = .65 + .35 * Math.sin(anim * 2 + i * 1.3 + si);
      g.fillStyle = `rgba(${c},${(on * fk).toFixed(2)})`; g.fillRect(x, y, 1, 2); if (n > .3) stepGlow(x, y + 1, 4, 3, c, .1 * on * fk); } });
  if (n > .3) (T.emit || []).forEach(([x, y], i) => { const fk = Math.sin(anim * (3 + i % 3) + i * 1.7) > .6 ? 1 : 0; stepGlow(x, y, 6, 5, '255,196,120', (.07 + .04 * fk) * n); });
  const [nx, ny] = T.neon, blink = Math.sin(anim * 1.3) > -.85 ? 1 : .3; stepGlow(nx, ny, 22, 9, '255,90,200', (.08 + .1 * n) * blink); stepGlow(nx, ny, 12, 5, '120,230,255', (.05 + .07 * n) * blink);
}
// ---- the bar and the curio shop: lit rooms (one 'in' light, a few live glows) ------------------------------------------------
function drawRoom2(cx, cy) {
  const R = img[scene], D_ = A[scene];
  g.fillStyle = '#06050a'; g.fillRect(0, 0, W, H); g.setTransform(1, 0, 0, 1, -cx, -cy);
  g.drawImage(R.bg, 0, 0);
  const fl = .82 + .18 * Math.sin(anim * 9.1) * Math.sin(anim * 5.3 + 1);
  (D_.lights || []).forEach(([x, y, r, k]) => glow(x, y, r, 'rgba(255,190,110,A)', k * .3 * fl));
  if (scene === 'bar') { (D_.fairy || []).forEach(([x, y], i) => { const c = ['255,214,120', '255,120,170', '140,220,255', '190,255,150'][i % 4], k = .6 + .4 * Math.sin(anim * 2.4 + i * 1.7);
      g.fillStyle = `rgba(${c},${k.toFixed(2)})`; g.fillRect(x, y, 1, 1); glow(x + .5, y + .5, 4, `rgba(${c},A)`, .25 * k); });
    const [sx, sy] = D_.spot; glow(sx, sy - 14, 34, 'rgba(255,220,150,A)', .16); glow(D_.neon[0], D_.neon[1], 26, 'rgba(255,80,190,A)', .22 * (Math.sin(anim * 1.3) > -.85 ? 1 : .4));
    if (Math.floor(anim * 2) % 2) { const m = FOLK.find(f => f.id === 'musician'); const nx = m.x + 8 + Math.round(Math.sin(anim * 3) * 2), ny = m.y - 36 - Math.round((anim * 12) % 12);
      g.fillStyle = 'rgba(255,240,210,.85)'; g.fillRect(nx, ny, 1, 3); g.fillRect(nx + 1, ny, 2, 1); g.fillRect(nx - 1, ny + 3, 2, 1); } }
  const near = (D_.lights || []).map(([x, y, r, k]) => [x, y, k * .5 * fl * Math.max(0, 1 - Math.hypot(hero.x - x, hero.y - 16 - y) / (r * 1.2))]);
  const items = [heroItem({in: sheet.in}, 'in', 'in', 0, near)];
  drawSorted(items, D_.occl, {in: R.atlas}, 'in', 'in', 0);
  drawParts(); placeTalk(cx, cy);
  g.setTransform(1, 0, 0, 1, 0, 0);
}
// ---- one update for everything new; returns true when the boy must stand still (a talk or a scripted moment) -------------
function storyUpdate(rdt, dt) {
  savedFlash = Math.max(0, savedFlash - rdt);
  if (uiOpen()) return true;
  if (cutStep(dt)) { convoStep(rdt); return true; }
  if (convoStep(rdt)) return true;
  // Enter: whatever is nearest (a door under his feet wins; the haven and the ranch keep their own talkers)
  if (((keys.a && !aWas) || aTap) && !pending && !talk.on) {
    const d = doorAt(); const q = interactNear();
    if (q && !(d && d.kind === 'press')) { q.act(); aTap = false; aWas = true; return true; }
  }
  return false;
}
function storyAfter(dt) {
  talkMoveStep(dt);
  if (!talk.on && !convo && sayQ && !cut) { const q = sayQ; sayQ = null; say(q[0], q[1]); }
  if (dogC.on || dogC.dead) dogStep(dt);
  folkStep(dt); partyStep(dt); arrowsStep(dt);
  if (lastTargetT > 0) lastTargetT -= dt;
  if (isZone(scene) || scene === 'sacral') zoneStep(dt);
  if (scene === 'wild') wlStep(dt);
  if (scene === 'ambush') ambStep(dt);
  if (scene === 'hear2') h2Step(dt);
  if (scene === 'hear') hearStep(dt);
  story13After(dt);
  if (scene === 'dungeon' && story.dungeon1Done && !story.d1beat) { story.d1beat = true; beat('d1'); }
  // the hall line in the haven, once (so the quest can point at the stones)
  if (scene === 'haven' && story.haven1) story.saidHall = true;
}
function storyOverlay() {
  if (vignette > 0) { const gr = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .25, W / 2, H / 2, Math.max(W, H) * .7);
    gr.addColorStop(0, 'rgba(8,4,20,0)'); gr.addColorStop(1, `rgba(8,4,20,${vignette.toFixed(3)})`); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
  if (cardDim > 0) {                                                                        // a dim lit scene behind the card: dark edges, a soft pool of light in the middle
    const k = Math.min(1, cardDim), gr = g.createRadialGradient(W / 2, H * .5, Math.min(W, H) * .08, W / 2, H * .5, Math.max(W, H) * .62);
    gr.addColorStop(0, `rgba(10,8,22,${(.42 * k).toFixed(3)})`); gr.addColorStop(.55, `rgba(8,6,18,${(.7 * k).toFixed(3)})`); gr.addColorStop(1, `rgba(4,3,8,${(.94 * k).toFixed(3)})`);
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
  if (blackout > 0) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = `rgba(4,3,8,${Math.min(1, blackout).toFixed(3)})`; g.fillRect(0, 0, W, H); }
  if (cardText && cardEl.textContent !== cardText) cardEl.textContent = cardText; cardEl.classList.toggle('on', !!cardText);   // the old line stays while it fades out
  savedEl.classList.toggle('on', savedFlash > 0);
}
const cardEl = document.getElementById('card'), savedEl = document.getElementById('saved');

// the little grave by the kennel (after the dog's beat): a mound, a stick, his collar
function drawGrave(a, b, t) {
  const n = NIGHTNESS[a] * (1 - t) + NIGHTNESS[b] * t, [x, y] = GRAVE, dk = n > .5;
  const C = dk ? {m: '#3a3448', l: '#4e4660', s: '#4a3a3a', c: '#7a3a4a', o: '#1a1420'} : {m: '#6a4a2e', l: '#8a643c', s: '#7a5434', c: '#c8443a', o: '#2a1a12'};
  g.fillStyle = C.o; g.fillRect(x - 8, y - 3, 17, 4); g.fillStyle = C.m; g.fillRect(x - 7, y - 3, 15, 3); g.fillStyle = C.l; g.fillRect(x - 5, y - 4, 10, 1);
  g.fillStyle = C.o; g.fillRect(x + 4, y - 15, 3, 12); g.fillStyle = C.s; g.fillRect(x + 5, y - 14, 1, 11);
  g.fillStyle = C.c; g.fillRect(x + 3, y - 11, 5, 2); g.fillStyle = dk ? '#b8a060' : '#f2c848'; g.fillRect(x + 7, y - 10, 1, 1);
  g.fillStyle = dk ? '#8a7aa0' : '#f6f2e2'; g.fillRect(x - 5, y - 4, 1, 1); g.fillRect(x - 2, y - 5, 1, 1); g.fillStyle = dk ? '#a08ab0' : '#f2c848'; g.fillRect(x - 3, y - 4, 1, 1);
}
// hooks for the playtest bot (merged into window.__scape once the assets load)
function storyHooks() {
  return {get story() { return story; }, beat, BEATS, flags: () => ({...story}), SCENES, get convo() { return convo; }, convoNext, get cut() { return cut; }, get cardDim() { return cardDim; }, get talkMove() { return talkMove; }, memberClear, dogLegs, boxHit, HEAR, dir8, get talkOn() { return talk.on; }, dogC, party, newGame, loadGame, saveGame, hasSave,
    interactNear, INTERACT, FOLK, rangerNpc, get scene() { return scene; }, get TITLE() { return TITLE; }, questText, menuGo, passSwing, arrows, get lastTarget() { return lastTarget; },
    spiritsHear: () => spiritsHear, setHour(h) { hour = h; }, get hour() { return hour; }, doorAt, go, get pending() { return pending; }, ZN, A_: A, items, get blackout() { return blackout; }, get cardText() { return cardText; }};
}
titleEl.classList.add('on'); document.body.classList.add('titling'); menuSync();
