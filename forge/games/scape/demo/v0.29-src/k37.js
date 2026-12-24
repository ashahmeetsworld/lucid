// =====================================================================================================================
// v0.29 · EP 11 "OUTLANDER LAW" (k37.js). M4, the road east. Funny-tense.
//   Image: three rules painted on a red car door, nailed up by the overpass like a coat of arms (a fire; a mouth struck out;
//   a coin in an open hand). Feeling: being offered a place on the condition that you stop being yourself.
//   A crew lives under the overpass by their code: share fire, never ask a name, always pay your debt. Nobody there has a name;
//   they go by what they carry (a pry-bar, a hook, a hubcap). The Ranger nearly ran with them once (he painted the mouth).
//   They'd take the boy in: he'd leave his name on the road, the one he just scratched into the container door. He keeps it,
//   and sleeps outside their firelight with the Ranger. They still trade a drum of lamp oil for a favour later: a chalk cross
//   on his hand that won't rub off (and one on their board). The drum is in their stash, under an old fridge that bites.
// REUSES r24 (re-staged, not duplicated): CREW24 spots, boss24/crewA24/crewB24 (new talk + folk-m4 looks via k36's sheet36),
//   the rules-door interaction (moved onto the pillar, new act), FR24 + fr24Step (the fridge; awake only once the deal's made),
//   debt24 (the chalk mark, shown by marks24Sync), stash24Draw. The debt is NOT squared here: it comes due at the port (ep 20).
// Hand-off in: S17().e36.done (ep 10). Hand-off out: S17().e37 = {done: 1, kept: 1, deal: 1, oil: 1, ...}, S17().oil24 = 1,
//   S17().debt24 = 1, items 'drum37'. Quest points on to the dark lighthouse (ep 12).
// =====================================================================================================================
const E37 = () => { const s = S17(); if (!s.e37 || typeof s.e37 !== 'object') s.e37 = {}; return s.e37; };
const on37 = () => !!story.s17 && !!(S17().e36 && S17().e36.done);
const done37 = () => !!(story.s17 && S17().e37 && S17().e37.done);
// ---- art: the ep 11 props of art-m4/m4props.js, painted into own canvases (same mk as k36) -----------------------------------------
const ART37 = (() => { const out = {};
  const hx = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const mix = (a, b, t) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
  const RU = ['#d0904c', '#a8643a', '#7a4430'];
  const mk = (name, w, h, ax, ay, fn, opt = {}) => {
    const buf = new Array(w * h).fill(null);
    const S = {w, h,
      px(x, y, c) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < w && y < h) buf[y * w + x] = c || null; },
      get(x, y) { return x >= 0 && y >= 0 && x < w && y < h ? buf[y * w + x] : null; },
      rect(x, y, ww, hh, c) { for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) S.px(x + i, y + j, typeof c === 'function' ? c(i, j) : c); },
      poly(pts, c) { let a = 1e9, b = 1e9, e = -1e9, f = -1e9; for (const [x, y] of pts) { a = Math.min(a, x); b = Math.min(b, y); e = Math.max(e, x); f = Math.max(f, y); }
        for (let y = Math.floor(b); y <= f; y++) for (let x = Math.floor(a); x <= e; x++) if (inPoly(x + .5, y + .5, pts)) S.px(x, y, typeof c === 'function' ? c(x, y) : c); },
      ell(ex, ey, rx, ry, c) { for (let y = Math.floor(ey - ry); y <= ey + ry; y++) for (let x = Math.floor(ex - rx); x <= ex + rx; x++) if (((x + .5 - ex) / rx) ** 2 + ((y + .5 - ey) / ry) ** 2 <= 1) S.px(x, y, typeof c === 'function' ? c(x, y) : c); },
      line(x0, y0, x1, y1, c) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1; for (let i = 0; i <= n; i++) S.px(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, c); }};
    fn(S);
    if (opt.outline !== false) { const oc = opt.o || '#3a2a22', add = [];
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!buf[y * w + x] && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => { const q = S.get(x + dx, y + dy); return q && q !== '#000001'; })) add.push(y * w + x);
      for (const i of add) buf[i] = oc; }
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const x_ = cv.getContext('2d');
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = buf[y * w + x]; if (!c || c === '#000001') continue; x_.fillStyle = c; x_.fillRect(x, y, 1, 1); }
    out[name] = {cv, ax, ay, w, h}; };
  try {
  // ---------------------------------------------------------------- ep 11 · Outlander Law (the camp under the overpass)
  // the chalk board: a slate in a plank frame on legs; tallies, a ring, an arrow (marks, never words)
  mk('chalkboard', 20, 26, 10, 25, S => {
    S.rect(3, 15, 2, 10, (i, j) => i === 0 ? '#a07448' : '#6a4a30'); S.rect(15, 15, 2, 10, (i, j) => i === 0 ? '#a07448' : '#6a4a30');
    S.rect(1, 1, 18, 16, (i, j) => j === 0 ? '#e0b47a' : (i === 0 || i === 17 || j === 15 || j === 1) ? (i === 0 ? '#c49460' : '#7a5434') : '#3a4a44');
    S.rect(2, 2, 16, 1, '#c49460');
    const ch = '#e8ecdc', cs = '#a8b4a8';
    for (let i = 0; i < 4; i++) S.line(3 + i * 2, 4, 3 + i * 2, 7, ch); S.line(2, 7, 10, 4, cs);   // a bundle of five
    for (let i = 0; i < 3; i++) S.line(12 + i * 2, 4, 12 + i * 2, 7, ch);
    S.ell(6, 11.5, 2.5, 2.5, ch); S.ell(6, 11.5, 1.3, 1.3, '#3a4a44');                          // a ring
    S.line(10, 12, 16, 12, ch); S.line(14, 10, 16, 12, ch); S.line(14, 14, 16, 12, ch);           // an arrow, east
    S.rect(12, 16, 3, 1, '#f4f4e8');                                                              // a stub of chalk on the ledge
  }, {o: '#2e2420', b: [[[-8, 0], [8, 0], [8, -2], [-8, -2]]], s: ['blob', 0, 0, 8, 1]});

  // a string of bottle tops between two sticks: it rattles when someone comes
  mk('bottlestring', 36, 18, 18, 17, S => {
    S.rect(1, 2, 2, 15, (i, j) => j === 0 ? '#d4a870' : i === 0 ? '#a07448' : '#6a4a30'); S.rect(33, 3, 2, 14, (i, j) => j === 0 ? '#d4a870' : i === 0 ? '#a07448' : '#6a4a30');
    const yAt = x => 4 + Math.round(5 * Math.sin((x - 3) / 30 * Math.PI));
    for (let x = 3; x < 33; x++) S.px(x, yAt(x), '#d8ccb0');
    const caps = ['#d84a3a', '#e8c060', '#4a86c8', '#c8ccd4', '#5eaa5a', '#d84a3a', '#e8c060', '#c8ccd4', '#4a86c8'];
    caps.forEach((c, i) => { const x = 5 + i * 3, y = yAt(x) + 1 + (i % 2); S.px(x, y - 1 + 1, '#b4a890'); S.rect(x - 1, y + 1, 3, 2, (u, v) => v === 0 ? mix(c, '#ffffff', .45) : u === 2 ? mix(c, '#000000', .3) : c); });
  }, {o: '#2e2420', b: [], s: ['blob', 0, 0, 16, 1]});

  // the table: a blue car door laid on two crates, its window hole the far edge; a tin mug and a candle stub on it
  mk('cardoortable', 36, 24, 18, 22, S => {
    for (const x of [3, 24]) S.rect(x, 12, 9, 10, (i, j) => j === 0 ? '#d4a870' : j === 9 ? '#4a3424' : (j === 4) ? '#6a4a30' : i === 0 ? '#b08a5e' : i === 8 ? '#6a4a30' : '#966e48');
    S.rect(1, 4, 34, 8, (i, j) => j === 0 ? '#a8c4e4' : (j === 1 && i > 3 && i < 30) ? '#2a2c34' : j === 7 ? '#2e4a7a' : i === 0 ? '#7aa0d0' : i === 33 ? '#3a5a8e' : '#5a80b8');
    S.rect(5, 5, 24, 2, (i, j) => j === 0 ? '#2a2c34' : '#4a4e5a');                 // the empty window channel
    S.rect(29, 8, 3, 1, '#d8dce4'); S.px(29, 9, '#8a8e96');                         // the handle
    S.ell(9, 9.5, 2.5, 1.5, RU[1]); S.px(20, 10, RU[0]); S.px(21, 10, RU[1]);         // rust
    S.rect(1, 12, 34, 2, (i, j) => j === 0 ? '#3a5a8e' : '#24365a');                // the door's thick edge
    S.rect(14, 5, 4, 5, (i, j) => j === 0 ? '#e4e8ee' : i === 0 ? '#c8ccd4' : i === 3 ? '#7e8696' : '#a8aeb8'); S.rect(14, 6, 4, 1, '#5a4030'); S.px(18, 7, '#a8aeb8');
    S.rect(23, 6, 2, 3, '#f4ecd8'); S.px(23, 5, '#ffd27a'); S.px(23, 4, '#fff0b0');
  }, {o: '#2a2030', b: [[[-17, 0], [17, 0], [17, -8], [-17, -8]]], s: ['blob', 0, 0, 17, 2]});

  // the law: a red car door nailed up on a post like a coat of arms, three rules painted as signs:
  // a fire (share fire), a mouth crossed out (never ask a name), a coin in an open hand (always pay your debt)
  mk('cardoorsign', 24, 38, 12, 37, S => {
    S.rect(10, 26, 4, 11, (i, j) => j === 10 ? '#3a2618' : i === 0 ? '#a07448' : i === 3 ? '#4e3424' : '#7a5636');
    S.poly([[2, 2], [21, 2], [21, 27], [5, 27], [2, 23]], (x, y) => y === 2 ? '#f09080' : x <= 3 ? '#d86a5a' : x >= 20 ? '#7a2a28' : y >= 26 ? '#7a2a28' : '#b8463e');
    S.rect(4, 3, 16, 4, (i, j) => j === 0 ? '#2a2026' : '#4a3e48');                  // the window hole
    S.ell(18, 24, 1.5, 1, RU[1]); S.px(6, 25, RU[0]);
    const P = '#f4ecd8', Y = '#ffd27a';
    S.poly([[8, 13], [10.5, 8], [11.5, 10], [13, 8.5], [16, 13]], P); S.rect(11, 11, 2, 2, Y);                       // a fire
    S.rect(8, 15, 8, 4, (i, j) => (j === 1 || j === 2) && i > 0 && i < 7 ? (j === 1 ? '#7a2a28' : '#e8a0a0') : P);    // a mouth...
    S.line(7, 19, 16, 14, '#2a2026'); S.line(7, 20, 16, 15, '#5a2224');                                            // ...struck out
    S.ell(12, 22, 1.8, 1.6, Y); S.px(12, 22, '#c89030'); S.rect(8, 24, 8, 1, P); S.px(8, 23, P); S.px(15, 23, P);  // a coin in an open hand
    for (const [x, y] of [[3, 4], [20, 4], [3, 24], [20, 25]]) S.px(x, y, '#d8dce4');   // nails
  }, {o: '#2a1a1c', b: [[[-2, 0], [2, 0], [2, -2], [-2, -2]]], s: ['blob', 0, 0, 5, 1]});

  // the stash's guard: an old fridge that bites. Its door hangs a crack open on a row of crooked teeth.
  mk('fridge', 20, 30, 10, 29, S => {
    S.poly([[15, 4], [18, 2], [18, 25], [15, 28]], (x, y) => x === 15 ? '#8a8676' : '#a4a08e');     // the side
    S.rect(2, 4, 14, 24, (i, j) => j === 0 ? '#fffbe8' : i === 0 ? '#f0ead0' : i === 13 ? '#a8a48e' : j === 23 ? '#6a6658' : j > 18 ? '#c8c2a8' : '#e0dac0');
    S.poly([[2, 4], [15, 4], [18, 2], [5, 2]], '#f4f0dc');
    S.poly([[2, 10], [16, 10], [16, 15], [2, 13]], (x, y) => y <= 10 ? '#2a1a1c' : '#7a2a34');                 // the door gapes: a mouth
    for (let x = 3; x < 16; x += 3) { S.px(x, 11, '#fffbe8'); S.px(x + 1, 11, '#fffbe8'); S.px(x, 12, '#d8d0b8'); }   // top teeth
    for (let x = 4; x < 15; x += 3) S.px(x, 13 + Math.floor((x - 2) / 7), '#fffbe8');                               // bottom teeth
    S.rect(13, 6, 1, 4, '#8a8e96'); S.rect(13, 14, 1, 5, '#8a8e96');                                  // handles
    S.ell(5, 21, 2, 1.5, RU[1]); S.px(11, 24, RU[0]); S.px(12, 25, RU[1]);
    for (let i = 0; i < 8; i++) S.px(16 + (i % 2), 14 + i * 2 - (i % 2), i % 2 ? '#8a8e96' : '#c8ccd4');   // a chain
    S.rect(2, 28, 14, 1, '#3e3a30');
  }, {o: '#2e2a26', b: [[[-8, 0], [8, 0], [8, -4], [-8, -4]]], s: ['blob', 0, 0, 8, 2]});

  // a drum of lamp oil: what the crew trade for a favour, with a chalk mark on the lid
  mk('oildrum', 16, 21, 8, 20, S => {
    S.rect(1, 4, 14, 16, (i, j) => (j === 3 || j === 11) ? '#2a4a52' : i < 2 ? '#7ab0b0' : i > 11 ? '#2e5a62' : i < 5 ? '#5a9496' : '#407a80');
    S.ell(8, 4, 7, 2.5, (x, y) => y < 3 ? '#a8d0cc' : '#7ab0b0'); S.ell(11, 4, 1.2, .9, '#2a4a52');
    S.line(3, 3, 6, 5, '#f4f4e8'); S.line(3, 5, 6, 3, '#f4f4e8');
    S.ell(5, 15, 2, 1.5, RU[1]); S.rect(1, 19, 14, 1, '#1e3a40');
  }, {o: '#1e2a30', b: [[[-6, 0], [6, 0], [6, -3], [-6, -3]]], s: ['blob', 0, 0, 7, 2]});

  } catch (e) { console.error('m4Paint37', e); }
  return out; })();
