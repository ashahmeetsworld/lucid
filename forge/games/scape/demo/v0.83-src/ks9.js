
// ks9.js: two asks from Ashah, 25 Dec. (1) 2:47pm: the glint on what wants him next goes all game, so you know when to go up to something for the plot.
// (2) 2:16pm and 2:19pm: teach Shift. The rooster chase shows running as a short scene, then hands it over; the first dungeon asks for the dodge with the keycap.

// ---- 1. the glint. Whatever the plot is waiting on catches the light (star85, from ks6). Two sources: the things he can press Enter on that only exist for the story
// (their own "when" says so, so a moved spot is followed by itself), and the people and places in at88(). Never drawn while his own Enter sign is up, in a scene or a fight.
const PLOT88 = new Set(['to eat', 'to give the jam', 'to pick up the feed', 'to take one thing', 'to look in the shed', 'to go to him', 'to grab the dog', 'to scoop it up', 'to let it go', 'to sit till dark', 'to take it', 'to lift it', 'to grab her', 'to stand on it', 'to call it', 'to push', 'to turn it round',
  'to take a door', 'to jam it in', 'to read it', 'to light it', 'to pull it out', 'to fetch her', 'to go down', 'to wait with him', 'to take his sleeve', 'to pull', 'to look at the nails', 'to empty it', 'to sit with him', "to see what he's looking at", 'to have a go', 'to go over', 'to turn your lamp down',
  'to pull the ivy off', 'to buy three buns', 'to give her yours', 'to try it', 'to go through', 'to stand in the gap', 'to pass it on', 'to hold the paper out', 'to sit with them', 'to go aboard', 'to hold the lamp out', 'to pick it up', 'to stand with her', 'to look back']);
const v88 = q => typeof q === 'function' ? q() : q;
// labels the story shares with things that are only there to look at: these need a second yes
const SURE88 = {'to eat': () => scene === 'house', 'to read it': q => q.x === NOTE38[0] && s8() === 3, 'to go down': () => scene !== 'wild' || s13() >= 2 && !r5().done13 || has7() && s19_() === 2, 'to sit with him': () => scene === 'cottage', 'to call it': () => ep7s() === 1, 'to try it': () => scene !== 'cellar7' || s19_() === 3, 'to look back': () => !rr8().done21};
const ALSO88 = {'to rest': () => scene === 'house' && !!story.sawEmpty && !story.called, 'to lie down': () => scene === 'cottage' && ep14On(), 'to knock': q => ep6On() && X38.ph === 'B' || q.pri39 && s12() === 1, 'to go in': q => q.x === 1074, 'to go': () => ep17On() && s17_() === 3, 'to look out': q => q.pri39 && ep17On() && n17() >= 3 && s17_() < 3,
  'to sleep': q => q.pri39 && ep11On(), 'to sit': q => q.x === 706, 'to sit a while': () => act38() && (ep7On() && ep7s() === 4 || ep6On() && !!r3().shoot),
  'to look': q => q.x === LOAF37[0] && q.y === LOAF37[1] + 4 && !e37().done5 || q.x === BED38[0] && ep6On() || q.x === DOOR18[0] && ep18On() && s18_() === 3 || ep16On() && s16() === 2 && scene === 'wild' && q.x > 3900 && q.x < 4450 && q.y > 1300 && q.y < 1600 || q.pri39 && ep17On() && scene === 'wild' && !(rr7().p17 || {})[PAN17.findIndex(p => p[0] === q.x)] && PAN17.some(p => p[0] === q.x)};
