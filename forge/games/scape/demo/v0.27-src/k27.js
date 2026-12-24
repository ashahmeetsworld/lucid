// =====================================================================================================================
// v0.27 · HIS 9 DEC PLAYTHROUGH FIXES (k27.js, after k26). Loaded last, so every wrap here sits on top of the older files.
// 1. Dungeon Mode on the title menu (the menu step was rebuilt 11 Dec). 2. The shed nights (S1: he couldn't reach the night
// talk through the boards): the cot rests you till dark, the quest line says where and when. 3. The dam (his note): no snap back;
// the light goes, then the danger, and only while you're down on the bank. 4. Outland packs only at night (his rule).
// 5. Story text: scenic lines stay 3x as long, plot lines stay till Enter; Enter clears either. 6. The rooster: a quick-time moment.
// 7. The dream slip has an entrance (it comes to him in the spirit wood, the first time something swings at him).
// =====================================================================================================================
// ---- 1. Dungeon Mode (title menu, under Continue) ----------------------------------------------------------------------------------
{ const go27 = menuGo; menuGo = function (m) { if (m === 'dng') { if (typeof openDungeon === 'function') openDungeon(); return; } return go27(m); }; }

// ---- 2. the shed nights: rest till dark on the cot; clearer quest lines --------------------------------------------------------------
{ const L = INTERACT.shed17, i = L.findIndex(q => q.x === 114 && q.y === 124);
  if (i >= 0) { const cot = L[i];
    cot.label = () => shedNight() ? 'to sleep' : 'to rest till dark';
    cot.act = function () { if (shedNight()) return shedSleep(); rest27(); }; } }
function rest27() {   // the afternoon goes by on the cot; you wake at dusk with the lamps being lit
  const s = S17(); s.lastRest = {sc: 'shed17', x: 114, y: 126};
  runCut([
    {at: 0, fn: () => { talkClose(); sayEl && sayEl.classList.remove('on'); document.body.classList.add('carding'); }}, {at: 0, dur: 1.0, during: k => { cardDim = k; }},
    {at: 1.2, fn: () => { cardText = 'You lie back on the cot. The cat takes your feet. The light goes long through the boards.'; }},
    {at: 4.4, fn: () => { cardText = ''; hour = Math.max(hour, 18.6); hearts = HMAX; }},
    {at: 4.6, dur: 1.2, during: k => { cardDim = 1 - k; if (k > .5) document.body.classList.remove('carding'); }},
    {at: 6.0, fn: () => { cardDim = 0; document.body.classList.remove('carding'); saveGame('cot'); questSync();
      say(boardDue() ? 'Dusk. Through the back boards: the crackle of a small fire.' : 'Dusk. The lamplighters are coming round.', 3.4); }}]);
}
{ const q0 = questText; questText = function () { const S = story, s = (typeof S17 === 'function' && S.s17) ? S17() : null;
    if (s && s.shedOK && !S.ranger && !s.joinNext) {
      if (!s.boards) return shedNight() ? 'Somebody\'s fire, right under the back wall. The shed\'s loose board.' : 'Somebody\'s camped outside the back wall. Come dark, the shed.';
      if (s.boardHd === s.hd) return 'Sleep. The cot in the shed.';
      return shedNight() ? 'He\'s out by the back wall again. The loose board.' : 'He\'s still out there, by the back wall. Come dark, the shed.'; }
    return q0(); }; }
// the first haven morning is not "again"
{ const sv0 = say; say = function (text, dur) { if (text === 'Morning. Petals under the door again.' && (S17().hd || 0) <= 1) text = 'Morning. Petals under the door.'; return sv0(text, dur); }; }