function spr37(name, x, y) { const S = ART37[name]; if (S) g.drawImage(S.cv, Math.round(x - S.ax), Math.round(y - S.ay)); }
// ---- places (laid out by how it works) ----------------------------------------------------------------------------------------------
// The track comes down from the north to the overpass, a span that stops in the air. The crew keep their stash where the roof is
// (under the span, between the pillars), their law nailed on a post by the left pillar where everyone coming in has to pass it,
// a string of bottle tops across the way in (it rattles), and their fire out in the open south of the span where the smoke can go.
// The table (a car door on crates) and the debt board stand by the fire. The boy sleeps south-west, past the edge of the light.
CREW24.door[0] = 4090; CREW24.door[1] = 2698;                 // the law moves onto the pillar post (was a door on a tyre by the fire)
const P37 = {string: [4050, 2694], table: [3994, 2716], board: [3970, 2712], drum: [4152, 2692], sleep: [3968, 2796]};
Object.assign(ROLES, {crewA24: 'The hook', crewB24: 'The hubcap'});
Object.assign(ITEMS, {drum37: {name: 'A drum of lamp oil', key: true, d: 'A chalk cross on the lid. Same as the one on your hand.'}});
// ---- the crew's looks: folk-m4 rows 1-3 through k36's sheet36 trick ---------------------------------------------------------------------
boss24.sheet36 = true; boss24.row = 1; crewA24.sheet36 = true; crewA24.row = 2; crewB24.sheet36 = true; crewB24.row = 3;
boss24.face = -1; crewB24.face = -1;
// ---- re-stage the r24 talk: same people, same spots, new lines (the old ones squared the debt; this debt walks on to the port) -----------
function retalk37(f, fn) { const q = (INTERACT.wild || []).find(q => typeof q.x === 'function' && q.label === 'to talk' && Math.abs(q.x() - f.x) < .5 && Math.abs(q.y() - f.y) < 30);
  if (q) { const a0 = q.act; q.act = function () { if (!on37()) return a0.apply(this, arguments); f.hop = .2; fn(f); }; } return q; }