const over88 = f => [f.x, f.y - 36], npc88 = id => { const n = NPCS.find(q => q.id === id); return n ? [over88(n)] : []; };
// people and places without a story-only prompt of their own
function at88() { const S = story, s = S.s17 ? S17() : null, P = []; if (!s) return P;
  if (!S.dogGone) { const kennel = [dogS.x, dogS.y - 22], g_ = over88(gran);
    if (scene === 'house' && !(S.day === 1 && !S.talkedGran) && (S.day === 2 && !S.eggs || S.day === 3 && !S.d3am)) return [[160, 134]];
    if (scene === 'out') { const lampT = lamp1St() === 'hook' && lamp1Sent();
      if (S.day === 1) { if (!S.talkedGran || choresLeft() <= 0 && !S.jam) return [g_]; return S.jam && !S.jamDone && !lampT && !S.hasDog ? [kennel] : P; }
      if (S.day === 2) { if (!S.eggs || S.dungeon1Done && !S.home2) return [g_]; return !S.home2 && !S.hasDog && !S.dogFire && !lampT ? [kennel] : P; }
      if (!S.d3am || (S.d3s31 || 0) === 2 || !S.d3talk && hour >= 16.5) return [g_]; return !S.hasDog && !S.ambush ? [kennel] : P; }
    if (scene === 'wild' && S.day === 1 && S.jam && !S.jamDone) return [over88(busW)];
    if (scene === 'haven' && S.day === 2 && S.eggs && !S.haven1) return npc88('vendor');
    return P; }
  if (scene === 'out') return S.called && lamp1St() !== 'hand' ? [[LAMP1.hook[0] + 3, LAMP1.hook[1] - 2]] : P;
  if (!S.called) return P;
  if (act37() || act38()) { const e = e37();
    if (ep4On()) { if (scene === 'haven') { if (!e.told) return P; if ((e.crack || 0) < 2) { for (const id of ['vendor', 'sitter', 'sweeper']) if (!(e.asks || {})[id]) P.push(...npc88(id)); if (!e.hands && btn32.x > 0 && btn32.scene === 'haven') P.push(over88(btn32)); } return P; }
      if (scene === 'wild') return !e.told || (e.crack || 0) < 3 ? [[919, 2850]] : !e.board && typeof fnd37a !== 'undefined' ? [over88(fnd37a)] : P; return P; }
    if (scene !== 'wild') return P;
    if (ep5On()) { if (!e.shut) return [[919, 2850]]; if (!metAll5()) { for (const k in FOLK5) if (!(e.met || {})[k]) P.push(over88(FOLK5[k])); return P; }
      if (night5()) { if (e.got && inside5() || !e.run && e.looked === undefined && !inside5()) return [[GAP37.x, GAP37.y - 14]]; if (!inside5()) return e.got ? [[CAMP37.x, CAMP37.y - 26]] : [[GAP37.x, GAP37.y - 14]]; if (!e.run) return [over88(trader37)]; } return P; }
    if (ep6On() && !X38.ph && (r3().s6 || 0) < 2) { const q = CUT38[r3().s6 || 0]; return q ? [[q[0], q[1] - 20]] : P; }
    if (ep7On()) { if (ep7s() === 0) return [over88(F38.drov)]; return P; }
    if (ep8On() && s8() === 4) return [over88(F38.trad)]; return P; }
  if (scene === 'cottage' || !has4()) return P;
  if (ep13On() && inYard40() && s13() === 6) return [[DOOR40[0], DOOR40[1] - 20]];
  if (scene === 'wild' && has6()) { if (ep14On()) return s14() === 0 ? [over88(F6.host6)] : s14() === 2 ? [[GL16[0], GL16[1] - 20]] : s14() === 3 ? [[3999, 1076]] : P;
    if (ep16On()) return s16() === 1 ? [[GL16[0], GL16[1] - 20]] : P; if (ep17On()) return s17_() === 0 && F6.old6.x > 0 ? [over88(F6.old6)] : P;
    if (typeof port8 === 'function' && port8()) { const r = rr8(), z = s20_(); if (z === 1) return [over88((r.seen || {}).hand ? F6.paper8 : F6.hand8)]; if (z === 2) return Xt8.ask == null ? PG8.map(([x]) => [x, 3506]) : [over88(F6.paper8)]; return P; } }
  if (scene === 'wild' && ep12On() && !at40() && (s12() === 0 || s12() === 1 && X40.tail.length)) return [[770, 276]];
  if (scene === 'wild' && has7() && ep18On()) return s18_() < 1 ? [[4410, 664]] : s18_() === 4 ? [[3999, 1076]] : P;
  if (scene === 'wild' && has7() && !!rr7().done18 && !rr7().done19 && s19_() === 0 && Xt7.pin.witch) return [over88(Xt7.pin.witch)];
  if (scene === 'hollow7' && has7() && rr7().done19 && !has8()) return [[738, 184]];   // the road on to the sea
  if (scene === 'hollow7' && s19_() >= 7 && !rr7().done19) return rr7().sat19 ? [[700, 168]] : P;
  if (scene === 'road7') return NICH7.filter((q, i) => i > 0 && !(rr7().nl || {})[i]).map(([x, y]) => [x, y - 6]);
  if (scene === 'hollow7' && s19_() < 7 && F6.maker7.x > 0) return [over88(F6.maker7)];
  return P; }