// ---- 3. the dam (1.17-1.18): the signs, then the light goes, then the danger; it waits for you at the bank (no teleport) -------------
const DAM27 = {ready: false, said: false, saidAway: 0, fast: 0};
// every older dam trigger (the v0.13 'two throws' one too) goes through this gate: day 3 only starts at dusk, on the bank
{ const am0 = ambStart; ambStart = function () { const S = story;
    if (S.day === 3 && !S.ambush && !(DAM27.ready && hour >= 18.25 && (ambArena(hero.x, hero.y)))) return;
    return am0(); }; }
{ const ss0 = signStep; signStep = function (dt) {
    const S = story, s = S17();
    if (!(S.day === 3 && S.d3talk && !S.ambush && dogC.on && scene === 'wild') || cut || convo) return;
    if (!DAM27.ready) {   // the old ladder (sit or throws, time near the dam, two signs), minus its ambush call
      const a0 = ambStart; ambStart = () => { DAM27.ready = true; }; try { ss0(dt); } finally { ambStart = a0; }
      if (DAM27.ready && !DAM27.said) { DAM27.said = true; say('The afternoon goes long. The light turns gold, then grey.', 3.4); }
      return; }
    // the light goes quickly once the signs have come (about 40 s to dusk), wherever he is
    if (hour < 18.3) hour = Math.min(18.3, hour + dt * 0.28);
    const atBank = ambArena(hero.x, hero.y);
    if (hour >= 18.25 && atBank && free(hero.x, hero.y)) { ambStart(); return; }
    if (hour >= 18.25 && !atBank) { dogC.face = (AMB.x > dogC.x) ? 1 : -1;
      if ((DAM27.saidAway -= dt) <= 0) { DAM27.saidAway = 14; say('He won\'t settle. He keeps looking back down at the dam.', 3); } }
  }; }
{ const q0 = questText; questText = function () { const S = story; if (S.day === 3 && S.d3talk && !S.ambush && DAM27.ready) return hour >= 18.25 ? 'He keeps looking back at the dam.' : 'The light\'s going.'; return q0(); }; }

// ---- 4. outland packs: only at night (his rule 9 Dec). A pack already awake still finishes its fight ------------------------------
const pk27Night = () => chNight() > .45;
{ const ps0 = pk22Step; pk22Step = function (dt) { if (!PK22.cur && !pk27Night()) return; return ps0(dt); }; }
{ const pi0 = pk22Items; pk22Items = function (items_) { if (!PK22.cur && !pk27Night()) return; return pi0(items_); }; }

// ---- 5. story text: scenic lines 3x as long; plot lines stay till Enter; Enter clears either --------------------------------------
const PLOT27 = new Set([
  'That\'s the chores. Grandma will want to know.', 'Morning. Grandma is out in the yard.', 'He\'s off! Down the old road, east, after the light.',
  'He\'s through the gap in the stones. You can hear him barking in there.', 'He\'s at the big stone, up on his hind legs, whining.',
  'Morning. Still empty. Her token is on the table where she left it.', 'Morning. The house is still empty.', 'The Ranger joins you.',
  'A small mound by the kennel. His collar on the stick.', 'He barks back at you, then at the light. Come ON.', 'Dusk. Through the back boards: the crackle of a small fire.',
  'He won\'t settle. He keeps looking back down at the dam.', 'The dog is up and wagging. He is coming with you.', 'Morning. Out the gate, he said.',
  'Dark. The split in the floor\'s wider. A light, far down it.', 'First light. A tapping, over at the hall.']);
const SAY27 = {hold: false};
{ const st = document.createElement('style');
  st.textContent = '#say .k27{display:inline-block;margin-left:.6em;padding:0 .35em;border:1px solid rgba(255,243,220,.55);border-bottom-width:2px;border-radius:3px;font:600 .78em/1.35 "Pixelify Sans",sans-serif;opacity:.85;vertical-align:middle}';
  document.head.appendChild(st);
  const sv1 = say; say = function (text, dur = 4) {
    if (talk.on || (typeof convo !== 'undefined' && convo)) return sv1(text, dur);   // queued the old way; comes back through here
    const plot = PLOT27.has(text), fight = typeof FIGHTSC === 'object' && FIGHTSC.has(scene) && SCENES[scene] && SCENES[scene].fight;
    const d = plot && !fight ? 9999 : Math.min(14, Math.max(4.5, dur * 3));
    sv1(text, d); SAY27.hold = plot && !fight;
    if (SAY27.hold) { const k = document.createElement('span'); k.className = 'k27'; k.textContent = 'Enter'; sayEl.appendChild(k); } };
  addEventListener('keydown', e => { if (e.code !== 'Enter' || TITLE || e.repeat) return;
    if (sayEl.classList.contains('on') && !talk.on && !convo && !cut) { sayEl.classList.remove('on'); sayT = 0; SAY27.hold = false; } }); }