retalk37(boss24, f => boss37(f)); retalk37(crewA24, f => hook37(f)); retalk37(crewB24, f => cap37(f));
const cyc37 = (f, L) => L[f.line++ % L.length];
function arrive37() { const e = E37(); if (e.arr) return; e.arr = 1; v17Audio && v17Audio('wires', P37.string[0], P37.string[1]); R37.rattle = 1.2;
  say2([['boy', 'Something rattles. Bottle tops on a string, strung across the way in. Every one of them goes.'],
    ['boy', 'Three people round a fire look up at once. Nobody gets up.'],
    ['boss24', 'Well. Look what the creek coughed up.'],
    ['boss24', 'And you. Thought you were dead, or a haven man. Couldn\'t decide which was worse.'],
    ['ranger', '...Evening.'],
    ['boss24', 'Fire\'s there. Nobody\'ll ask you anything.']], () => { questSync(); saveGame('crew-in'); }); }
function boss37(f) { const e = E37(), s = R24();
  if (!e.arr) return arrive37();
  if (e.done) return say2([['boss24', cyc37(f, ['Off with you. We\'ll find you when it\'s time. Not in a bad way. Mostly.', 'Mark still on? Course it is.', 'Tell the old man his light looked good from here.'])]]);
  if (!e.rules) return say2([['boss24', cyc37(f, ['Sit, or don\'t. Fire doesn\'t mind either way.', 'Best roof for miles, that span. Goes nowhere. Suits us.', 'Painted that door myself. House paint. Outlasted the house.'])]]);
  if (!e.kept) return say2([['boss24', cyc37(f, ['Fire\'s going. It\'s not going anywhere. Neither are we.', 'Peaches are in the tin. Fingers. Everyone does.'])]]);
  if (!e.deal) return deal37();
  if (s.fridge24 && !e.fr) return say2([['boss24', 'Fridge gone quiet? Just like that?'], ['boss24', '...Huh.'], ['boss24', 'Still a favour, mind. The fridge was your business, not ours.']], () => { e.fr = 1; saveGame('crew-fridge'); });
  if (!e.oil) return say2([['boss24', cyc37(f, ['Drum\'s in the stash. Stash is under the span. That\'s just where things are.', 'Mark\'s on you now. It walks with you.', 'He had that same look, at your age. The look of somebody who won\'t sit down.'])]]);
  return say2([['boss24', cyc37(f, ['Sleep where you like. Outside the ring\'s still warm.', 'Your fella\'s already got his eyes shut. He always could sleep anywhere.'])]]); }