const GL88 = {P: [], t: 0};
function find88() { const P = []; for (const q of INTERACT[scene] || []) { if (q.when && !q.when()) continue; const l = v88(q.label), a = ALSO88[l]; if (!a && !PLOT88.has(l) || l === 'to look' && q.when === undefined) continue; if (a && !a(q) || !a && SURE88[l] && !SURE88[l](q)) continue;
    const b = v88(q.badge), x = v88(q.x), y = v88(q.y); if (!b || x < -90) continue; P.push(q.six || /him|her|you/.test(l) && y - b[1] < 60 ? [b[0], b[1] + 2] : [b[0], (b[1] + y) / 2]); }
  try { P.push(...at88()); } catch (e) { if (!GL88.warned) { GL88.warned = 1; console.warn('glint', e.message); } } return P; }
const busy88 = () => TITLE || cut || convo || talk.on || pending || CARRY.on || X39.busy || cardDim > .01 || blackout > .01 || FIGHTSC.has(scene) || !!PK22.cur || CHASE88.on;
// by day the ranch glint gets lost on bright grass, so out here it stays lit longer and carries a thin dark edge
const GLOW88 = (() => { const c = document.createElement('canvas'); c.width = c.height = 28; const q = c.getContext('2d'), r = q.createRadialGradient(14, 14, 0, 14, 14, 14); r.addColorStop(0, 'rgba(255,232,160,1)'); r.addColorStop(1, 'rgba(255,232,160,0)'); q.fillStyle = r; q.fillRect(0, 0, 28, 28); return c; })();   // painted once: a gradient per glint per frame cost time at the camp
function star88(x, y, ph) { const u = ((anim + ph) % 2.1) / 1.5; if (u > 1) return; const s = Math.sin(u * Math.PI), r = Math.round(1 + s * 5), day = hour > 6 && hour < 18.5; x = Math.round(x); y = Math.round(y); if (GLOW88) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = .5 * s; g.drawImage(GLOW88, x - 14, y - 14); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; }
  if (day) { g.globalAlpha = .42 * s; g.fillStyle = '#3a2a14'; g.fillRect(x - r - 1, y - 1, r * 2 + 3, 3); g.fillRect(x - 1, y - r - 1, 3, r * 2 + 3); g.fillRect(x - 2, y - 2, 5, 5); } g.globalAlpha = Math.min(1, s * 1.6); g.fillStyle = '#fff0b8'; g.fillRect(x - r, y, r * 2 + 1, 1); g.fillRect(x, y - r, 1, r * 2 + 1); g.fillStyle = '#ffffff'; g.fillRect(x - 1, y - 1, 3, 3); g.globalAlpha = 1; }
// his Enter sign only quiets the glint it stands on: with friends about there is nearly always somebody to talk to
function stars88() { const [cx, cy] = GL88.cam, n = GL88.near; g.setTransform(1, 0, 0, 1, -cx, -cy); GL88.P.forEach(([x, y], i) => { if (x > cx - 8 && x < cx + W + 8 && y > cy - 8 && y < cy + H + 8 && !(n && Math.abs(x - n[0]) < 34 && y < n[1] + 20 && y > n[1] - 80)) star88(x, y, i * .75); }); g.setTransform(1, 0, 0, 1, 0, 0); }
{ const d0 = draw; draw = function (...a) { GL88.late = false; const r = d0(...a); if (GL88.late) stars88(); return r; }; }   // the lamp-lighting nights put their dark on last, so there the glint goes over it
{ const b0 = bubble; bubble = function (d, cx, cy) { b0(CHASE88.on ? null : d, cx, cy); if (busy88()) return; if (anim < GL88.t - 1 || anim > GL88.t) { GL88.P = find88(); GL88.t = anim + .25; } const n = d && d.label ? [v88(d.x), v88(d.y)] : null; GL88.near = n; GL88.cam = [cx, cy]; GL88.late = scene === 'wild' && has6() && (ep14On() || ep15On()); if (!GL88.late) stars88(); }; }

