// ===== kr1.js · v0.36 · ROUND 1, THE RANCH (eps 1-3) ===========================================================================
// 1. Grandma's lamp (his lock, 19 Dec): he takes it out on each adventure and it's his night glow; before bed it goes back on its
//    hook by the door. Once she's gone he never hangs it again: it goes with him. It never wards anything off and never draws danger.
// 2. Two small errands up the haven road, both optional: an unmarked loaf for the scavenger (day 2) and her lamp oil (day 3).
// 3. The egg errand reads clearly: the grocer outside the gate sends you in to her sister's counter.
// The dam fight, the carry home and the night after it are left exactly as they were: the lamp isn't drawn there.
// ===============================================================================================================================
Object.assign(ITEMS, {
  lamp01: {name: 'Grandma\'s lamp', key: true, d: 'Old green enamel, dented on one side. It lives on the hook by the front door.'},
  oil01: {name: 'Oil for Grandma\'s lamp', key: true, d: 'A square tin with her initial scratched in the lid. The grocer keeps it by for her.'},
  loaf01: {name: 'An unmarked loaf', key: true, d: 'Crusty end, still warm. They don\'t sell to him. They sold to you.'}});
const LAMP1 = {hook: [172, 86], spot: [172, 119], step: [187, 118], swing: 0, after: 0, nag: {}, denyT: 0, doorSaid: -9};

// ---- where the lamp is: 'hook' | 'hand' | 'step' (on the boards, the morning after) ------------------------------------------------
function lamp1St() { const s = S17();
  if (!s.lamp) s.lamp = story.dogGone ? (story.called && !s.keep ? 'step' : 'hand') : scene === 'out' || scene === 'house' || scene === 'barn' ? 'hook' : 'hand';   // older saves
  return s.lamp; }
{ const b0 = beat; beat = function (id) { const r = b0.apply(this, arguments); if (id === 'called' && lamp1St() === 'hand') lamp1Set('step'); return r; }; }   // the night she isn't there he puts it down by the door and never hangs it
function lamp1Set(v) { S17().lamp = v; v === 'hand' ? items.add('lamp01') : items.delete('lamp01'); uiSync(); questSync(); }
const lamp1Quiet = () => scene === 'ambush' || (typeof CARRY === 'object' && CARRY.on) || (!!story.dogGone && !story.called);   // the locked scenes
const lamp1Bed = () => !story.dogGone && lamp1St() === 'hand' && ((story.day === 1 && !!story.glimmer) || (story.day === 2 && !!story.home2));
const lamp1Sent = () => story.day === 1 ? !!story.jam && !story.glimmer : story.day === 2 ? !!story.eggs && !story.home2 : !!story.d3am;                       // she's told him where he's off to
const lamp1Gran = () => granNear() && Math.hypot(hero.x - gran.x, hero.y - gran.y) < Math.hypot(hero.x - LAMP1.spot[0], hero.y - LAMP1.spot[1]);   // standing by her, Enter is for her
const lamp1OnWall = () => lamp1St() === 'hook';

function lamp1Take() { const s = S17(), after = !!story.called; hung = lamp1St() === 'hook'; lamp1Set('hand'); v17Audio('lamp');
  if (after) return say2([['boy', hung ? 'Grandma\'s lamp, still on its hook.' : 'Grandma\'s lamp, on the boards where you put it down.'], ['boy', 'You look at the hook for a while. There\'s nobody in to tell.'],
    ['boy', items.has('oil01') ? 'You fill it from the square tin. Then you take it with you.' : s.wick ? 'You trim the wick flat, the way she showed you. Then you take it with you.' : 'You take it with you.']], () => { s.lampMine = true; items.delete('oil01'); uiSync(); saveGame('lamp'); });
  if (!s.lampSaid) { s.lampSaid = true; say('Grandma\'s lamp. It\'s heavier than it looks.', 2.8); }
  saveGame('lamp'); }
