// =====================================================================================================================
// v0.22 · OUTLAND PACKS (o22.js). His calls (8 Dec): outland foes come in packs, in patches, sparse early and denser further
// out; plentiful but weak (a couple of hits); avoidable (go round them, or run); no guard dance; they die by floating up and
// fading. On the danger alert the party breaks off and fights on its own, then falls back in line. The crew can get hurt,
// for real: a downed Ranger sits it out, and after the fight everyone limps (no running) till a proper rest.
// The fight happens in the open world: the 'wild' scene turns into a fight scene while a pack is awake (FIGHTSC + fight flag).
// =====================================================================================================================
// ---- v0.33 · the Act 1 creature kit (dungeons-v1): pixel grids drawn from his pins, shared by o22, k34 and k44 -------------------
//   hunt (n39 + n28 grin) · shy (n28 teal hood + n22) · moth (n21) · steam (n28 scream) · coat (n28 drape) · pip (n30) · moss (n40)
const SPX22 = {"S":{"hunt":[["...K.K.K.......K.K.K...","...K.K.K.......K.K.K...","...KKKKK..KKK..KKKKK...","....KKK..KKKKK..KKK....",".K...K...KKKKK...K.....",".....KK.KKKKKKK.KK.....","......KKKKKKKKKKK......",".......KKKRRRKKKD......","..K.K..KKRAAARKKD.K.K..","..K.K..KKRAPARKK..K.K..","..KKKKKKKRAAARKKKKKKK..","...KKK.KKKRRRKKK.KKK...",".......KKKKKKKKKD......",".......KKKRRRKKK....K..",".......KKRAAARKKD......",".......KKRAPARKK.......",".......KKRAAARKKD......",".......KKKRRRKKK.......","......KKKKKKKKKKK......",".....KK.KKKKKKK.KK.....","....KK...KKDKK...KK....","...KK....KK.KK....KK...","..KKKK..K.....K..KKKK..","..K.K.K.........K.K.K..","...........K...........",".........K............."],[".......K.......K.......","...K.K.K.......K.K.K...","...K.K.K..KKK..K.K.K...","...KKKK..KKKKK..KKKK...","....KKK..KKKKK..KKK....",".K...KK.KKKKKKK.KK.....","......KKKKKKKKKKK......","..K.K..KKKRRRKKKD.K.K..","..K.K..KKRAAARKKD.K.K..","..KKKKKKKRAPARKK.KKKK..","...KKK.KKRAAARKKKKKK...",".......KKKRRRKKK.......",".......KKKKKKKKKD......",".......KKKRRRKKK....K..",".......KKRAAARKKD......",".......KKRAPARKK.......",".......KKRAAARKKD......",".......KKKRRRKKK.......","......KKKKKKKKKKK......","....KKK.KKKKKKK.KKK....","...KK....KKDKK....KK...","..KKKK...KK.KK...KKKK..","..K.K.K.K.....K.K.K.K..",".......................","...........K...........",".........K............."],["...K.K.K.......K.K.K...","...K.K.K.......K.K.K...","...KKKKK..KKK..KKKKK...","....KKK..KKKKK..KKK....",".K...K...KKKKK...K.....",".....KK.KKKKKKK.KK.....","......KKKKKKKKKKK......",".......KKKKKKKKKD......","..K.K..KKRRRRRKKD.K.K..","..K.K..KKRAPARKK..K.K..","..KKKKKKKRAAARKKKKKKK..","...KKK.KKKRRRKKK.KKK...",".......KKKKKKKKKD......",".......KKKKKKKKK....K..",".......KKRRRRRKKD......",".......KKRAPARKK.......",".......KKRAAARKKD......",".......KKKRRRKKK.......","......KKWKWKWKWKK......",".....KK.KWKWKWK.KK.....","....KK...KKDKK...KK....","...KK....KK.KK....KK...","..KKKK..K.....K..KKKK..","..K.K.K.........K.K.K..","...........K...........",".........K............."]],"shy":[[".....HHHH.....","....HLLLLH....","...HLLWLLLH...","...HLDDDDLLH..","..HLDDDDDDLH..","..HLDcDDcDLH..","..HLDDDDDDLH..","..HLLDDDDLLH..","..HLLLLLLLLH..",".HLLLLWLLLLH..",".HLLLLWLLLLLH.",".HLLLWLLLLLLH.","HLLLLWLLLLLLH.","HLLLLLLLLLLLH.","HLLWLLLLLLMLH.",".HLLLLLLLMMH..","..HLLLLLMMH...","..HLLLLMMH....","...HLLMMH.....","...HLMMH......","....HMH.......",".....H........"],[".....HHHH.....","....HLLLLH....","...HLLWLLLH...","...HLDDDDLLH..","..HLDDDDDDLH..","..HLDcDDcDLH..","..HLDDDDDDLH..","..HLLDDDDLLH..","..HLLLLLLLLH..",".HLLLLWLLLLH..",".HLLLLWLLLLLH.",".HLLLWLLLLLLH.","HLLLLWLLLLLLH.","HLLLLLLLLLLLH.",".HLLWLLLLLLMLH","..HLLLLLLLMMH.","...HLLLLLMMH..","...HLLLLMMH...",".....HLLMMH...",".....HLMMH....","......HMH.....",".......H......"],[".....HHHH.....","....HLLLLH....","...HLLWLLLH...","...HLDDDDLLH..","..HLDDDDDDLH..","..HLDcDDcDLH..","..HLDDDDDDLH..","..HLLDDDDLLH..","..HLLLLLLLLH..",".HLLLLWLLLLH..",".HLLLLWLLLLLH.",".HLLLWLLLLLLH.","HLLLLWLLLLLLH.","HLLLLLLLLLLLH.","LLWLLLLLLMLH..","HLLLLLLLMMH...",".HLLLLLMMH....",".HLLLLMMH.....",".HLLMMH.......",".HLMMH........","..HMH.........","...H.........."]],"moth":[["..K.......K..","...K.....K...","KK..KKKKK..KK","KWK.KWWWK.KWK","KWWKKWKWKKWWK","KWWWKWEWKWWWK","KWWWKKKKKWWWK",".KWWWK.KWWWK.",".KWWK.K.KWWK.","..KK.K.K.KK..",".....K.K....."],["..K.......K..","...K.....K...","....KKKKK....","...KWWWWWK...","..KWWKWKWWK..","..KWWKEKWWK..","..KWWKKKWWK..","...KWWKWWK...","....KKKKK....",".....K.K.....","....K...K...."]],"steam":[[".....WWWWW.....","....WLLLLLW....","...WLLLLLLLW...","...WLDDLDDLW...","...WLDDLDDLW...","...WLLLLLLLW...","...WLLLDLLLW...","...WLLDDDLLW...","..WWLLDDDLLWW..",".WLLLLDDDLLLLW.","WLLWLLLDLLLWLLW","WLWWLLLLLLLWWLW","WLLWLMLLLMLWLLW",".WLWLMLLLMLWLW.",".W.WLLMLMLLW.W.","...WLLLMLLLW...","...WLM.LMLW....","...W.L.L.LW....","....M..L..M....","...M...M...M...","......M........"],[".....WWWWW.....","....WLLLLLW....","...WLLLLLLLW...","...WLDDLDDLW...","...WLDDLDDLW...","...WLLLLLLLW...","...WLLLDLLLW...","...WLLDDDLLW...","..WWLLDDDLLWW..",".WLLLLDDDLLLLW.","WLLWLLLDLLLWLLW","WLWWLLLLLLLWWLW","WLLWLMLLLMLWLLW",".WLWLMLLLMLWLW.","..W.WLLMLMLLW.W","....WLLLMLLLW..","....WLM.LMLW...","....W.L.L.LW...","......M..L..M..",".....M...M...M.","........M......"],[".....WWWWW.....","....WLLLLLW....","...WLLLLLLLW...","...WLDDLDDLW...","...WLDDLDDLW...","...WLLDDDLLW...","...WLDDDDDLW...","...WLDDDDDLW...","..WWLDDDDDLWW..",".WLLLLDDDLLLLW.","WLLWLLLDLLLWLLW","WLWWLLLLLLLWWLW","WLLWLMLLLMLWLLW",".WLWLMLLLMLWLW.",".W.WLLMLMLLW.W.","...WLLLMLLLW...","...WLM.LMLW....","...W.L.L.LW....","....M..L..M....","...M...M...M...","......M........"]],"coat":[[".P......PPPP......P.",".PP...PPLLLLPP...PP.",".PLP.PLLDDDDLLP.PLP.",".PLLPLDDDDDDDDLPLLP.",".PLLLDDDDYDDDDDLLLP.",".PLLDDDDDDDDDDDDLLP.",".PLLDDDDDDDDDDDDLLP.",".PLBDDDDDDDDDDDDDLP.",".PLLDDDDDDDDDDDDDLP.",".PLLDDDDDDDDDDDDLLP.",".PLBDDDDDDDDDDDDLLP.","PLLLDDDDDDDDDDDDLLLP","PLLLDDDDDDDDDDDDLLLP","PLLBDDDDDDDDDDDDLLLP","PLLLDDDDDDDDDDDDDLLP","PLLLDDDDDDDDDDDDDLLP","PLLLLDDDDDDDDDDDLLLP","PMLLLLDDDDDDDDLLLLMP","PMMLLLLDDDDDDLLLLMMP",".PMMMLLLLLLLLLLMMMP.",".PMPMMPMLMMLMPMMPMP.","..P.PM.P.MP.P.MP.P..","....P......P....P..."],[".P......PPPP......P.",".PP...PPLLLLPP...PP.",".PLP.PLLDDDDLLP.PLP.",".PLLPLDDDDDDDDLPLLP.",".PLLLDDDDYDDDDDLLLP.",".PLLDDDDDDDDDDDDLLP.",".PLLDDDDDDDDDDDDLLP.",".PLBDDDDDDDDDDDDDLP.",".PLLDDDDDDDDDDDDDLP.",".PLLDDDDDDDDDDDDLLP.",".PLBDDDDDDDDDDDDLLP.","PLLLDDDDDDDDDDDDLLLP","PLLLDDDDDDDDDDDDLLLP","PLLBDDDDDDDDDDDDLLLP","PLLLDDDDDDDDDDDDDLLP","PLLLDDDDDDDDDDDDDLLP","PLLLLDDDDDDDDDDDLLLP","PMLLLLDDDDDDDDLLLLMP","PMMLLLLDDDDDDLLLLMMP",".PMMMLLLLLLLLLLMMMP.",".PMPMMPMMLMMLPMMPMP.","..P.PM.P.PM.P.PM.P..","...P......P.....P..."]]},"P":{"hunt":{"K":"#08060c","D":"#3a3442","R":"#ff3a7e","A":"#86f2e8","P":"#d0205a","W":"#f4ead8"},"shy":{"H":"#0c3e44","L":"#3ed8c8","W":"#b0fff2","M":"#1a9a9a","D":"#061e24","c":"#effffb"},"moth":{"K":"#0c0a12","W":"#f0ecf8","E":"#ff5a7a"},"steam":{"W":"#9ab0c8","L":"#f2f7fc","M":"#7a90b0","D":"#1c2438"},"coat":{"P":"#2c1448","L":"#a676e0","M":"#6a40b0","D":"#1a0e1e","Y":"#ffe04a","B":"#f0e0c8"}}};
const GRID22 = {"G":{"pip":["......a......",".....aLa.....","..a..LWL..a..","..L.LWWWL.L..",".LWLWWWWWLWL.",".LWWMMMMMWWL.","LWWMWWWWWMWWL","LWMWWWWWWWMWL","LWMWeeWeeWMWL","LWMWeeWeeWMWL","LWMWWWmWWWMWL",".LWMWmWmWMWL.",".LLMMMMMMMLL.","..LLLMMMLLL..","....LLMLL...."],"moss":["....LLLLL....","..LLWaWWaLL..",".LWWWWWWWWWL.","LMMWWeWWeWMML","LMMMWeWWeMMML",".MMMMWmmMMMM.","...M.LWL.M...","aL..LWWWL..La","LWL.LWWWL.LWL","MMM..LWL..MMM",".M...LWL...M.",".....LWL.....","....LWWWL....","...MMLLLMM..."]},"C":{"pip":{"W":"#e4fff0","L":"#7ee8c0","M":"#1e9a86","O":"#0c3838","e":"#16283a","m":"#16505a","a":"#c8fff4"},"moss":{"W":"#f6f2a0","L":"#c4da4a","M":"#4e9a2a","O":"#183a10","e":"#16280e","m":"#2e5018","a":"#fffad0"}}};
const SPXC22 = {};
function spx22(name, f) { const key = name + ':' + (f | 0); if (SPXC22[key]) return SPXC22[key]; const fr = SPX22.S[name], P = SPX22.P[name]; if (!fr) return null;
  const rows = fr[(f | 0) % fr.length], c = document.createElement('canvas'); c.width = rows[0].length; c.height = rows.length; const x = c.getContext('2d');
  for (let y = 0; y < rows.length; y++) for (let i = 0; i < rows[y].length; i++) { const ch = rows[y][i]; if (ch === '.' || !P[ch]) continue; x.fillStyle = P[ch]; x.fillRect(i, y, 1, 1); }
  return SPXC22[key] = c; }