function hook37(f) { const e = E37(), s = R24();
  if (s.fridge24) return say2([['crewA24', cyc37(f, ['Spoons. Hundreds of spoons. I forgot we had spoons.', 'You\'re alright. For somebody with a name.'])]]);
  if (e.kept) return say2([['crewA24', cyc37(f, ['Kept it, then. Your name. Fair enough. Heavy, though, isn\'t it?', 'It bit me twice. Same arm. It\'s got a favourite.'])]]);
  say2([['crewA24', cyc37(f, ['Hook\'s for drains. You\'d be amazed what goes down a drain.', 'Nobody asks you anything here. It\'s restful. You\'ll see.', 'Fridge has sat on the stash three nights. Hums like it\'s still plugged in somewhere.'])]]); }
function cap37(f) { const e = E37();
  if (after37() && !e.capAfter) { e.capAfter = 1; return say2([['crewB24', 'New hubcap. Shinier. Still get called the same.']]); }
  if (e.kept) return say2([['crewB24', cyc37(f, ['You could still change your mind. Nobody\'d ask why. That\'s sort of the point.', 'Debt\'s not a bad thing. Means somebody\'s expecting you.'])]]);
  say2([['crewB24', cyc37(f, ['I\'ve got a hubcap, so that\'s what I get called. Could be worse. Could be Spoon.', 'Havens have walls. We\'ve got a car door. Works about the same.', 'That overpass goes nowhere. Best roof for miles.'])]]); }