function lamp1Hang() { const s = S17(), bed = lamp1Bed(); lamp1Set('hook'); LAMP1.swing = 1; v17Audio('lamp');
  if (bed && !s.lampIn) { s.lampIn = true; LAMP1.after = 1.3; return; }   // the swing first, then her
  setTimeout(() => { if (scene === 'out' && !convo && !cut) say('It swings twice, then settles. You\'re in.', 2.6); }, 1100); saveGame('lamp'); }
INTERACT.out.push({x: LAMP1.spot[0], y: LAMP1.spot[1], r: 19, badge: () => lamp1St() === 'step' ? [LAMP1.step[0], LAMP1.step[1] - 16] : [LAMP1.hook[0], LAMP1.hook[1] - 14],
  label: () => lamp1St() === 'hand' ? 'to hang the lamp' : 'to take the lamp',
  when: () => !!story.talkedGran && (story.dogGone ? !!story.called && lamp1St() !== 'hand' : lamp1St() !== 'hand' ? lamp1Sent() : lamp1Bed()) && !lamp1Gran(),
  act: () => lamp1St() === 'hand' ? lamp1Hang() : lamp1Take()});

// ---- the yard's gates: one nudge if it's still on the hook, then it's his choice; after she's gone he won't leave without it -----------
{ const og0 = outGate13; outGate13 = function (side) { const why = og0(side); if (why) return why;
    const S = story, st = lamp1St();
    if (S.dogGone) { if (S.called && st !== 'hand') return 'Grandma\'s lamp is still by the door. Not without that.'; return null; }
    if (st !== 'hook') return null;
    const k = S.day, now = performance.now();
    if (!LAMP1.nag[k]) LAMP1.nag[k] = now;
    return now - LAMP1.nag[k] < 2200 ? 'The lamp\'s still on its hook by the door.' : null; }; }
// before bed, the door waits for the lamp (the hook is two steps to the left of it)
for (const d of SCENES.out.doors) if (d.to === 'house') { const g0 = d.gate; d.gate = function () { const why = g0 && g0.call(this); if (why) return why;
  return lamp1Bed() ? 'The lamp first. Its hook is right there.' : null; }; }

// ---- Grandma: the lamp is part of being sent out, never a lesson ----------------------------------------------------------------------
GRAN_JAM.splice(GRAN_JAM.length - 1, 1, ['gran', 'Be home before the light goes. You won\'t be, so take the lamp.']);
GRAN_D2.push(['gran', 'And the lamp.']);
GRAN_HOME2.splice(GRAN_HOME2.length - 1, 1, ['gran', 'I\'ll have my token back, ta. Lamp on its hook. Bed. Both of you.']);
GRAN_D3AM.push(['gran', 'And if you fancy the walk, the grocer\'s putting oil by for the lamp. It\'ll keep if you don\'t.']);

// ---- day 3: her oil, and the wick ------------------------------------------------------------------------------------------------------
const oil1Open = () => story.day === 3 && !!story.d3am && !story.ambush && !story.dogGone && lamp1St() === 'hand' && !S17().oil1;
const act1Of = (f, fn) => { const q = INTERACT.wild.find(o => (o.label === 'to talk') && typeof o.x === 'function' && o.act && Math.abs(o.x() - f.x) < .01 && Math.abs(o.y() - f.y) < 41); if (!q) return console.error('kr1: no talk spot', f.id);
  const a0 = q.act; q.act = function () { const L = fn(); if (L) { f.hop = .2; return L(); } return a0.apply(this, arguments); }; };
act1Of(grocer, () => { const s = S17();
  if (oil1Open()) return () => say2([['grocer17', 'Egg lad! No eggs? Then you\'re here for her oil.'], ['grocer17', 'It\'s paid. It\'s always paid. I\'ve never once had the pleasure of asking.'], ['grocer17', 'Keep it upright, love.']],
    () => { s.oil1 = 1; items.add('oil01'); uiSync(); questSync(); saveGame('oil'); });
  if (story.day === 2 && story.eggs && !story.haven1) { if (items.has('tomatoes17') && !s.tomGiven) { LAMP1.eggNext = true; return null; } return egg1Say; }   // the tomatoes from the bus come first, then the eggs
  return null; });