// only some colours of a kit sprite (the eyes that show in the dark)
function spxPart22(name, f, keep) { const key = name + ':' + (f | 0) + ':' + keep; if (SPXC22[key]) return SPXC22[key]; const fr = SPX22.S[name], P = SPX22.P[name]; if (!fr) return null;
  const rows = fr[(f | 0) % fr.length], c = document.createElement('canvas'); c.width = rows[0].length; c.height = rows.length; const x = c.getContext('2d');
  for (let y = 0; y < rows.length; y++) for (let i = 0; i < rows[y].length; i++) { const ch = rows[y][i]; if (keep.indexOf(ch) < 0 || !P[ch]) continue; x.fillStyle = P[ch]; x.fillRect(i, y, 1, 1); }
  return SPXC22[key] = c; }
function spxFrames22(name) { return SPX22.S[name] ? SPX22.S[name].length : 0; }
// draw a kit sprite with its feet at (x, y); white flash on a hit
function spxDraw22(name, f, x, y, flash, flip) { const c = spx22(name, f); if (!c) return; const X = Math.round(x - c.width / 2), Y = Math.round(y - c.height);
  if (flip) { g.save(); g.translate(X + c.width, Y); g.scale(-1, 1); g.drawImage(c, 0, 0); g.restore(); } else g.drawImage(c, X, Y);
  if (flash > 0) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= Math.min(1, flash * 4); if (flip) { g.translate(X + c.width, Y); g.scale(-1, 1); g.drawImage(c, 0, 0); } else g.drawImage(c, X, Y); g.restore(); } }