// ---- 6. the rooster (his note 9 Dec): a quick-time moment. He winds up; the world slows; Shift + "to dodge"; in time = done ----------
const QTE27 = {on: false, t: 0};
{ const st = document.createElement('style');
  st.textContent = '#kc .q27{display:none;font:600 clamp(13px,1.4vw,18px)/1 "Pixelify Sans",sans-serif;color:#fff3dc;text-shadow:0 2px 0 #1a0f0a,0 0 6px #1a0f0a;white-space:nowrap}#kc.qte27 .q27{display:inline}#kc.qte27{animation:qte27 .32s ease-in-out infinite alternate}@keyframes qte27{from{transform:translate(-50%,-100%) scale(1)}to{transform:translate(-50%,-100%) scale(1.12)}}';
  document.head.appendChild(st); const s = document.createElement('span'); s.className = 'q27'; s.textContent = 'to dodge'; kcEl.appendChild(s); }
{ const rs2 = rooStep; rooStep = function (dt) { const was = roo.st; rs2(dt);
    if (roo.st === 'puff' && was !== 'puff') { roo.t = Math.max(roo.t, 1.5); }   // a real wind-up you can read
    if (roo.st === 'puff' && hero.dodge && roo.t < .6) roo.early = true;   // the whole time the keycap shows counts as "in time"
    QTE27.on = scene === 'out' && !story.rooster && ((roo.st === 'puff' && roo.t < .6) || roo.st === 'dash') && !convo && !cut;
    if (QTE27.on) { kcWant = {key: 'Shift', x: hero.x, y: hero.y - 34}; vignette = Math.max(vignette, .22); }
    kcEl.classList.toggle('qte27', QTE27.on);
  }; }
// the slow-down: world and boy both at 30% while the moment is on (the dodge still works, the window is just readable)
{ const sl0 = slipStep; slipStep = function (rdt) { const r = sl0(rdt); if (QTE27.on || SLIP27.slow > 0) { const k = QTE27.on ? .3 : .35; return [r[0] * k, r[1] * Math.max(k, .6)]; } return r; }; }
// a miss gets a line that says what happened and that he'll come again
{ const rd0 = rooDone; rooDone = function () { QTE27.on = false; kcEl.classList.remove('qte27'); return rd0(); }; }