function egg1Say() { const s = S17(); say2([['grocer17', s.eggIn ? 'Through the gate, love, up to the counter. My sister\'s expecting them.' : 'Egg lad! Not out here, love, they\'ll cook. My sister\'s got the counter inside. She does the bread.'],
    ['grocer17', 'Show those two your gran\'s token and go straight up.']], () => { s.eggIn = true; questSync(); saveGame('eggIn'); }); }
{ const gt0 = granTalk13; granTalk13 = function () { const s = S17();
    if (story.day === 3 && !story.dogGone && !story.ambush && items.has('oil01') && lamp1St() === 'hand') { aWas = true; aTap = false;
      return say2([['gran', 'You went all that way? Good lad. Come here, then. Give us the lamp.'], ['gran', 'Now you trim it. Flat. Not on the slant, you\'re not cutting a sandwich.'],
        ['boy', 'She makes you do it twice. The second time, the flame sits up straight.'], ['gran', 'There. It\'ll do you for years, that.']],
      () => { items.delete('oil01'); s.oil1 = 2; s.wick = true; uiSync(); questSync(); saveGame('wick'); }); }
    return gt0(); }; }
// her counter is deeper than the old talk circle, so you had to press right up against it: the circle sits in front of the stall now
{ const q = INTERACT.wild.find(o => o.label === 'to talk' && typeof o.x === 'function' && Math.abs(o.x() - grocer.x) < .01 && Math.abs(o.y() - grocer.y) < 2); if (q) { q.y = () => grocer.y + 18; q.r = 26; } }
// day 3: the ute and the shed only answered when you stood right against them, and the shed has to be found to go on: both reach further
for (const q of INTERACT.wild) if (q.label === 'to look in the shed') q.r = Math.max(q.r, 36); else if (q.label === 'to look' && q.x === 889 && q.y === 3653) q.r = 42;
// on the haven road that morning he just walks with you (west is still where he'd rather go)
{ const dl0 = dogLead; dogLead = function (dt, hd) { if (scene === 'wild' && d3s31() === 1 && hero.y < 3500 && hero.x > 860) { lead.scene = ''; return false; } return dl0(dt, hd); }; }

// ---- day 2: the scavenger's loaf ---------------------------------------------------------------------------------------------------------
const LOAF_ASK = [['scav', 'You going in there? They don\'t sell to me. Haven\'t in years.'], ['scav', 'If there\'s a loaf going with no mark on it... No. Forget it. Go on.']];
{ const s2 = say2; say2 = function (lines, done) {
    if (lines && lines.length === 3 && lines[2][0] === 'scav' && /bite on him/.test(lines[2][1])) return s2([...lines, ...LOAF_ASK], () => { S17().loaf = 1; if (done) done(); });
    return s2(lines, done); }; }
act1Of(scavF, () => { const s = S17();
  if (items.has('loaf01')) return () => say2([['scav', 'You went in there. And you came back out. With that.'], ['boy', 'He holds it with both hands for a bit before he does anything about it.'], ['scav', 'Here. Fell off a car. Everything out here fell off a car.']],
    () => { items.delete('loaf01'); s.loaf = 3; invAdd('coin', 3); uiSync(); questSync(); saveGame('loaf'); });
  return null; });
NPC_LINES.vendorEggs[0][1] = 'Grandma\'s eggs! My sister said you\'d be up. Tell her ta from both of us.';
const LOAF_GET = [['vendor', 'Something else, love?'], ['boy', 'A loaf. With no mark on it.'], ['vendor', '...That\'s not for you, is it.'], ['vendor', 'Take the crusty one. I didn\'t see where it went.']];
const loaf1Got = () => { S17().loaf = 2; items.add('loaf01'); uiSync(); questSync(); saveGame('loaf'); };
{ const tt0 = talkTo; talkTo = function (id) { const s = S17();
    if (id === 'vendor' && s.loaf === 1 && !story.dogGone) { aWas = true; aTap = false;
      if (story.eggs && !story.haven1) return say2([...NPC_LINES.vendorEggs, ...LOAF_GET], () => { loaf1Got(); beat('haven1'); });
      return say2(LOAF_GET, loaf1Got); }
    return tt0(id); }; }

