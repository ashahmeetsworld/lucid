// ===== k30.js · v0.28 · THE DREAM SLIP, HIS WAY (12 Dec calls) ==================================================================
// - Q (or C) now TOGGLES the slip on and off (holding felt awkward with the other controls).
// - It is not his in the spirit wood. It first comes at the dam, when the fight gets out of hand: the world slows, the Q keycap
//   shows, and once he presses it it can't be switched off; it drains, and when it runs dry the big one comes (the sacrifice).
// - After the dam the bar stays on screen in fights, empty. Pressing Q gives a shimmer that dies: he reaches for it and it isn't there.
// - It fills again, by itself, in the next dungeon when the threat is real (hurt down to half), and from then on in Act 1 it works
//   in dungeons only. (Any time, everywhere, comes early in Act 2.)
const SLIP30 = {want: false, press: false, dam: 0, damT: 0, onT: 0, fillT: 0, fizzCd: 0};   // dam: 0 none · 1 prompt · 2 forced · 3 done
window.addEventListener('keydown', e => { if ((e.code === 'KeyQ' || e.code === 'KeyC') && !e.repeat && !TITLE) SLIP30.press = true; }, true);
const slip30Dungeon = () => scene === 'dungeon' || scene === 'hear' || scene === 'hear2' || scene === 'under1';
const slip30Seen = () => SLIP30.dam >= 1 || !!story.slipSeen30;
const slip30Allowed = () => SLIP30.dam === 2 || (!!story.slip30 && slip30Dungeon());
const slip30Fight = () => scene === 'ambush' || (scene === 'wild' && !!SCENES.wild.fight) || slip30Dungeon();
function slip30Fizz() { if (SLIP30.fizzCd > 0) return; SLIP30.fizzCd = .8; slip.shimmer = Math.max(slip.shimmer, .3);
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; fx.push({k: 'star', x: hero.x + Math.cos(a) * 5, y: hero.y - 14 + Math.sin(a) * 4, vx: Math.cos(a) * 4, vy: -4, t: 0, max: .3, col: '180,160,230'}); } }
{ const s0 = slipStep; slipStep = function (rdt) {
  story.slip27 = true;                                  // the old spirit-wood entrance never fires now
  SLIP30.fizzCd = Math.max(0, SLIP30.fizzCd - rdt);
  if (SLIP30.press) { SLIP30.press = false;
    if (SLIP30.dam === 1) { SLIP30.dam = 2; SLIP30.onT = 0; slip.meter = 1; slip.lock = false; kcWant = null; }
    else if (SLIP30.dam === 2) { SLIP30.fizzCd = 0; slip30Fizz(); }   // it won't let go: a press just shivers
    else if (slip30Allowed() && slip.meter > .02) SLIP30.want = !SLIP30.want;
    else if (slip30Seen() && !cut && !convo) slip30Fizz(); }
  if (SLIP30.dam === 2) SLIP30.want = true; else if (!slip30Allowed()) SLIP30.want = false;
  keys.slip = SLIP30.want;
  if (story.slipSeen30 && !story.slip30) slip.meter = 0;    // empty until the next dungeon gives it back
  if (SLIP30.fillT > 0) { SLIP30.fillT = Math.max(0, SLIP30.fillT - rdt); slip.meter = Math.max(slip.meter, 1 - SLIP30.fillT / 1.6); slip.gain = .7; }
  if (SLIP30.dam === 2) { SLIP30.onT += rdt; slip.meter = Math.min(1, slip.meter + .17 * rdt); if (SLIP30.onT > 9) slip.meter = 0;
    if (hearts < 2) hearts = 2; }
  const r = s0(rdt);
  if (SLIP30.dam === 2 && slip.on) SLIP30.wasOn = true;
  if (SLIP30.dam === 2 && ((SLIP30.wasOn && !slip.on) || SLIP30.onT > 12)) { SLIP30.dam = 3; story.slipSeen30 = true; SLIP30.want = false; ambFinale(); }
  if (!slip.on && slip.lock) SLIP30.want = false;
  if (SLIP30.dam === 1) { SLIP30.damT += rdt; if (hearts < 2) hearts = 2;
    if (!cut && !convo) kcShow('Q', hero.x, hero.y - 34);
    if (SLIP30.damT > 14) { SLIP30.dam = 2; SLIP30.onT = 0; slip.meter = 1; slip.lock = false; }
    return [r[0] * .3, r[1] * .6]; }
  return r; }; }
// the dam: the prompt comes a little after the third wave breaks over them; the big one waits until the slip has run dry
{ const as0 = ambStep; ambStep = function (dt) {
  if (scene === 'ambush' && amb.stage === 3 && !amb.fin && !amb.alone && SLIP30.dam === 0 && amb.wt > 2.5 && !cut && !convo) { SLIP30.dam = 1; SLIP30.damT = 0; slip30Omen(); }
  return as0(dt); }; }
{ const af0 = ambFinale; ambFinale = function () { if (scene === 'ambush' && SLIP30.dam !== 3) return; return af0(); }; }
// the next dungeon gives it back, when it's dangerous
function slip30Refill() {
  if (story.slip30 || !story.slipSeen30 || !(scene === 'hear' || scene === 'hear2') || cut || convo) return;
  if (hearts > Math.ceil(HMAX / 2)) return;
  story.slip30 = true; SLIP30.fillT = 1.6; slip.lock = false; shakeT = Math.max(shakeT, .12);
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; fx.push({k: 'star', x: hero.x + Math.cos(a) * 14, y: hero.y - 12 + Math.sin(a) * 9, vx: -Math.cos(a) * 12, vy: -Math.sin(a) * 8, t: 0, max: .6, col: '214,196,255'}); }
  SLIP30.kcT = 5; }
{ let t30 = performance.now(); const sa0 = storyAfter; storyAfter = function (wdt) { const r = sa0(wdt); const n = performance.now(), rd = Math.min(.1, (n - t30) / 1000); t30 = n;
  try { slip30Refill(); if (SLIP30.kcT > 0) { SLIP30.kcT -= rd; if (!slip.on) kcShow('Q', hero.x, hero.y - 34); else SLIP30.kcT = 0; } } catch (e) { console.error(e); } return r; }; }
// the bar: hidden until the dam; after that it sits on screen in every fight (empty until it's given back)
{ const dm0 = drawSlipMeter; drawSlipMeter = function (x, y) { if (!slip30Seen()) return; return dm0(x, y); }; }
// (the fight HUD already carries the bar in every fight scene; nothing extra drawn here)
{ const kp0 = kcPlace; kcPlace = function () { if (SLIP30.dam === 1 || (SLIP30.kcT > 0 && !slip.on)) kcWant = {key: 'Q', x: hero.x, y: hero.y - 34, }; return kp0(); }; }
// old tips said "Hold Q": the slip is a toggle now, and it never explains itself
{ const t0 = tip; tip = function (id, html, dur) { if (id === 'slip') return; return t0(id, html, dur); }; }
window.__k30 = {ev: s => eval(s)};

// his rule (12 Dec): the big one is NOT the player's fault. It's seen coming on its own before the slip is ever pressed: the water
// goes still and bulges, the ground shivers, the pack falls back from the bank to make room. The slip only buys time.
function slip30Omen() { say('The trees go quiet. Something big is coming through them, and the pack backs off to make room.', 5);
  shakeT = Math.max(shakeT, .5);
  for (const q of spirits || []) if (q && q.state !== 'calm') { const dx = q.x - DAM.x, dy = q.y - DAM.y, d = Math.hypot(dx, dy) || 1; q.x += dx / d * 18; q.y += dy / d * 12; } }
