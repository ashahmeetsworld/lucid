
// ks8.js: after the dam fight it stays night (Ashah, 25 Dec: "suddenly it's not night time anymore it's day"). ONLY the clock: the walk home was set to 18.2 and the yard
// to 18.9, both golden daylight, straight after a fight in the dark. Nothing else about the fight, the walk or the grave changes.
const night88 = h => h >= 20.4 || h < 5 ? h : 20.4, loss88 = () => !!story.carry17 || (!!story.dogGone && !story.called);
{ const c0 = carryStart; carryStart = function () { const h = night88(hour); c0.apply(this, arguments); hour = h; }; }
{ const c0 = carryEnd; carryEnd = function () { c0.apply(this, arguments); const s = cut && cut.steps.find(s => s.at === 1.6 && s.fn); if (s) { const f = s.fn; s.fn = () => { const h = night88(hour); f(); hour = h; }; } }; }
{ const l0 = loadGame; loadGame = function () { const r = l0.apply(this, arguments); if (loss88()) hour = night88(hour); if (story.carry17 && !story.dogGone && scene === 'wild') { CARRY.on = true; dogC.on = false; dogC.dead = false; vignette = .35; questSync(); } return r; }; }   // a save made in that daylight comes back at night too, and one made on the walk home picks the walk up again (it used to put him back before the swim)
// The lamp that night (Ashah, 25 Dec 1:51pm and 1:53pm): he has it with him the whole way home, and it goes on its hook before bed like every other night, one clean Enter.
// (It used to go up, shake, come back down and wait for a second Enter, which read as a fault.) In the morning it's taken off the hook again; the gates already won't let him leave without it.
// lamp1Quiet is patched in weld8.py so the lamp shows in his hand on the way home and in the yard; only the fight itself still hides it.
try51 = function (then) { const D = V51.down = {st: 'up', k: 0, sag: 0, t: 0}, x0 = hero.x, y0 = hero.y; sayT = 0; SAY27.hold = false; sayEl.classList.remove('on'); hero.moving = false;
  runCut([{at: 0, dur: .5, during: k => { hero.x = x0 + (HK51[0] - x0) * k; hero.y = y0 + (HK51[1] - y0) * k; hero.moving = k < 1 && Math.hypot(HK51[0] - x0, HK51[1] - y0) > 3; hero.dir = 1; }}, {at: .6, dur: 1.2, during: k => { D.k = e51(k); }},
    {at: 1.9, fn: () => { hero.moving = false; V51.down = null; S17().down50 = true; lamp1Set('hook'); LAMP1.swing = 1; v17Audio('lamp'); }}, {at: 2.9, fn: () => { saveNow40('lamp'); if (then) then(); }}]); };
down50 = done => try51(done);