// the dog doesn't bolt while you're still up by the car with the loaf in your hands
{ const cs0 = chaseStart; chaseStart = function () { if (items.has('loaf01') && hero.y < 3090) return; return cs0(); }; }

// ---- the way home from the spirit wood is a night walk ("Home. It's late." used to show in broad daylight until you reached the yard) ----
{ const se0 = sceneEntered; sceneEntered = function (from) { const r = se0(from);
    if (from === 'dungeon' && scene === 'circle' && story.day === 2 && story.dungeon1Done && !story.home2 && hour < 19.6 && hour > 5) { hour = 19.6; questSync();
      setTimeout(() => { if (scene === 'circle' && !convo && !cut) say('It was still daytime when you went down.', 3.6); }, 1100); }
    return r; }; }

// ---- his own thoughts ----------------------------------------------------------------------------------------------------------------------
{ const q0 = questText; questText = function () { const S = story, s = S17(), r = q0();
    if (S.dogGone || scene === 'ambush') return r;
    if (lamp1Bed()) return 'Lamp on its hook. Then bed.';
    if (S.day === 2 && S.eggs && !S.haven1 && S.hasDog && s.eggIn) return 'Eggs for the counter inside. Don\'t let them keep the token.';
    if (S.day === 2 && s.loaf === 2 && S.haven1 && !S.chasing && !S.chased) return 'A loaf for him at the car. Then home.';
    if (d3s31() === 1 && scene === 'wild' && !s.oil1 && lamp1St() === 'hand') return 'Out west, wherever he says. Or up for her oil.';
    if (d3s31() === 1 && items.has('oil01')) return scene === 'wild' ? 'Her oil. Keep it upright.' : 'Her oil. Then out west, he\'s waiting.';
    return r; }; }

// ---- drawing: the hook on the wall, the lamp on it, on the step, in his hand -----------------------------------------------------------------
const LAMP1_PX = ['...oo...', '..o..o..', '.oBBBBo.', 'oBbbbbDo', '.oGYGGo.', '.oGYYGo.', '.oGYYGo.', '.oGGGGo.', 'oBbbbbDo', '.oooooo.'];      // 8 x 10, brass and glass
const LAMP1_SM = ['..oo..', '.o..o.', 'oBbbDo', 'oGYGGo', 'oGYYGo', 'oGYYGo', 'oBbbDo', '.oooo.'];                                        // 6 x 8, in the hand
const LAMP1_C = {day: {o: '#2a1a12', B: '#5fb0a8', b: '#3a807e', D: '#255a5c', G: '#d9b878', Y: '#f4e2ae'}, night: {o: '#14101c', B: '#4a8a94', b: '#2f5f70', D: '#1f3f50', G: '#ffb850', Y: '#fff0b0'}};
function lamp1Px(P, x, y, lit) { const C = LAMP1_C[lit > .5 ? 'night' : 'day']; for (let j = 0; j < P.length; j++) for (let i = 0; i < P[j].length; i++) { const c = P[j][i]; if (c === '.') continue; g.fillStyle = C[c]; g.fillRect(x + i, y + j, 1, 1); } }
const lamp1N = () => { const [a, b, t] = mixAt(hour); return NIGHTNESS[a] * (1 - t) + NIGHTNESS[b] * t; };
function lamp1Hook(n) { const [x, y] = LAMP1.hook, dk = n > .5;
  g.fillStyle = dk ? '#0e0c18' : '#2a1a12'; g.fillRect(x - 1, y - 6, 3, 5); g.fillRect(x, y - 5, 5, 1); g.fillRect(x + 4, y - 4, 1, 2); g.fillRect(x + 3, y - 2, 1, 1);
  g.fillStyle = dk ? '#3a3a58' : '#6a6460'; g.fillRect(x, y - 5, 1, 3); }
{ const oi0 = v17OutItems; v17OutItems = function (out, a, b, t) { oi0(out, a, b, t); const n = lamp1N(), st = lamp1St();
    out.push({x: LAMP1.hook[0], y: 40, hw: 6, hh: 20, d: () => { const [x, y] = LAMP1.hook; lamp1Hook(n);
      if (!lamp1OnWall()) return; LAMP1.swing = Math.max(0, LAMP1.swing - 1 / 150); const w = LAMP1.swing > 0 ? Math.round(Math.sin(LAMP1.swing * 14) * 2 * LAMP1.swing) : 0;
      lamp1Px(LAMP1_PX, x - 1 + w, y - 3, n); if (n > .4) glow(x + 3 + w, y + 3, 20, 'rgba(255,186,90,A)', .5 * n * (.92 + .08 * Math.sin(anim * 7.3))); }});
    if (st === 'step' && story.called) out.push({x: LAMP1.step[0], y: LAMP1.step[1], hw: 4, hh: 10, d: () => { const [x, y] = LAMP1.step; g.fillStyle = 'rgba(20,14,40,.3)'; g.fillRect(x - 3, y - 1, 9, 2); lamp1Px(LAMP1_PX, x - 4, y - 10, n); }}); }; }