// ---- 7. the dream slip: not his until the spirit wood shows it to him ------------------------------------------------------------
const SLIP27 = {slow: 0, shown: false, kcT: 0};
const slipOK27 = () => !!(story.slip27 || story.dungeon1Done || story.ambush || story.dogGone);
{ const sl1 = slipStep; slipStep = function (rdt) { if (!slipOK27()) { keys.slip = false; slip.meter = 1; } return sl1(rdt); }; }
{ const dm0 = drawSlipMeter; drawSlipMeter = function (x, y) { if (!slipOK27()) return; return dm0(x, y); }; }
function slip27Step(rdt) {
  if (SLIP27.slow > 0) { SLIP27.slow -= rdt; slip.k = Math.max(slip.k, Math.min(1, SLIP27.slow)); if (SLIP27.slow <= 0) { SLIP27.kcT = 6; } }
  if (SLIP27.kcT > 0) { SLIP27.kcT -= rdt; if (!slip.on) kcShow('Q', hero.x, hero.y - 34, true); else SLIP27.kcT = 0; }
  if (story.slip27 || scene !== 'dungeon' || cut || convo) return;
  // the first time something winds up at him in the spirit wood, the world slows by itself, and stays slow a moment
  const s = spirits.find(q => (q.state === 'windup' || q.state === 'attack') && Math.hypot(q.x - hero.x, q.y - hero.y) < 70);
  if (!s) return;
  story.slip27 = true; SLIP27.slow = 2.4; slip.meter = 1;
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; fx.push({k: 'star', x: hero.x + Math.cos(a) * 12, y: hero.y - 12 + Math.sin(a) * 9, vx: Math.cos(a) * 14, vy: Math.sin(a) * 8 - 6, t: 0, max: .7, col: '214,196,255'}); }
  say('Everything slows. Like the half-second before you wake up. You could hold on to this.', 4);
}
{ let t27 = performance.now(); const sa0 = storyAfter; storyAfter = function (wdt) { const r = sa0(wdt); const n = performance.now(), rd = Math.min(.1, (n - t27) / 1000); t27 = n; try { slip27Step(rd); } catch (e) { console.error(e); } return r; }; }
window.__k27 = {ev: s => eval(s)};
// ---- 8. lag (measured 11 Dec): the poplar mile at night drew ~300 single-pixel rows per tree through a night filter, every frame
// (seconds per frame headless). Each poplar is now drawn once into a small cached image (per height, pattern and sway) and blitted.
const POP27 = new Map();
function pop27Img(sd, sw) { const key = (sd % 165) + ':' + sw; let c = POP27.get(key); if (c) return c;
  const h = 54 + (sd % 3) * 6, W = 24, H = h + 14, x = 12, y = H - 3; c = document.createElement('canvas'); c.width = W; c.height = H; const q = c.getContext('2d');
  q.fillStyle = 'rgba(20,14,40,.25)'; q.beginPath(); q.ellipse(x, y + 1, 9, 2.4, 0, 0, 7); q.fill();
  q.fillStyle = '#3a2418'; q.fillRect(x - 1, y - 8, 3, 9); q.fillStyle = '#6a4a30'; q.fillRect(x - 1, y - 8, 1, 8);
  const G = ['#1e3a22', '#2e5a2e', '#467a36', '#6a9a44', '#9ac05a'];
  for (let j = 0; j < h; j++) { const t = j / h, w = Math.round(Math.sin(Math.min(1, t * 1.15) * Math.PI) * 7 + 1), yy = y - 8 - j, ox = Math.round(sw * t);
    q.fillStyle = G[0]; q.fillRect(x - w - 1 + ox, yy, w * 2 + 3, 1); q.fillStyle = G[1]; q.fillRect(x - w + ox, yy, w * 2 + 1, 1);
    q.fillStyle = G[2]; q.fillRect(x - w + ox, yy, Math.max(1, w), 1);
    if ((j + sd) % 5 < 2) { q.fillStyle = G[3]; q.fillRect(x - w + 1 + ox, yy, Math.max(1, w - 2), 1); }
    if ((j * 7 + sd) % 11 === 0) { q.fillStyle = G[4]; q.fillRect(x - w + 2 + ox, yy, 2, 1); } }
  c.oy = y; POP27.set(key, c); return c; }
pop24Draw = nt24(function (p) { const [x, y, sd] = p, sw = Math.round(Math.sin(anim * .9 + sd) * 1), c = pop27Img(sd, sw); g.drawImage(c, Math.round(x) - 12, Math.round(y) - c.oy); });
// ---- 9. followers (his note 9 Dec: they spawn wrong, get stuck, float over things): a follower is never placed inside anything.
// Joining, catching up and scene changes all go through one check: if the spot isn't open, the nearest open spot beside the boy.
function free27Near(x, y) { if (free(x, y)) return [x, y];
  for (let r = 4; r <= 48; r += 4) for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2, nx = x + Math.cos(a) * r, ny = y + Math.sin(a) * r * .8; if (free(nx, ny)) return [nx, ny]; }
  return [hero.x, hero.y + 2]; }