// the outland pack's own look: same numbers as the wood's spirits, its own body (the wood itself keeps its spirits)
const K22 = {};
function pk22K(kind) { if (K22[kind]) return K22[kind]; const B = SPIRIT_KINDS[kind], G = GRID22.G[kind]; if (!G) return B;
  return K22[kind] = Object.assign({}, B, {grid: G, col: GRID22.C[kind], glow: kind === 'pip' ? [120, 240, 210] : [210, 240, 110]}); }
const PK22_KEEP = [[912, 3450, 760], [1100, 2620, 480], [4400, 820, 640], [5568, 245, 420], [1584, 3372, 320], [2640, 1444, 260], [2664, 2658, 260], [2384, 2280, 240], [4790, 1001, 240], [256, 3982, 260]];
const PK22_BOX = [[3800, 0, 5330, 1680], [480, 2060, 1860, 2930], [1960, 2140, 3280, 3120]];   // inside Kindlewick's wall, inside the haven's wall, the spirit wood
const PK22 = {packs: [], cur: null, t: 0, downT: 0, limp: false, limpRest: null, said: {}};
// the patches (world px). Each snaps to open ground near its spot when first needed. Kinds: weak outland spirits only.
const PK22_SPOTS = [
  {id: 'terraceW', x: 640, y: 3010, kinds: ['pip', 'pip']},                // west of the haven gate, off the road
  {id: 'lookout', x: 1600, y: 3080, kinds: ['pip', 'moss']},              // the open grass toward the lookout
  {id: 'pondS', x: 760, y: 2240, kinds: ['pip', 'moss', 'pip']},          // the south edge of Pond Country
];
function pk22Free(x, y) { return !(bits21(x | 0, y | 0) & 1) && !(bits21(x | 0, (y + 10) | 0) & 1) && !wlBlock(x | 0, y | 0) && !wlBlock((x + 10) | 0, y | 0) && !wlBlock((x - 10) | 0, y | 0) && !wlBlock(x | 0, (y + 8) | 0); }
function pk22Out(x, y) { return !PK22_KEEP.some(([kx, ky, r]) => Math.hypot(x - kx, y - ky) < r) && !PK22_BOX.some(([x0, y0, x1, y1]) => x > x0 - 60 && x < x1 + 60 && y > y0 - 60 && y < y1 + 60); }
function pk22OffRoad(x, y) { if (!pk22Out(x, y)) return false; for (let a = 0; a < 6.28; a += .4) for (let r = 0; r <= 90; r += 15) if (c21Road((x + Math.cos(a) * r) | 0, (y + Math.sin(a) * r) | 0)) return false; for (const g_ of segsNear(x - 1, y - 1, x + 1, y + 1, 130)) if (g_.k !== 'creek' && segD(x, y, g_.ax, g_.ay, g_.bx, g_.by) - g_.hw < 115) return false; return true; }   // never on a road or path the story sends you down
function pk22Snap(p) {
  if (p.snapped) return; p.snapped = true;
  const L = typeof lv21 === 'function' ? lv21(p.x, p.y) : 0, same = (x, y) => typeof lv21 !== 'function' || lv21(x, y) === L;
  for (let r = 0; r < 220; r += 8) for (let a = 0; a < 6.28; a += .5) { const x = p.x + Math.cos(a) * r, y = p.y + Math.sin(a) * r * .7; if (pk22Free(x, y) && pk22OffRoad(x, y) && same(x, y) && same(x + 26, y) && same(x - 26, y) && same(x, y + 18) && same(x, y - 18)) { p.x = x; p.y = y; return; } }
  p.bad = true;
}
function pk22Spirit(kind, x, y, i) { const K = pk22K(kind);
  const s = {kind, K, i, x, y, hx: x, hy: y, z: K.float, vx: 0, vy: 0, state: 'idle', t: 1 + Math.random() * 2, hp: K.hp, mood: .4, calmK: 0, flash: 0, face: 1, tx: x, ty: y, cd: .8 + Math.random(), shot: 0, bob: i * 2, orbOut: false, alt: 0,
    enc: 'spiritWood', seen: 1, lurk22: true};
  calmInit(s); s.steps = s.start = kind === 'moss' ? 3 : 2;   // weak: a couple of hits
  return s; }