// ---- the law: a red car door on a post by the pillar -------------------------------------------------------------------------------------
{ const q = (INTERACT.wild || []).find(q => q.label === 'to read the door');
  if (q) { const a0 = q.act; Object.assign(q, {x: CREW24.door[0], y: CREW24.door[1] + 8, r: 18, badge: [CREW24.door[0], CREW24.door[1] - 46]});
    q.act = function () { if (!on37()) return a0.apply(this, arguments); const e = E37();
      if (e.rules) return say2(e.kept ? [['boy', 'A fire. A mouth, crossed out. A coin in an open hand.'], ['boy', 'The paint on the mouth has run a bit, down the door, in all that rain.']]
        : [['boy', 'A fire. A mouth, crossed out. A coin in an open hand.']]);
      say2([['boy', 'A red car door, nailed to a post like a shield over a castle gate.'], ['boy', 'Three things painted on it in house paint. A fire. A mouth, crossed out. A coin in an open hand.'],
        ['ranger', 'Share the fire. Never ask a name. Always pay what you owe.'], ['ranger', 'I painted the mouth.'], ['boy', 'It\'s the neatest of the three.']],
        () => { e.rules = 1; R24().rules24 = 1; questSync(); saveGame('crew-rules'); }); }; } }
// ---- the fire: the offer -------------------------------------------------------------------------------------------------------------
INTERACT.wild.push({x: CREW24.fire[0] + 2, y: CREW24.fire[1] + 16, r: 18, label: 'to sit at the fire', badge: [CREW24.fire[0], CREW24.fire[1] - 30],
  when: () => on37() && E37().arr && E37().rules && !E37().kept, act: () => offer37()});