// ---- 2a. the rooster: he goes for the boy, the boy runs, and the keycap shows what running is. Then the keys are the player's.
const CHASE88 = {on: false, st: '', ran: 0, pk: 0, cool: 0, back: 0, tag: ''};
const off88 = () => { const C = CHASE88; if (C.on) { C.on = false; roo.st = 'idle'; roo.t = 1; } C.st = ''; C.tag = ''; C.back = 0; };
{ const l0 = loadGame; loadGame = function (...a) { off88(); return l0(...a); }; const n0 = newGame; newGame = function (...a) { off88(); return n0(...a); }; }
const roo88 = () => { const S = story; return scene === 'out' && S.day === 1 && S.talkedGran && items.has('feed') && !S.rooster && !S.hens; };
function pathPt88(P, k) { if (P.length < 2) return P[0]; const n = P.length - 1, i = Math.min(n - 1, Math.floor(k * n)), u = k * n - i; return [P[i][0] + (P[i + 1][0] - P[i][0]) * u, P[i][1] + (P[i + 1][1] - P[i][1]) * u]; }
function show88() { const C = CHASE88, x0 = hero.x, y0 = hero.y; C.on = true; C.st = 'show'; C.ran = 0; C.pk = 0; C.cool = 0; C.tag = ''; hero.moving = false; hero.dodge = null; hero.z = 0; roo.face = x0 > roo.x ? 1 : -1; hero.dir = dir8(roo.x - x0, roo.y - y0); roo.st = 'puff'; roo.t = 9;
  // the way he runs: flood the open ground from where he stands, and take a long clear way that ends well away from the rooster
  const G = 6, key = (a, b) => a * 1000 + b, D0 = Math.hypot(x0 - roo.x, y0 - roo.y); let P = [[x0, y0]];
  for (const keep of [D0 - 8, D0 - 26, 14]) { const seen = new Map([[key(0, 0), null]]), Q = [[0, 0, 0]]; let end = [0, 0], best = -1;
    for (let h = 0; h < Q.length; h++) { const [a, b, n] = Q[h], X0 = x0 + a * G, Y0 = y0 + b * G, sc = n; if (n <= 22 && sc > best) { best = sc; end = [a, b]; } if (n >= 22) continue;
      for (const [c, d] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const A = a + c, B = b + d, k = key(A, B), X = x0 + A * G, Y = y0 + B * G; if (seen.has(k) || X < 60 || X > 400 || Y < 126 || Y > 255 || !free(X, Y) || !free((X + X0) / 2, (Y + Y0) / 2) || Math.hypot(X - roo.x, Y - roo.y) < keep) continue; seen.set(k, [a, b]); Q.push([A, B, n + 1]); } }
    P = []; for (let c = end; c; c = seen.get(key(...c))) P.unshift([x0 + c[0] * G, y0 + c[1] * G]); if (P.length > 13) break; }
  const T = Math.max(.6, (P.length - 1) * 7 / 66); say('The rooster puffs himself up and scrapes the dirt. He\'s about to charge you.', 1.9);
  runCut([{at: 1.9, fn: () => { sayT = 0; SAY27.hold = false; sayEl.classList.remove('on'); v17Audio('dust'); roo.st = 'dash'; roo.t = 99; roo.vx = 0; C.tag = 'run'; for (let i = 0; i < 6; i++) puff(roo.x, roo.y, (Math.random() - .5) * 30, -8, 'rgba(206,190,150,A)', 0, 0, .5, 1); }},
    {at: 2.1, dur: T, during: k => { const [x, y] = pathPt88(P, k), dx = x - hero.x, dy = y - hero.y; if (Math.hypot(dx, dy) > .2) hero.dir = dir8(dx, dy); hero.x = x; hero.y = y; hero.moving = k < 1; hero.walk += .2; if (Math.random() < .3) puff(hero.x, hero.y, (Math.random() - .5) * 14, -6, 'rgba(206,190,150,A)', 0, 0, .35, 1);
      const b = pathPt88(P, Math.max(0, k - 20 / (T * 66))); roo.x += (b[0] - roo.x) * .25; roo.y += (b[1] - roo.y) * .25; roo.face = dx >= 0 ? 1 : -1; roo.bob += .3; }},
    {at: 2.2 + T, fn: () => { hero.moving = false; roo.st = 'puff'; roo.t = 9; hero.dir = dir8(roo.x - hero.x, roo.y - hero.y); }}, {at: 3 + T, fn: () => { C.st = 'go'; C.cool = 1.1; roo.st = 'dash'; roo.t = 99; }}]); }