function pk22Wake(p) {   // build the pack the first time you come near (it lives at its patch from then on)
  if (p.list) return; pk22Snap(p); if (p.bad) { p.done = true; p.list = []; return; }
  p.list = p.kinds.map((k, i) => { const a = i / p.kinds.length * 6.28 + .6, x = p.x + Math.cos(a) * 22, y = p.y + Math.sin(a) * 14; return pk22Spirit(k, pk22Free(x, y) ? x : p.x, pk22Free(x, y) ? y : p.y, i); });
}
function pk22Arena(x, y) { const p = PK22.cur; return !!p && ((x - p.x) / 210) ** 2 + ((y - p.y) / 150) ** 2 < 1 && !wlBlock(x | 0, y | 0); }
function pk22Ranger() { return party.find(q => q.id === 'ranger'); }
// the danger alert: every one of them turns at once ("!", a low thud); the party breaks off
function pk22Alert(p) {
  PK22.cur = p; PK22.t = 0; p.awake = true; spirits = p.list; FIRE_ = [p.x, p.y]; atkTok = null; tokCd = .4; shots.length = 0; arrows.length = 0;
  FIGHTSC.add('wild'); SCENES.wild.fight = true; let i = 0; for (const s of p.list) hints['calm_' + s.kind] = true; hints.calm = true;   // out here they don't 'calm', they go up
  for (const s of p.list) { if (s.state === 'calm') continue; s.lurk22 = false; s.state = 'notice'; s.t = .55; s.alert = .55; s.cd = .8 + i * .4; s.onR = i === 1; i++; }
  shakeT = Math.max(shakeT, .16); vignette = Math.max(vignette, .18); v17Audio('thud', p.x, p.y);
  const R = pk22Ranger(); if (R) { R.hp22 = R.hp22 == null ? 4 : R.hp22; R.cd = .6; }
  if (!PK22.said.alert) { PK22.said.alert = 1; say(R ? 'He\'s seen them first. The bow\'s already up.' : 'They\'ve seen you. All of them at once.', 2.6); }
  questSync(); uiSync();
}
function pk22End(won) {
  const p = PK22.cur; if (!p) return; PK22.cur = null; FIGHTSC.delete('wild'); SCENES.wild.fight = false; atkTok = null; shots.length = 0; arrows.length = 0;
  spirits = spiritsD1; FIRE_ = DG_.fire; vignette = 0;
  if (won) p.done = true; else for (const s of p.list) if (s.state !== 'calm') { s.state = 'idle'; s.lurk22 = true; s.x = s.hx; s.y = s.hy; s.t = 2; s.alert = 0; s.mood = .4; }
  const R = pk22Ranger();
  if (R && R.down22) { R.down22 = false; R.hp22 = 1; PK22.limp = true; PK22.limpRest = JSON.stringify(S17().lastRest || null); say('He gets up slow. Neither of you runs anywhere for a while.', 3.2); }
  else if (won && !PK22.said.won) { PK22.said.won = 1; say('They go up like breath on a cold morning. Then nothing.', 3); }
  questSync(); uiSync();
}
// the Ranger can be hurt: stray orbs, a lunge that finds him, and one of them that goes for him on purpose
function pk22RangerHurt(R, fx_, fy_) {
  if (R.down22 || (R.inv22 || 0) > 0) return; R.hp22 = (R.hp22 == null ? 4 : R.hp22) - 1; R.inv22 = .9; R.flash22 = .2; shakeT = Math.max(shakeT, .1);
  for (let k = 0; k < 8; k++) puff(R.x, R.y - 12, (Math.random() - .5) * 60, (Math.random() - .5) * 40, 'rgba(255,240,230,A)', 0, 0, .45, 1);
  if (R.hp22 <= 0) { R.down22 = true; R.moving = false; say('The Ranger\'s down. You\'re on your own till he gets up.', 3); }
}
function pk22Step(dt) {
  if (PK22.cur && scene !== 'wild') { pk22End(false); return; }
  if (scene !== 'wild' || cut || convo || TITLE) return;
  // limp: after a fight where someone went down, nobody runs until a proper rest
  if (PK22.limp) { keys.run = false; if (JSON.stringify(S17().lastRest || null) !== PK22.limpRest) { PK22.limp = false; const R = pk22Ranger(); if (R) R.hp22 = 4; } }
  const R = pk22Ranger(); if (R) { R.inv22 = Math.max(0, (R.inv22 || 0) - dt); R.flash22 = Math.max(0, (R.flash22 || 0) - dt); }
  if (!PK22.cur) {
    if (!story.ranger) return;
    for (const p of PK22.packs) { if (p.done) continue; const d = Math.hypot(hero.x - p.x, hero.y - p.y); if (d > 380) continue; pk22Wake(p);
      for (const s of p.list) { if (s.state === 'calm') continue;   // idle drift at home, faint (they haven't seen you)
        s.bob += dt * 4; s.t -= dt; if (s.t <= 0) { s.t = 1.6 + Math.random() * 2; s.tx = s.hx + (Math.random() - .5) * 40; s.ty = s.hy + (Math.random() - .5) * 24; }
        const ex = s.tx - s.x, ey = s.ty - s.y, e = Math.hypot(ex, ey); if (e > 1 && pk22Free(s.x + ex / e * 10 * dt, s.y + ey / e * 10 * dt)) { s.x += ex / e * 10 * dt; s.y += ey / e * 10 * dt; }
        if (Math.abs(hero.x - s.x) > 2) s.face = hero.x > s.x ? 1 : -1; }
      // seen: walking close, or running nearer (running is loud)
      const near = Math.min(...p.list.filter(s => s.state !== 'calm').map(s => Math.hypot(hero.x - s.x, (hero.y - s.y) * 1.2)));
      if (near < (keys.run && hero.moving ? 96 : 58)) { pk22Alert(p); break; } }
    return;
  }
  const p = PK22.cur; PK22.t += dt; vignette = Math.max(.1, vignette - dt * .2);
  for (const s of p.list) if (s.state !== 'calm') { s.open = true; s.openK = 1; s.ph = 99; s.warn = false; }   // no guard dance out here: always open
  // calm = they float up and fade (no orbs, no circling a fire out here)
  for (let i = p.list.length - 1; i >= 0; i--) { const s = p.list[i]; if (s.state !== 'calm') continue; s.orbOut = true; s.fade22 = (s.fade22 || 0) + dt; s.z += dt * 26;
    if (s.fade22 > 1.3) { for (let k = 0; k < 10; k++) puff(s.x, s.y - s.z - 6, (Math.random() - .5) * 30, -20 - Math.random() * 30, `rgba(${s.K.glow.join(',')},A)`, 0, 0, .7, 1); s.gone22 = true; } }
  p.list = p.list.filter(s => !s.gone22); spirits = p.list;
  if (!p.list.length) return pk22End(true);
  // the boy goes down: he comes to a little way off; they've drifted back to their patch
  if (hero.down > 0 && hero.down < 50) { hero.down = 99; PK22.downT = 1.6; say('Everything goes white for a moment.', 2); }
  if (PK22.downT > 0) { PK22.downT -= dt; if (PK22.downT <= 0) { hero.down = 0; hearts = Math.max(2, HMAX >> 1); hero.inv = 1.4; PK22.limp = true; PK22.limpRest = JSON.stringify(S17().lastRest || null);
    const a = Math.atan2(hero.y - p.y, hero.x - p.x); for (let r = 230; r < 330; r += 10) { const x = p.x + Math.cos(a) * r, y = p.y + Math.sin(a) * r; if (pk22Free(x, y)) { hero.x = x; hero.y = y; break; } }
    snapCam(); pk22End(false); return; } return; }
  // run far enough and they lose interest
  if (Math.hypot(hero.x - p.x, hero.y - p.y) > 240) { pk22End(false); say('You leave them to it.', 2); return; }
  // the Ranger: one of them goes for him; stray orbs and lunges can find him too
  if (R && !R.down22) {
    for (const s of p.list) { if (s.state === 'calm') continue; const dR = Math.hypot(R.x - s.x, R.y - s.y);
      if (s.onR && s.state === 'notice' && (s.alert || 0) <= 0) { if (dR > 22) moveSpirit(s, (R.x - s.x) / dR * s.K.speed * .9 * dt, (R.y - s.y) / dR * s.K.speed * .9 * dt);
        else if (s.cd <= 0 && !atkTok) { s.state = 'windup'; s.t = s.K.wind; s.aimR = true; } }
      if (s.aimR && s.state === 'windup') s.aim = [R.x, R.y - 10];
      if (s.state === 'attack' && s.atk === 'lunge' && !s.hitR && dR < s.K.r + 9) { s.hitR = true; pk22RangerHurt(R, s.x, s.y); }
      if (s.state === 'recover') { s.hitR = false; s.aimR = false; } }
    for (const o of shots) if (!o.hitR && Math.hypot(o.x - R.x, o.y - R.y) < 8) { o.hitR = true; o.life = 0; pk22RangerHurt(R, o.x, o.y); }
  }
}
// draw: faint lurkers in the world; awake ones (and their shots) while the fight is on
function pk22Items(items_) {
  if (PK22.cur) { for (const s of spirits) items_.push({x: s.x, y: s.y, hw: 11, hh: 24 + s.z, d: () => { if (s.state === 'calm') { g.save(); g.globalAlpha = Math.max(0, 1 - (s.fade22 || 0) / 1.3); drawSpirit(s); g.restore(); } else drawSpirit(s); }});
    for (const o of shots) items_.push({x: o.x, y: o.y, hw: 4, hh: 14, d: () => drawShot(o)}); return; }
  if (!story.ranger) return;
  for (const p of PK22.packs) { if (p.done || !p.list || Math.hypot(hero.x - p.x, hero.y - p.y) > 420) continue;
    for (const s of p.list) if (s.state !== 'calm') items_.push({x: s.x, y: s.y, hw: 11, hh: 24 + s.z, d: () => { g.save(); g.globalAlpha = .45 + .12 * Math.sin(anim * 2 + s.i); drawSpirit(s); g.restore(); }}); }
}
// hooks (assignment so they wrap the earlier declarations)
PK22.packs = PK22_SPOTS.map(o => Object.assign({}, o));
// more patches across the outlands: sparse near home, denser and bigger the further out you go (seeded, so the same every game)
(function pk22Scatter() { let sd = 22; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const keepOut = PK22_KEEP;
  const boxes = PK22_BOX;
  for (let y = 240; y < 3900; y += 400) for (let x = 240; x < 6100; x += 400) { const jx = x + (rnd() - .5) * 260, jy = y + (rnd() - .5) * 260, d = Math.hypot(jx - 912, jy - 3450);
    if (keepOut.some(([kx, ky, r]) => Math.hypot(jx - kx, jy - ky) < r) || boxes.some(([x0, y0, x1, y1]) => jx > x0 && jx < x1 && jy > y0 && jy < y1) || PK22.packs.some(q => Math.hypot(q.x - jx, q.y - jy) < 300)) continue;
    if (rnd() > Math.min(.75, Math.max(.12, (d - 600) / 3200))) continue;
    const n = Math.min(5, 2 + Math.floor(d / 1700) + (rnd() < .3 ? 1 : 0)), kinds = [];
    for (let i = 0; i < n; i++) kinds.push(rnd() < Math.min(.6, d / 6000) ? 'moss' : 'pip');
    PK22.packs.push({id: 'p' + PK22.packs.length, x: jx, y: jy, kinds}); } })();