function offer37() { const e = E37();
  say2([['boy', 'You sit down at their fire. The hook shuffles up to make room. Nobody asks you a thing.'],
    ['boss24', 'Tinned peaches. Fingers. Everyone does.'], ['boss24', 'He tell you about the door? He would. He painted the mouth.'], ['ranger', '...'],
    ['boss24', 'There\'s room here. Always was, for him. For you and all.'], ['boss24', 'No papers out here. Nothing to get turned away for.'],
    ['crewA24', 'No names, either. That\'s the restful bit.'], ['crewB24', 'I had one once. Can\'t remember it. Don\'t miss it. Much.'],
    ['boss24', 'You leave it out on the road, and you come in to the fire. That\'s the whole price.'],
    ['boy', 'Your name\'s on a container door, back up the road. You went over it twice so the rain couldn\'t have it.']],
    () => choose17('', [{t: 'Leave my name on the road', k: 'leave'}, {t: 'Keep it', k: 'keep'}], o => {
      const tail = [['boss24', 'Thought you might. He did and all.'], ['ranger', '...'], ['boss24', 'Fire\'s still shared. Rule one doesn\'t care. Sleep outside the ring, then. Close as you like.']];
      const lines = o.k === 'leave' ? [['boss24', 'Good. Say it once more, then. Out loud. Last time.'], ['boy', 'You open your mouth to say it.'],
        ['boy', 'It stays where it is. It won\'t come out just to be thrown away.'], ['boss24', '...Yeah. They mostly don\'t, the first time.'], ...tail]
        : [['boy', 'I\'m keeping it.'], ...tail];
      say2(lines, () => { e.kept = 1; e.tried = o.k === 'leave' ? 1 : 0; questSync(); saveGame('crew-kept'); R37.deal = 1; }); })); }
// r2 · after-state (later visits, once ep 12 is done): their fire, and a new hubcap
const after37 = () => done37() && typeof done38 === 'function' && done38();
INTERACT.wild.push({x: CREW24.fire[0] + 2, y: CREW24.fire[1] + 16, r: 18, label: 'to look', badge: [CREW24.fire[0], CREW24.fire[1] - 30], when: () => after37() && !convo,
  act() { say2([['boy', 'Their fire, going like it never went out. A new hubcap nailed up by the door, shinier than the last.']]); }});
// ---- the chalk debt: lamp oil for a favour later ------------------------------------------------------------------------------------------
function deal37() { const e = E37(), s = R24(); if (e.deal) return;
  say2([['boy', 'There\'s a lighthouse out on the heath. It\'s dark.'], ['boss24', 'Saw. First dark night in forty-one years. The old fella\'ll be beside himself.'],
    ['boss24', 'We\'ve got lamp oil. One drum. Not for coins.'], ['boss24', 'For a favour. Later. We\'ll say when.'],
    ['boy', 'She licks her thumb, rubs it in the chalk on the board, and draws a cross on the back of your hand.'], ['boy', 'Then one on the board, under all the others.'],
    ['boy', 'You rub at it. It doesn\'t come off. It doesn\'t even smudge.'], ['crewB24', 'Rule three.']],
    () => { e.deal = 1; s.debt24 = 1; questSync(); saveGame('crew-debt'); }); }
// ---- the stash: the drum (once the fridge is just a fridge) ---------------------------------------------------------------------------------
INTERACT.wild.push({x: P37.drum[0], y: P37.drum[1] + 6, r: 16, label: 'to roll the drum out', badge: [P37.drum[0], P37.drum[1] - 30],
  when: () => on37() && E37().deal && R24().fridge24 && !E37().oil,
  act() { const e = E37(); say2([['boy', 'A drum of lamp oil under a tarp. A chalk cross on the lid, the same as the one on your hand.'],
    ['boy', 'It sloshes. Heavy. The Ranger takes the other side of it without a word.']], () => { e.oil = 1; R24().oil24 = 1; items.add('drum37'); questSync(); saveGame('crew-drum'); }); }});