// in his hand: which side it hangs depends on the way he faces. Tucked away while he swings, dodges or is down.
const LAMP1_HAND = [[-10, -11], [5, -11], [-9, -10], [3, -10], [-10, -11], [5, -11], [-10, -11], [5, -11]];
const LAMP1_SC = new Set(['out', 'wild', 'haven', 'circle', 'dungeon']);
{ const dh0 = drawHero; drawHero = function (sheets, a, b, t, warm) { const r = dh0(sheets, a, b, t, warm);
    if (!LAMP1_SC.has(scene) || lamp1Quiet() || lamp1St() !== 'hand' || hero.punch || hero.charge != null || hero.dodge || hero.down) return r;
    const n = scene === 'dungeon' ? 1 : lamp1N(), [ox, oy] = LAMP1_HAND[hero.dir] || LAMP1_HAND[0], bob = hero.moving ? (Math.floor(hero.walk) % 2) : 0;
    const x = Math.round(hero.x) + ox, y = Math.round(hero.y - (hero.z || 0)) + oy + bob; lamp1Px(LAMP1_SM, x, y, n);
    if (n > .35) glow(x + 3, y + 4, scene === 'out' ? 24 : 15, 'rgba(255,186,90,A)', .5 * (n - .2) * (.93 + .07 * Math.sin(anim * 7.3)));
    return r; }; }
// his night glow is the lamp: a wider pool with it, a small dim one without (the locked night keeps the old pool)
{ const p0 = n18Pool; n18Pool = function (x, y, R, k, cool) {
    if (R === 48 && x === hero.x && !lamp1Quiet()) { const s = S17(); return lamp1St() === 'hand' ? p0(x, y, s.wick ? 80 : 72, k * 1.7 * (.95 + .05 * Math.sin(anim * 7.3)), cool) : p0(x, y, 34, k * .6, cool); }
    return p0(x, y, R, k, cool); }; }