if (!window.__pk22) { window.__pk22 = true;
  const ix0 = ix13Items; ix13Items = function (items_) { ix0(items_); if (scene === 'wild') pk22Items(items_); };
  const sa0 = story13After; story13After = function (dt) { sa0(dt); pk22Step(dt); };
  const fs0 = fightStep; fightStep = function (p, dt) { if (p.down22) { p.moving = false; p.dir = 0; return; } return fs0(p, dt); };
  const ic0 = inClearing; inClearing = function (x, y) { if (scene === 'wild' && PK22.cur) return pk22Arena(x, y); return ic0(x, y); };
  if (typeof pipQ !== 'undefined') { const push1 = pipQ.push; pipQ.push = function (q) { if (q && q[0] && q[0].lurk22) return this.length; return push1.call(this, q); }; }
}
window.__pk22h = {PK22, add: id => addParty(id), ranger: () => pk22Ranger(), get spirits() { return spirits; }, get hearts() { return hearts; }, get fight() { return FIGHTSC.has('wild'); }};
window.__pk22snap = pk22Snap;
window.__pk22road = (x, y) => { let m = 1e9; for (const g_ of segsNear(x - 1, y - 1, x + 1, y + 1, 400)) if (g_.k !== 'creek') m = Math.min(m, segD(x, y, g_.ax, g_.ay, g_.bx, g_.by) - g_.hw); return m; };