// ---- sleep outside their fire ---------------------------------------------------------------------------------------------------------
INTERACT.wild.push({x: P37.sleep[0], y: P37.sleep[1], r: 20, label: 'to sleep outside their fire', badge: [P37.sleep[0], P37.sleep[1] - 36],
  when: () => on37() && E37().kept && E37().oil && !E37().done, act: () => sleep37()});
function sleep37() { const e = E37(), s = S17();
  card32('Just past the edge of their firelight, back to back with him. Somebody feeds the fire now and then. Nobody asks you a thing, all night.',
    () => { if (hour > 6.4) s.hd = (s.hd || 0) + 1; hour = 6.4; hearts = HMAX; uiSync && uiSync(); e.done = 1; S17().e37.done = 1; s.lastRest = {sc: 'wild', x: P37.sleep[0], y: P37.sleep[1] + 6}; },
    () => say2([['boy', 'Morning. Their fire\'s ash. The hook is asleep sitting up, still holding the hook.'], ['boss24', 'Off, then. Mind the mark. It walks with you.'],
      ['boy', 'You look at the back of your hand. Still there.'], ['ranger', 'Lighthouse. Before it\'s dark again.']], () => { questSync(); saveGame('crew-done'); })); }
// ---- the fridge: r24's FR24 + fr24Step, awake only once the deal's made (any hour), the new art while shut ----------------------------------
const R37 = {rattle: 0, deal: 0};
{ const fo = fr24On; fr24On = function () { if (!on37()) return fo(); const e = E37(); return scene === 'wild' && !!e.deal && !R24().fridge24; }; }
const fridge37 = nt24(function () { const F = FR24, on = fr24On(), sh = F.st === 'creak' ? (Math.floor(anim * 24) % 2) : 0;
  g.save(); const f0 = g.filter && g.filter !== 'none' ? g.filter + ' ' : ''; if (F.flash > 0) g.filter = f0 + 'brightness(1.8)'; else if (!on) g.filter = f0 + 'saturate(.8)';
  spr37('fridge', F.x + sh, F.y); g.restore(); if (on && F.st === 'creak') drawBang(Math.round(F.x), Math.round(F.y) - 38, 1); });
{ const fd0 = fr24Draw; fr24Draw = function () { const F = FR24; if (!on37() || R24().fridge24 || (fr24On() && (F.st === 'open' || F.st === 'bite'))) return fd0.apply(this, arguments); return fridge37(); }; }
// ---- the law, the camp things -------------------------------------------------------------------------------------------------------------
{ const dd0 = door24Draw; door24Draw = function () { if (!on37()) return dd0.apply(this, arguments); return sign37(); }; }
const sign37 = nt24(function () { spr37('cardoorsign', CREW24.door[0], CREW24.door[1]); });
const table37 = nt24(function () { spr37('cardoortable', P37.table[0], P37.table[1]); });
const board37 = nt24(function () { const [x, y] = P37.board; spr37('chalkboard', x, y); const S = ART37.chalkboard; if (!S) return; const ox = Math.round(x - S.ax), oy = Math.round(y - S.ay);
  if (E37().deal) { g.fillStyle = '#f4f4e8'; for (const [i, j] of [[9, 8], [11, 8], [10, 9], [9, 10], [11, 10]]) g.fillRect(ox + i, oy + j, 1, 1); } });
const string37 = nt24(function () { const [x, y] = P37.string, k = R37.rattle > 0 ? Math.round(Math.sin(anim * 60)) : 0; spr37('bottlestring', x + k, y); });
const drum37 = nt24(function () { spr37('oildrum', P37.drum[0], P37.drum[1]); });
// ---- solid: the post, the table and the board (small, and you can see all of them) -------------------------------------------------------------
const SOLID37 = [[CREW24.door[0] - 3, CREW24.door[1] - 4, CREW24.door[0] + 3, CREW24.door[1] + 1], [P37.table[0] - 16, P37.table[1] - 7, P37.table[0] + 16, P37.table[1] + 1],
  [P37.board[0] - 8, P37.board[1] - 3, P37.board[0] + 8, P37.board[1] + 1]];