// keep the satchel and the flag together (loads, jumps, new games)
{ const ve0 = v17Every; v17Every = function (dt) { if (LAMP1.eggNext && !convo && !cut && !talk.on) { LAMP1.eggNext = false; if (S17().tomGiven && scene === 'wild') egg1Say(); }
    if (LAMP1.after > 0 && !convo && !cut && !talk.on && (LAMP1.after -= dt) <= 0 && scene === 'out') say2([['gran', 'There. Now I know you\'re in.']], () => saveGame('lamp'));
    const h = lamp1St() === 'hand'; if (h !== items.has('lamp01')) { h ? items.add('lamp01') : items.delete('lamp01'); uiSync(); } return ve0(dt); }; }
{ const n0 = newGame13; newGame13 = function () { n0(); LAMP1.nag = {}; LAMP1.swing = 0; S17().lamp = 'hook'; }; }
// ---- the top step: where a cliff stair's top edge steps up by a pixel or two, its handrail was drawn right across the way, so the
// stair up to the haven could only be climbed through a gap 3 px wide. A sliver of rail or lip (up to 4 px deep) with clear steps
// below it and clear ground above it is part of the way up now. Real handrails run on down the stair, so they stay solid.
{ const vb0 = v17Block, near = (x, y, d) => { for (let i = 1; i <= 4; i++) if (!vb0(x, y + d * i)) return y + d * i; return null; };
  v17Block = function (px, py) { if (!vb0(px, py)) return false; const q = c21At(px, py); if (!q || q.st !== 1) return true;
    const dn = near(px, py, 1), up = near(px, py, -1); if (dn === null || up === null || dn - up > 6) return true;
    const b = c21At(px, dn), a = c21At(px, up); return !((b && b.st === 1) || (a && a.st === 1)); }; }
// ---- the jump menu: the ranch's starts carry the lamp, the dam start is late on day 3 with the dog beside you, and two new starts -----
{ const at = t => JUMP27.findIndex(j => j[1] === t), edit = (t, fn) => { const i = at(t); if (i < 0) return null; const d = JSON.parse(JUMP27[i][2]); d.story.s17 = d.story.s17 || {}; fn(d, d.story, d.story.s17); return [JUMP27[i][0], JUMP27[i][1], JSON.stringify(d)]; };
  const put = (t, fn) => { const r = edit(t, fn); if (r) JUMP27[at(t)] = r; }, has = (d, ...L) => { for (const k of L) if (!d.items.includes(k)) d.items.push(k); };
  const D1 = 'Ep 1 · Day 1 · the chores', D2 = 'Ep 1 · Day 2 · eggs for the haven', HV1 = 'Ep 1 · Day 2 · the first haven', SW = 'Ep 2 · The spirit wood', D3 = 'Ep 3 · Day 3 · morning', DAMT = 'Ep 3 · Day 3 · the dam';
  for (const t of [D1, D2, D3]) put(t, (d, S, s) => { s.lamp = 'hook'; });
  for (const t of [HV1, SW]) put(t, (d, S, s) => { s.lamp = 'hand'; has(d, 'lamp01'); });
  put(DAMT, (d, S, s) => { d.hour = 17.2; S.d3am = true; S.d3s31 = 3; S.hasDog = true; s.lamp = 'hand'; has(d, 'lamp01'); });
  const dusk = edit(D2, (d, S, s) => { Object.assign(d, {scene: 'wild', x: 860, y: 3727, dir: 3, hour: 18.6}); S.day = 1; S.glimmer = false; delete S.supper19; S.hasDog = true; s.lamp = 'hand'; has(d, 'lamp01'); });
  if (dusk) JUMP27.splice(at(D2), 0, ['ep1dusk', 'Ep 1 · Day 1 · home at dusk', dusk[2]]);
  const dawn = edit(DAMT, (d, S, s) => { Object.assign(d, {scene: 'house', x: 244, y: 128, dir: 0, hour: 6.9}); Object.assign(S, {hasDog: false, d3talk: true, ambush: true, dogGone: true, granGone: true, sawEmpty: true, called: true}); s.lamp = 'step'; s.keep = null; s.signs = 2; s.graveSaid = true; d.items = d.items.filter(k => k !== 'lamp01'); });
  if (dawn) JUMP27.splice(at(DAMT) + 1, 0, ['ep3dawn', 'Ep 3 · The morning after', dawn[2]]);
  for (const m of JG28) for (const e of m[2]) e[2] = JUMP27.map((j, i) => j[1].startsWith('Ep ' + e[0] + ' ·') ? i : -1).filter(i => i >= 0); }
window.__kr1 = {LAMP1, lamp1St, ev: s => eval(s)};