function end88() { const C = CHASE88; C.on = false; C.st = ''; C.tag = ''; for (let i = 0; i < 8; i++) puff(roo.x, roo.y - 4, (Math.random() - .5) * 40, -10 - Math.random() * 14, 'rgba(240,220,170,A)', 0, 0, .6, 1); rooDone(); }
{ const r0 = rooStep; rooStep = function (dt) { const C = CHASE88;
    if (C.on && !roo88()) { C.on = false; C.st = ''; C.tag = ''; roo.st = 'back'; roo.t = 1; }
    if (!C.on) { if (roo88() && bagNudge < 3.5 && !cut && !convo && !pending && Math.hypot(hero.x - CHORE.hens[0], hero.y - CHORE.hens[1]) < 62) show88(); else { if (!roo88()) return r0(dt); roo.bob += dt * 10; if (roo.st === 'back') { roo.t -= dt; rooWalk(roo.hx, roo.hy, 40, dt); if (roo.t <= 0) { roo.st = 'idle'; roo.t = 2; } return; } return r0(dt); } }
    QTE27.on = false; if (C.st !== 'go' || cut || convo) return; roo.bob += dt * 14; roo.peck = Math.max(0, roo.peck - dt);
    const run = keys.run && hero.moving, d = Math.hypot(hero.x - roo.x, (hero.y - roo.y) * 1.3); C.tag = run ? 'on' : 'run'; if (run) C.ran += dt; C.cool -= dt;
    if (C.ran > 1.8) return end88();
    if (C.cool > 0) { roo.st = 'puff'; if (C.back > 0 && d < 46) { C.back -= dt; rooWalk(roo.x + (roo.x - hero.x), roo.y + (roo.y - hero.y), 60, dt); roo.face = hero.x > roo.x ? 1 : -1; } return; } roo.st = 'dash'; roo.t = 99; if (d > 7) rooWalk(hero.x, hero.y, run ? 58 : 54, dt);
    if (d < 9 && !hero.dodge && !(hero.inv > 0)) { const a = Math.atan2(hero.y - roo.y, hero.x - roo.x), bx = hero.x + Math.cos(a) * 8, by = hero.y + Math.sin(a) * 6; if (free(bx, by)) { hero.x = bx; hero.y = by; } hero.inv = .5; shakeT = .08; roo.peck = .3; C.cool = 1.9; C.back = .7; C.pk++; v17Audio('dust');
      for (let i = 0; i < 6; i++) puff(hero.x, hero.y - 6, (Math.random() - .5) * 40, -10 - Math.random() * 20, 'rgba(240,220,170,A)', 0, 0, .5, 1); if (C.pk >= 6) end88(); } }; }

// ---- 2b. the first dungeon: the first few times something winds up at him, the world slows and the keycap asks for the dodge. After three good ones it stops asking.
const DG88 = {on: false, s: null, n: 0};
const learn88 = () => scene === 'dungeon' && !story.dungeon1Done && (story.dg88 || 0) < 3 && DG88.n < 8;
{ const sa0 = storyAfter; storyAfter = function (dt) { const D = DG88; if (!learn88() || cut || convo || hero.down) { D.on = false; D.s = null; return sa0(dt); }
    if (D.on && (hero.dodge || !D.s || !['windup', 'attack'].includes(D.s.state))) { if (hero.dodge) story.dg88 = (story.dg88 || 0) + 1; D.on = false; D.last = D.s; D.s = null; D.gap = anim + .8; }
    if (!D.on && !hero.dodge && !(anim < D.gap && D.gap - anim < 2)) { const s = spirits.find(q => q.state === 'windup' && q.t < .42 && Math.hypot(q.x - hero.x, q.y - hero.y) < 64); if (s) { D.on = true; D.s = s; D.n++; } }
    return sa0(dt); }; }
{ const sl0 = slipStep; slipStep = function (rdt) { const r = sl0(rdt); return DG88.on ? [r[0] * .22, r[1] * .7] : r; }; }
// the dream slip's own first moment waits until he's dodged twice, so the two never land together
{ const s0 = slip27Step; slip27Step = function (rdt) { if (learn88() && !story.slip27 && (story.dg88 || 0) < 2 && !(SLIP27.slow > 0) && !(SLIP27.kcT > 0)) return; return s0(rdt); }; }
// the keycap itself: in the rooster's scene it shows through the cut, pressed in while he runs
{ const kp0 = kcPlace, word = kcEl.querySelector('.q27'); kcPlace = function () { const C = CHASE88, D = DG88.on; const c = C.on && C.tag && !TITLE;
    if (D) kcWant = {key: 'Shift', x: hero.x, y: hero.y - 34}; if (c) kcWant = {key: 'Shift', x: hero.x, y: hero.y - 36}; if (c && cut) { const k = cut; cut = null; try { kp0(); } finally { cut = k; } } else kp0();
    if (word) word.textContent = c ? 'hold to run' : 'to dodge'; kcEl.classList.toggle('qte27', !!(c || D || QTE27.on)); kcEl.classList.toggle('down88', !!(c && (cut || C.tag === 'on'))); }; 
  const st = document.createElement('style'); st.textContent = '#kc.down88 b{transform:translateY(3px);background:#ffd880;box-shadow:inset 0 -1px 0 #c8b490,0 1px 0 #1a0f0a}#kc.down88.qte27{animation:none}'; document.head.appendChild(st); }