function place27(o) { if (!o || cut || TITLE) return; if (typeof f14fight === 'function' && f14fight()) return; const [x, y] = free27Near(o.x, o.y); o.x = x; o.y = y; if ('tx' in o) { o.tx = x; o.ty = y; } }
{ const ap0 = addParty; addParty = function (id, quiet) { const r = ap0(id, quiet); const q = party.find(z => z.id === id); if (q) place27(q); return r; }; }
{ const pc0 = placeCompanions; placeCompanions = function (a) { const r = pc0(a); for (const q of party) place27(q); if (dogC.on) place27(dogC); return r; }; }
{ const fc0 = f14Catch; f14Catch = function (o) { const r = fc0(o); if (r) place27(o); return r; }; }
// inside something for more than a blink (0.12 s, was 0.35 s): out to the nearest open spot
{ const u0 = unstick26; unstick26 = function (o, dt) { if (o && !free(o.x, o.y)) o.in26 = Math.max(o.in26 || 0, .24); return u0(o, dt); }; }
// ---- 10. TEMP (his ask 9 Dec): "Jump to a story beat" on the title menu, so after an update he can start where he needs to be.
// Each beat is a real save taken by the story bot as it played through. Jumping keeps his own save safe: the first jump copies it
// aside, and "Back to my own save" puts it back. Remove before release.
const JUMP27 = __JUMPS__;
const MINE27 = 'scape.save.mine27', ACT27 = 'scape.jump27.active';
{ const st = document.createElement('style');
  st.textContent = '#jump27{position:fixed;inset:0;z-index:60;display:none;align-items:center;justify-content:center;background:rgba(10,8,16,.72)}#jump27.on{display:flex}' +
    '#jump27 .box{background:rgba(24,18,30,.94);border:2px solid rgba(243,230,207,.4);border-radius:10px;padding:18px 22px;max-height:86vh;overflow:auto;min-width:340px}' +
    '#jump27 h3{margin:0 0 4px;font:600 20px/1.2 "Pixelify Sans",sans-serif;color:#fff3dc}#jump27 p{margin:0 0 12px;font:500 13px/1.35 "Pixelify Sans",sans-serif;color:#cdbfa8}' +
    '#jump27 button{display:block;width:100%;text-align:left;margin:3px 0;padding:7px 10px;font:600 15px/1.2 "Pixelify Sans",sans-serif;color:#f3e6cf;background:transparent;border:1px solid transparent;border-radius:6px;cursor:pointer}' +
    '#jump27 button.sel{background:rgba(243,230,207,.14);border-color:rgba(243,230,207,.45)}#jump27 button.mine{color:#ffd36b}';
  document.head.appendChild(st); }
const jump27 = {el: null, saved: null, i0: 0};
function jump27Open() {
  let el = jump27.el; if (!el) { el = jump27.el = document.createElement('div'); el.id = 'jump27'; document.body.appendChild(el); }
  const mine = (() => { try { return !!localStorage.getItem(MINE27) && !!localStorage.getItem(ACT27); } catch (e) { return false; } })();
  el.innerHTML = '<div class="box"><h3>Jump to a story beat</h3><p>For testing. Your own save is kept aside and comes back with "Back to my own save".</p></div>';
  const box = el.firstChild, btns = [];
  const add = (m, txt, cls) => { const b = document.createElement('button'); b.dataset.m = m; b.textContent = txt; if (cls) b.className = cls; box.appendChild(b); btns.push(b);
    b.addEventListener('click', () => { menuI = btns.indexOf(b); menuGo(m); }); b.addEventListener('mouseenter', () => { menuI = btns.indexOf(b); menuSync(); }); };
  if (mine) add('jmine', 'Back to my own save', 'mine');
  JUMP27.forEach((j, k) => add('j' + k, j[1]));
  add('jback', 'Back');
  jump27.saved = MENU.splice(0, MENU.length, ...btns); jump27.i0 = menuI; menuI = 0; el.classList.add('on'); menuSync();
}
function jump27Close() { if (!jump27.saved) return; MENU.splice(0, MENU.length, ...jump27.saved); jump27.saved = null; jump27.el.classList.remove('on'); menuI = jump27.i0; menuSync(); }
{ const go28 = menuGo; menuGo = function (m) {
    if (m === 'jump') return jump27Open();
    if (m === 'jback') return jump27Close();
    if (m === 'jmine') { try { localStorage.setItem(SAVE_KEY, localStorage.getItem(MINE27)); localStorage.removeItem(MINE27); localStorage.removeItem(ACT27); } catch (e) {} jump27Close(); return go28('cont'); }
    if (/^j\d+$/.test(m)) { const j = JUMP27[+m.slice(1)]; if (!j) return;
      try { if (!localStorage.getItem(ACT27)) { const cur = localStorage.getItem(SAVE_KEY); if (cur) localStorage.setItem(MINE27, cur); localStorage.setItem(ACT27, '1'); }
        localStorage.setItem(SAVE_KEY, j[2]); } catch (e) {}
      jump27Close(); return go28('cont'); }
    return go28(m); }; }
// the title's own key handler keeps working on the beat list (it walks MENU); keep the Continue lookup safe while the list is up
{ const ms0 = menuSync; menuSync = function () { if (jump27.saved) { MENU.forEach((b, i) => b.classList.toggle('sel', i === menuI)); const b = MENU[menuI]; if (b) b.scrollIntoView({block: 'nearest'}); return; } return ms0(); }; }