// ---- the morning after: their fire's ash (a thread of smoke) --------------------------------------------------------------------------------
{ const cf0 = crew24Fire; crew24Fire = function () { if (!(done37() && hour > 5 && hour < 9.5)) return cf0.apply(this, arguments); const [x, y] = CREW24.fire;
    g.fillStyle = 'rgba(70,50,36,.55)'; g.beginPath(); g.ellipse(x, y, 16, 6, 0, 0, 7); g.fill();
    for (let k = 0; k < 8; k++) { const a = k / 8 * 6.28, sx = Math.round(x + Math.cos(a) * 9), sy = Math.round(y + Math.sin(a) * 4); g.fillStyle = '#3a3634'; g.fillRect(sx - 2, sy - 2, 4, 3); g.fillStyle = '#8a8680'; g.fillRect(sx - 2, sy - 2, 4, 1); }
    g.fillStyle = '#2a2420'; g.fillRect(x - 5, y - 2, 10, 2); g.fillStyle = '#b8b0a8'; g.fillRect(x - 3, y - 2, 6, 1);
    for (let j = 0; j < 9; j++) { g.fillStyle = `rgba(210,206,200,${(.5 - j * .05).toFixed(2)})`; g.fillRect(Math.round(x + Math.sin(anim * 1.3 + j * .6) * (1 + j * .4)), y - 6 - j * 3, 1, 2); } }; }
// the chalk line sits under the quest line, not on it
{ const ms0 = marks24Sync; marks24Sync = function () { ms0(); const el = window.__marks24; if (el) el.style.top = document.body.classList.contains('hud23') ? 'clamp(100px,10vw,124px)' : 'clamp(62px,5.6vw,78px)'; }; }
// no generic camp right by their fire while this is going on (you sleep outside it, below)
{ const q = INTERACT.wild.find(q => q.label === 'to make camp'); if (q) { const w0 = q.when; q.when = function () { return w0.apply(this, arguments) && !(on37() && !done37() && Math.hypot(hero.x - CREW24.fire[0], hero.y - CREW24.fire[1]) < 260); }; } }
// ---- hooks ---------------------------------------------------------------------------------------------------------------------------------
if (!window.__k37) {
  const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { vw(items_, a, b, t, n); if (scene !== 'wild' || !on37()) return;
    if (Math.abs(CREW24.fire[0] - hero.x) > 520 || Math.abs(CREW24.fire[1] - hero.y) > 520) return;
    items_.push({x: P37.table[0], y: P37.table[1], hw: 18, hh: 22, d: table37}, {x: P37.board[0], y: P37.board[1], hw: 10, hh: 25, d: board37},
      {x: P37.string[0], y: P37.string[1], hw: 18, hh: 17, d: string37});
    if (!E37().oil) items_.push({x: P37.drum[0], y: P37.drum[1], hw: 8, hh: 20, d: drum37}); };
  const wb = wlBlock; wlBlock = function (x, y) { if (scene === 'wild' && on37() && Math.abs(x - 4040) < 140 && Math.abs(y - 2710) < 60) for (const [x0, y0, x1, y1] of SOLID37) if (x >= x0 && x <= x1 && y >= y0 && y <= y1) return true; return wb(x, y); };
  const sa = story13After; story13After = function (dt) { sa(dt); if (!story.s17 || !on37()) return; const e = E37(); R37.rattle = Math.max(0, R37.rattle - dt);
    if (scene !== 'wild' || cut || convo || CH17) return;
    if (!e.arr && (Math.hypot(hero.x - CREW24.fire[0], hero.y - CREW24.fire[1]) < 90 || Math.hypot(hero.x - 4108, hero.y - 2680) < 30 || (Math.abs(hero.x - P37.string[0]) < 26 && Math.abs(hero.y - P37.string[1]) < 14))) return arrive37();
    if (Math.abs(hero.x - P37.string[0]) < 16 && Math.abs(hero.y - P37.string[1]) < 8 && R37.rattle <= 0) R37.rattle = .8;
    if (R37.deal && !e.deal) { R37.deal = 0; return deal37(); } };
  const qt0 = questText; questText = function () { if (!story.s17 || !on37()) return qt0(); const e = E37(), s = R24();
    if (!e.done) { if (!e.arr) return qt0(); if (!e.rules) return 'A crew under the overpass. A car door nailed up by the pillar.';
      if (!e.kept) return 'Share the fire. Never ask a name. Always pay what you owe.'; if (!e.deal) return 'The lighthouse is dark.';
      if (!s.fridge24) return 'The drum\'s in their stash. The fridge is sitting on it.'; if (!e.oil) return 'The fridge is just a fridge now. The drum\'s under the span.';
      return 'Sleep outside their fire.'; }
    if (!s.lh24) return 'A drum of lamp oil, and a lighthouse standing dark on the heath.'; return qt0(); };
  window.__k37 = {ev: s => eval(s)};
}
