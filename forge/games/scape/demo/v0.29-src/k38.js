// =====================================================================================================================
// v0.29 · EP 12 "THE LIGHTHOUSE" (k38.js). M4, the road east. Heavy, then hopeful. Two nights.
//   A lighthouse on dry heath, no sea for days any way you walk. The keeper has lit it for forty-one years; his knees went and
//   last night it was dark. With the crew's drum of oil the boy lights it, and the night things press in all night, a ring of
//   eyes just past the beam. He keeps climbing the hundred and twelve steps with the can, and dawn shows nothing at all.
//   The second night the keeper can't climb, so the boy goes up alone. At the second dawn, from the lamp room, a scatter of
//   lights far off east on the fells: Kindlewick. The keeper makes him keep back one measure of oil, "for your own light".
// Reuses r24: keeper24 (re-dressed as folk-m4 row 4 via k36's sheet36 trick), LH24, the lh24 flag (beam, lightAt wrap,
//   lh24Flee). r24's own "carry the oil up" and logbook acts are replaced here.
// Hand-off in: S17().e37.done (ep 11, the drum of oil). Hand-off out: S17().e38 = {done: 1, ...}; story then leads east.
// =====================================================================================================================
const E38 = () => { const s = S17(); if (!s.e38 || typeof s.e38 !== 'object') s.e38 = {}; return s.e38; };
const on38 = () => !!story.s17 && !!(S17().e37 && S17().e37.done) && !E38().done;
const done38 = () => !!(story.s17 && S17().e38 && S17().e38.done);
// ---- art: the oil drum, the keeper's can, the lamp and its glow (art-m4/m4props.js, painted into own canvases) ---------------------
const ART38 = (() => {
  const hx = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const mix = (a, b, t) => { const p = hx(a), q = hx(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
  const RU = ['#d0904c', '#a8643a', '#7a4430'];
  const out = {};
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
  // a drum of lamp oil: what the crew trade for a favour, with a chalk mark on the lid
  mk('oildrum', 16, 21, 8, 20, S => {
    S.rect(1, 4, 14, 16, (i, j) => (j === 3 || j === 11) ? '#2a4a52' : i < 2 ? '#7ab0b0' : i > 11 ? '#2e5a62' : i < 5 ? '#5a9496' : '#407a80');
    S.ell(8, 4, 7, 2.5, (x, y) => y < 3 ? '#a8d0cc' : '#7ab0b0'); S.ell(11, 4, 1.2, .9, '#2a4a52');
    S.line(3, 3, 6, 5, '#f4f4e8'); S.line(3, 5, 6, 3, '#f4f4e8');
    S.ell(5, 15, 2, 1.5, RU[1]); S.rect(1, 19, 14, 1, '#1e3a40');
  }, {o: '#1e2a30', b: [[[-6, 0], [6, 0], [6, -3], [-6, -3]]], s: ['blob', 0, 0, 7, 2]});

  // ---------------------------------------------------------------- ep 12 · The Lighthouse
  // the keeper's oil can: dented red, brass long spout up-right, a handle on the back
  mk('oilcan', 14, 13, 6, 12, S => {
    S.ell(6, 8, 5, 4, (x, y) => y < 6 ? '#f08068' : x < 4 ? '#d85a4a' : x > 8 ? '#8a2a28' : '#b8403a');
    S.rect(1, 11, 10, 1, '#6a2224'); S.rect(4, 3, 4, 2, (i, j) => j === 0 ? '#ffe090' : '#c89a30');
    S.line(9, 6, 13, 1, '#e8c060'); S.line(9, 7, 12, 3, '#a87a28');
    S.line(1, 5, 0, 8, '#4a3a34'); S.px(1, 4, '#4a3a34'); S.px(2, 4, '#4a3a34');
    S.px(5, 9, '#f08068');                                                            // a dent catching the light
  }, {o: '#3a1a1a', b: [], s: ['blob', 0, 0, 4, 1]});

  // the lamp itself: a brass base and a ribbed glass lens round a flame
  mk('lamp', 26, 32, 13, 31, S => {
    S.rect(5, 24, 16, 7, (i, j) => j === 0 ? '#ffe090' : j === 6 ? '#6a4a1e' : i === 0 ? '#e8c060' : i === 15 ? '#8a6420' : '#c89a30');
    S.rect(8, 22, 10, 2, '#a87a28');
    S.ell(13, 13, 9, 10, (x, y) => { const rib = (y % 3 === 0); const c = x < 9 ? '#fff4c8' : x > 17 ? '#c8a050' : '#f0d488'; return rib ? mix(c, '#ffffff', .35) : c; });
    S.ell(13, 13, 3, 4.5, (x, y) => y < 11 ? '#ffffff' : '#ffe8a0'); S.px(13, 15, '#ff9a3a');
    S.rect(9, 2, 8, 2, (i, j) => j === 0 ? '#ffe090' : '#a87a28'); S.rect(12, 0, 2, 2, '#c89a30');
  }, {o: '#4a3010'});

  // the lamp-room glow: a soft round to lay over the lamp (translucent, no outline; anchor at its centre)
  mk('lampglow', 72, 72, 36, 36, S => {
    for (let y = 0; y < 72; y++) for (let x = 0; x < 72; x++) { const r = Math.hypot(x - 35.5, y - 35.5) / 36; if (r > 1) continue;
      const band = r < .25 ? .55 : r < .45 ? .32 : r < .7 ? .17 : .07;                 // stepped, so it stays pixel-art
      if (r > .7 && (x + y) % 2) continue;
      S.px(x, y, `rgba(255,214,120,${band})`); }
  }, {outline: false});

  } catch (e) { console.error('art38', e); }
  return out;
})();
function spr38(name, x, y, sc = 1) { const S = ART38[name]; if (!S) return; g.drawImage(S.cv, Math.round(x - S.ax * sc), Math.round(y - S.ay * sc), S.w * sc, S.h * sc); }
Object.assign(ITEMS, {measure38: {name: 'A measure of oil', key: true, d: 'A small bottle of lamp oil, stoppered with a rag. Not for the lighthouse.'}});
// ---- places: the foot of the tower ------------------------------------------------------------------------------------------------
// The door faces south (4704,2120). The drum stands to the left of it, the logbook hangs on the wall between, the keeper's
// chair is to the right. The old rummage barrel that stood in the doorway is moved off to the side so the door can be walked to.
const FOOT38 = {door: [4704, 2124], drum: [4672, 2132], log: [4688, 2124], keeper: [4740, 2134]};
{ const i = WL_PLACES.findIndex(p => p[0] === 'barrel' && p[1] === 4708 && p[2] === 2133); if (i >= 0) { WL_PLACES[i][1] = 4652; WL_PLACES[i][2] = 2122; } }
// r24's old lighthouse acts go; this episode stages its own
for (const lab of ['to carry the oil up', 'to read the logbook']) { const i = INTERACT.wild.findIndex(q => q.label === lab); if (i >= 0) INTERACT.wild.splice(i, 1); }
// the keeper: folk-m4 row 4 (white beard, yellow sou'wester and oilskin, a cane), through k36's sheet36 trick
if (typeof keeper24 !== 'undefined') { keeper24.row = 4; keeper24.sheet36 = true; keeper24.sheet2 = true; keeper24.x = FOOT38.keeper[0]; keeper24.y = FOOT38.keeper[1]; keeper24.face = -1; }
// ---- the lamp room (a room scene up top) -----------------------------------------------------------------------------------------
// 320x180: the glazing round the back (five panes, x 84..236, y 22..74), a brass rail, the iron floor (an oval, y 84..156), the lamp
// on its pedestal in the middle, the stair hatch at the front where you come up.
const LR38 = {lamp: [160, 116], hatch: [160, 148], entry: [184, 146], keeper: [212, 128], rng: null, panes: [[84, 28], [114, 28], [144, 32], [178, 28], [208, 28]], py: 22, ph: 52};
r17Make('lamp38', R => { const {q, P} = R; P(0, 0, 320, 180, '#06050a');
  // the walls curving away either side
  for (let x = 62; x < 258; x++) { const d = Math.abs(x - 160) / 98; q.fillStyle = `rgb(${Math.round(42 - 22 * d)},${Math.round(40 - 22 * d)},${Math.round(52 - 22 * d)})`; q.fillRect(x, 14, 1, 76 + Math.round(12 * (1 - d * d))); }
  // the iron frame of the glazing, a lit top lip
  P(80, 16, 160, 6, '#2a2632'); P(80, 16, 160, 1, '#6a6474'); P(80, 74, 160, 4, '#2a2632');
  for (const [x, w] of LR38.panes) { P(x - 3, 20, 3, 56, '#3a3644'); P(x - 3, 20, 1, 56, '#7a7486'); P(x + w, 20, 3, 56, '#3a3644'); }
  // the brass rail and the low wall under the glass
  P(76, 78, 168, 10, '#4a3a2c'); P(76, 78, 168, 1, '#8a6a44'); P(76, 82, 168, 2, '#c8a048'); P(76, 82, 168, 1, '#ecd078'); P(76, 87, 168, 1, '#2a1e16');
  // the floor: an oval of iron grating, lit from the lamp
  for (let y = 86; y < 160; y++) for (let x = 64; x < 256; x++) { const e = ((x - 160) / 94) ** 2 + ((y - 120) / 38) ** 2; if (e > 1) continue;
    const grid = (x % 6 === 0 || y % 4 === 0); const l = Math.max(0, 1 - Math.hypot(x - 160, (y - 116) * 2) / 110);
    const c = grid ? [30, 28, 36] : [58 + 40 * l, 54 + 32 * l, 62 + 14 * l]; if (e > .9) { c[0] *= .6; c[1] *= .6; c[2] *= .7; }
    q.fillStyle = `rgb(${c.map(v => Math.round(v)).join(',')})`; q.fillRect(x, y, 1, 1); }
  // the hatch: a round hole, the top of the spiral stair going down into the dark, a rail round half of it
  for (let y = 140; y < 156; y++) for (let x = 144; x < 177; x++) { const e = ((x - 160) / 15) ** 2 + ((y - 148) / 7) ** 2; if (e > 1) continue; q.fillStyle = e > .8 ? '#5a5464' : y < 146 ? '#0a080e' : (x + y) % 5 === 0 ? '#2a2632' : '#141218'; q.fillRect(x, y, 1, 1); }
  P(146, 147, 4, 2, '#4a4252'); P(152, 150, 5, 2, '#4a4252'); P(160, 152, 5, 1, '#3a3442');   // steps going round and down
  // a cup on the rail, his old coat on a hook, a rag
  P(96, 76, 4, 3, '#d8d0c0'); P(96, 76, 4, 1, '#f4ecdc'); P(226, 50, 8, 22, '#d4aa38'); P(226, 50, 8, 2, '#f4dc7a'); P(233, 52, 1, 20, '#9a7a20'); P(110, 124, 7, 3, '#8a7a6a');
  // blocking: everything off the oval; the lamp pedestal; the hatch hole
  R.blk.push([[0, 0], [320, 0], [320, 90], [0, 90]], [[0, 0], [70, 0], [70, 180], [0, 180]], [[250, 0], [320, 0], [320, 180], [250, 180]], [[0, 157], [320, 157], [320, 180], [0, 180]],
    [[70, 90], [110, 90], [70, 108]], [[210, 90], [250, 90], [250, 108]], [[70, 136], [100, 157], [70, 157]], [[250, 136], [220, 157], [250, 157]],
    [[146, 104], [174, 104], [174, 119], [146, 119]], [[146, 143], [174, 143], [174, 154], [146, 154]]); },
  {entry: LR38.entry, exit: {x0: -60, x1: -50, y0: -60, y1: -50}, lights: [[160, 80, 60, .5]]});
ROOMS17.push('lamp38'); INTERACT.lamp38 = INTERACT.lamp38 || [];
SCENES.lamp38 = {w: 320, h: 180, room: true, doors: []};
// the keeper comes up the first time, slow, a hand on the rail; then he goes down while he still can
const keeper38 = npc17('keeper38', 'lamp38', LR38.keeper[0], LR38.keeper[1], 4, true, () => on38() && E38().n === 1 && !E38().kdown, f => say2([['keeper24', ['Hundred and twelve. Took me twenty minutes. Used to take me two.', 'Go on. She knows what to do. Mostly she does it herself.'][f.line++ % 2]]]), {face: -1});
keeper38.sheet36 = true;
SPK.keeper38 = () => [keeper38.x, keeper38.y, keeper38.y - 31];
// ---- state -------------------------------------------------------------------------------------------------------------------------
const R38 = {took: 0, fl: 0};
const W38 = n => n === 1 ? 3 : 2;                                  // fills a night takes: three the first, two the second
const NK38 = h => h < 12 ? h + 24 : h;                             // night order: 19 < 23 < 1 < 5
const T38 = {1: [0, 23.1, 2.2], 2: [0, .6]};                       // where the clock lands after each fill (the last fill brings the dawn)
const night38 = () => { const e = E38(); return on38() && e.met && !(e.n === 1 ? e.dawn1 : e.dawn2) && (e.n === 1 || e.day); };
const lit38 = () => !!R24().lh24;
function to38(h) { if (NK38(h) > NK38(hour)) hour = h; }
// ---- the keeper at the foot ------------------------------------------------------------------------------------------------------------
const after38 = () => done38() && !!(S17().e40 && S17().e40.done);   // r2 · later visits: ep 13 done
function keeperTalk38(f) { const e = E38(), s = R24();
  if (!on38() && !done38()) {          // before the oil comes: just what happened, nothing asked
    return say2(!s.keeper24 ? [['keeper24', 'Forty-one years I\'ve lit her. Every night.'], ['keeper24', 'Last night I got halfway up and my knees said no. First dark night since my dad\'s time.'],
      ['boy', 'There\'s no sea. Not for days, any way you walk.'], ['keeper24', 'Ships\'d think there was nothing here. Can\'t have that.']]
      : [['keeper24', ['Dark again tonight. Two nights. Never been two.', 'Knees. Don\'t get old. Or do. Better than the other thing.', 'Forty-one years. I kept count on the stairs, not the years.'][f.line++ % 3]]], () => { s.keeper24 = 1; saveGame('keeper'); });
  }
  if (done38() && after38() && !e.kAfter) { e.kAfter = 1; return say2([['keeper24', 'Lit her every night since. I go up on my hands and knees. Takes me all evening.']]); }
  if (done38()) return say2([['keeper24', [after38() ? 'She\'ll go tonight. Takes me all evening, but she goes.' : 'She\'ll go tonight. I\'ll sit at the bottom and listen to her turn.', 'Forty-two years. Some of it yours.', 'Mind the oil. It\'s not for anything but you.'][f.line++ % 3]]]);
  if (!e.met) return meet38();
  if (e.n === 1 && !e.dawn1) return say2([['keeper24', ['Hundred and twelve. Count them. It helps.', 'Listen to her going round. That ticking. Forty-one years of that.', 'Don\'t mind them out there. They don\'t come into the light. Never have.'][f.line++ % 3]]]);
  if (e.dawn1 && !e.day) return day38();
  if (e.n === 2 && !e.dawn2) return say2([['keeper24', ['I can tell she\'s going from down here. That\'s enough. That\'s plenty.', 'It\'s daft. I know it\'s daft.', 'My dad lit her for nobody too. Thirty years of nobody.'][f.line++ % 3]]]);
  if (e.dawn2) return end38();
}
{ const q = INTERACT.wild.find(q => q.label === 'to talk' && typeof q.x === 'function' && typeof keeper24 !== 'undefined' && q.x() === keeper24.x && q.y() === keeper24.y);
  if (q) q.act = function () { keeper24.hop = .2; keeperTalk38(keeper24); }; }
function meet38() { const e = E38(), s = R24(); s.keeper24 = 1;
  say2([['boy', 'You roll the drum the last bit across the heath. It sloshes. He knows the sound of it before he turns round.'], ['keeper24', 'That\'s oil.'], ['keeper24', '...That\'s a whole drum of oil.'],
    ['keeper24', 'Forty-one years I\'ve lit her. Last night I got halfway up and my knees said no. First dark night since my dad\'s time.'],
    ['boy', 'There\'s no sea. Not for days, any way you walk.'], ['keeper24', 'No. There isn\'t.'], ['ranger', '...'],
    ['boy', 'He holds out a red oil can, the paint worn off where his hand goes. He doesn\'t say anything. His hand shakes a bit.']],
    () => { e.met = 1; e.n = 1; const dusk = NK38(hour) < 18.9; if (dusk) card32('The afternoon goes by at the foot of the tower. He talks about the weather, which is the same every day, and you listen anyway.', () => { hour = 18.95; }, () => { questSync(); saveGame('lh-met'); });
      else { questSync(); saveGame('lh-met'); } }); }
// the day between: his knees are done; the logbook; the Ranger says what everyone would say
function day38() { const e = E38();
  say2([['boy', 'He\'s in his chair by the door. He doesn\'t get up. He tries, once, and then he doesn\'t.'], ['keeper24', 'Knees are done. Properly, this time.'], ['keeper24', 'You kept her going. All night. I counted every step from down here.'],
    ['ranger', 'There\'s no ships, mate. There\'s no sea.'], ['ranger', 'Nobody saw it. Nobody was ever going to.'], ['keeper24', 'I know.'], ['boy', '...'],
    ['boy', 'He holds out the can again. Then he looks at it, and puts it down by the drum, where you can reach it.']],
    () => card32('You sleep the day away on the floor inside the door. The wind goes round and round the tower and never gets in.', () => { e.day = 1; e.n = 2; e.lit = 0; e.w = 0; e.low = 0; e.can = 0; hour = 18.95; },
      () => { questSync(); saveGame('lh-day'); })); }
function end38() { const e = E38(), s = S17();
  say2([['boy', 'He\'s still in his chair. He\'s been looking at the top of the tower all night. You can tell.'], ['boy', 'There were lights. Out east, on the fells. A whole town of them, still burning when the sun came up.'],
    ['keeper24', 'Kindlewick, that\'ll be. They never let theirs go out either.'], ['keeper24', 'Never seen them myself. Never been up there at the right hour, I suppose. Always busy with her.'],
    ['boy', 'He fills a little bottle from the drum. One measure, no more. Stops it with a rag.'], ['keeper24', 'Here. Not for her.'], ['keeper24', 'For your own light.'],
    ['boy', 'You go to give it back. He\'s already looking at the tower again.']],
    () => { items.add('measure38'); if (items.has('lantern17') && !items.has('oil17')) items.add('oil17'); e.measure = 1; e.done = 1; s.e38.done = 1; R24().lh24 = true; uiSync(); questSync(); saveGame('lh-done');
      say('The lighthouse stands behind you. East, the fells.', 3.4); }); }
// ---- the foot: the drum, the logbook, the door -----------------------------------------------------------------------------------------
INTERACT.wild.push({x: FOOT38.drum[0], y: FOOT38.drum[1] + 6, r: 14, label: () => E38().can ? 'to look at the drum' : 'to fill the can', badge: [FOOT38.drum[0], FOOT38.drum[1] - 30],
  when: () => on38() && E38().met && (!E38().dawn1 || E38().day),
  act() { const e = E38(); if (e.can) return say2([['boy', 'The can\'s full. It pulls your arm straight.']]);
    if (!night38()) return say2([['boy', 'The drum. Still most of it left. It sloshes when the wind leans on it.']]);
    const k = (e.fills = (e.fills || 0) + 1); e.can = 1;
    say2([[['boy', 'You tip the drum and the oil comes out slow, gold, into the can. It glugs like it\'s been waiting.']], [['boy', 'The can again. Your hands know how now.']],
      [['boy', 'Oil in the can. Out past the light, something moves, and then doesn\'t.']], [['boy', 'The can. The drum\'s lighter. You\'re not.']]][(k - 1) % 4], () => questSync()); }});
INTERACT.wild.push({x: FOOT38.log[0], y: FOOT38.log[1] + 8, r: 12, label: 'to read the logbook', badge: [FOOT38.log[0] - 4, FOOT38.log[1] - 26], when: () => onRoad24() && (!!R24().keeper24 || on38() || done38()),
  act() { const e = E38(); if (e.measure && after38()) return say2([['boy', 'Your two lines. Under them, in his hand, shaky, one word a night: "Lit." "Lit." "Lit."']]); say2(e.measure ? [['boy', 'Forty-one years of his: "No ships again." Then two lines in yours.'], ['boy', '"No ships again. Lit all night." And under it: "Lights on the fells."']]
    : e.dawn1 ? [['boy', 'Forty-one years in one hand: "No ships again." "No ships again." "No ships again."'], ['boy', 'Last night\'s line is in the same hand, shakier: "No ships again. Lit all night."']]
    : [['boy', 'A logbook on a nail by the door. Every line the same, forty-one years of it: "No ships again."'], ['boy', 'The last line is just a date.']]); }});
// the door: up the hundred and twelve steps (a card), into the lamp room
function climb38() { const e = E38(), k = (e.climbs = (e.climbs || 0) + 1);
  const t = e.n === 2 && e.lit + e.w === 0 ? 'A hundred and twelve steps. Nobody behind you this time.' : k === 1 ? 'A hundred and twelve steps. He comes up behind you, one at a time, a hand on the rail, and doesn\'t let you wait.'
    : ['A hundred and twelve. You count them out loud now.', 'A hundred and twelve. Your legs burn. The can bangs your knee every fourth step.', 'A hundred and twelve. The wind leans on the tower and the whole stair hums.'][k % 3];
  runCut([{at: 0, fn: () => { talkClose(); document.body.classList.add('carding'); }}, {at: 0, dur: .9, during: k => { cardDim = k; }},
    {at: 1.1, fn: () => { cardText = t; }}, {at: 4.3, fn: () => { cardText = ''; __scape.setScene('lamp38', LR38.entry[0], LR38.entry[1], 0); }},
    {at: 4.5, dur: 1.1, during: k => { cardDim = 1 - k; if (k > .5) document.body.classList.remove('carding'); }},
    {at: 5.7, fn: () => { cardDim = 0; document.body.classList.remove('carding'); questSync(); }}]); }
INTERACT.wild.push({x: FOOT38.door[0], y: FOOT38.door[1] + 8, r: 15, label: 'to climb', badge: [FOOT38.door[0], FOOT38.door[1] - 44],
  when: () => night38() && (E38().can || E38().lit), act: () => climb38()});
// the hatch: back down
function down38() { runCut([{at: 0, fn: () => { talkClose(); document.body.classList.add('carding'); }}, {at: 0, dur: .8, during: k => { cardDim = k; }},
  {at: .9, fn: () => { cardText = 'Down. A hundred and twelve, round and round.'; }}, {at: 3.2, fn: () => { cardText = ''; __scape.setScene('wild', FOOT38.door[0], FOOT38.door[1] + 14, 0); }},
  {at: 3.4, dur: 1, during: k => { cardDim = 1 - k; if (k > .5) document.body.classList.remove('carding'); }},
  {at: 4.5, fn: () => { cardDim = 0; document.body.classList.remove('carding'); questSync(); }}]); }
INTERACT.lamp38.push({x: LR38.hatch[0] - 22, y: LR38.hatch[1] - 2, r: 14, label: 'to go down', badge: [LR38.hatch[0], LR38.hatch[1] - 18], when: () => true, act: () => down38()});
// the lamp: light it, fill it, or just stand with it
INTERACT.lamp38.push({x: LR38.lamp[0], y: LR38.lamp[1] + 8, r: 16, label: () => { const e = E38(); return !night38() ? 'to look at the lamp' : !e.lit ? (e.can ? 'to light the lamp' : 'to look at the lamp') : e.low && e.can ? 'to fill the lamp' : 'to look at the lamp'; },
  badge: [LR38.lamp[0], LR38.lamp[1] - 70], when: () => true, act: () => lamp38()});
function lamp38() { const e = E38();
  if (!night38()) return say2([['boy', e.dawn2 ? 'Out east, the lights on the fells are going pale in the sun. Still there, though.' : 'Cold brass. Glass all round it in rings, like ripples. It holds the morning in it and does nothing with it.']]);
  if (!e.lit && !e.can) return say2([['boy', 'The lamp, cold. Brass and glass in rings. The well under the wick is dry.']]);
  if (!e.lit) { e.lit = 1; e.can = 0; R24().lh24 = true;
    const lines = e.n === 1 ? [['boy', 'Oil in the well. He shows you the wick: trim it square, not too short. He watches your hands, not the lamp.'], ['boy', 'The wick takes. The big glass starts to turn, slow, like it remembers how.'],
        ['keeper24', 'There she goes.'], ['boy', 'Out on the heath, the light goes round. It lands on nothing, and nothing, and nothing.'], ['keeper24', 'I\'ll go down while I\'ve still got the knees for it. You\'re right, up here.']]
      : [['boy', 'Oil in the well. Trim the wick square, not too short. Nobody watching your hands this time.'], ['boy', 'It takes. The glass starts to turn.'], ['boy', 'Somewhere at the bottom of a hundred and twelve steps, an old man sits up when it starts ticking.']];
    return say2(lines, () => { if (e.n === 1) e.kdown = 1; burn38(); }); }
  if (e.low && e.can) { e.can = 0; e.low = 0;
    return say2([[['boy', 'The flame\'s down to a blue bead. You fill the well. It drinks, and comes back up gold.']], [['boy', 'Fill. Trim. The flame stands up again. The beam goes back out over nothing.']],
      [['boy', 'You fill it. Your hands are oily to the wrist now. They\'ll stay that way a while.']]][(e.w || 0) % 3], () => burn38()); }
  say2([[e.low ? ['boy', 'The flame\'s low. Down to a bead. The can\'s at the bottom with the drum.'] : ['boy', 'The glass goes round. Every time the beam comes past the window you see your own face in it, and then the dark.']]]); }
// after each fill the night moves on: a card, the clock, the lamp burning down
function burn38() { const e = E38(), n = e.n, w = (e.w = (e.w || 0) + 1);
  if (w >= W38(n)) return dawn38();
  const t = n === 1 ? ['Hours. The beam goes round. Out on the heath, things gather at the edge of it, and wait.', 'Hours. They\'ve come closer. A ring of them now, just past where the light lands. Eyes, mostly.'][w - 1]
    : 'Hours. Up here there\'s the lamp ticking, and your own breathing, and out past the beam, something circling.';
  card32(t, () => { to38(T38[n][w]); e.low = 1; }, () => { questSync(); saveGame('lh-burn'); say2([['boy', 'The flame\'s sinking. Down to a bead.']]); }); }
function dawn38() { const e = E38(), n = e.n;
  if (n === 1) return card32('Grey, then less grey. The heath comes up out of the dark, flat to the edge of the world, and empty.', () => { e.dawn1 = 1; e.low = 0; R24().lh24 = false; hour = 6.1; },
    () => say2([['boy', 'Nothing out there. Not a ship. Not anything.'], ['boy', 'The things in the dark went off as the sky went grey. They didn\'t hurry.'], ['boy', 'You turn the lamp down. It goes out like a breath.']], () => { questSync(); saveGame('lh-dawn1'); }));
  card32('Grey, then gold. The sun comes up behind something far off to the east, and for a minute you don\'t look at the sun.', () => { e.dawn2 = 1; e.low = 0; hour = 6.1; },
    () => say2([['boy', 'Out east, on the fells, days off: lights. A scatter of them. A whole town, still burning in the morning.'], ['boy', 'Small as sparks. Steady. Somebody over there keeps lights too.'],
      ['boy', 'You stay up there till they go pale in the sun. Then you turn the lamp down.']], () => { questSync(); saveGame('lh-dawn2'); })); }
// ---- the Ranger waits at the foot (out of the party up top; back in at the bottom) ----------------------------------------------------------
{ const se = sceneEntered; sceneEntered = function (from) { const r = se(from);
    if (scene === 'lamp38') { const i = party.findIndex(q => q.id === 'ranger'); if (i >= 0) { party.splice(i, 1); R38.took = 1; } }
    if (from === 'lamp38' && scene === 'wild' && R38.took) { R38.took = 0; rangerNpc.x = hero.x + 18; rangerNpc.y = hero.y + 4; addParty('ranger', true); const q = party.find(z => z.id === 'ranger'); if (q) { q.x = hero.x + 18; q.y = hero.y + 4; q.wait = .001; } }
    return r; }; }
// ---- drawing ------------------------------------------------------------------------------------------------------------------------------
const drum38Draw = nt24(function () { const [x, y] = FOOT38.drum; spr38('oildrum', x, y); if (!E38().can && on38() && E38().met) spr38('oilcan', x + 12, y + 2); });
const log38Draw = nt24(function () { const [x, y] = FOOT38.log; g.fillStyle = '#2a1c14'; g.fillRect(x - 3, y - 20, 7, 9); g.fillStyle = '#d8ccb0'; g.fillRect(x - 2, y - 19, 5, 7); g.fillStyle = '#8a7a64'; g.fillRect(x - 1, y - 17, 3, 1); g.fillRect(x - 1, y - 15, 3, 1); g.fillStyle = '#6a6a72'; g.fillRect(x, y - 21, 1, 1); });
// the ring of eyes past the light: closer when the flame is low, gone off where the beam lands, gone at dawn
function eyes38Draw() { const e = E38(), n = chNight(); if (!night38() || !lit38() || n < .5) return; const [cx, cy] = FOOT38.door, low = e.low ? 1 : 0;
  for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283 + Math.sin(anim * .07 + i) * .2, r = 172 + 34 * Math.sin(anim * .23 + i * 2.1) - 46 * low, x = Math.round(cx + Math.cos(a) * r), y = Math.round(cy + Math.sin(a) * r * .62);
    if (lh24Lit(x, y + 30) && Math.hypot(x - cx, (y - cy) * 1.6) > 140) continue; const bl = Math.sin(anim * 1.3 + i * 4.7) > .93; if (bl) continue;
    const k = (.55 + .35 * Math.sin(anim * .9 + i)) * Math.min(1, (n - .5) * 3); g.fillStyle = `rgba(236,250,214,${k.toFixed(2)})`; g.fillRect(x - 2, y, 2, 1); g.fillRect(x + 2, y, 2, 1); g.fillStyle = `rgba(180,230,190,${(.35 * k).toFixed(2)})`; g.fillRect(x - 3, y, 1, 1); g.fillRect(x + 4, y, 1, 1); } }
function beamLow38(fn) { return function () { if (!E38().low || !on38()) return fn.apply(this, arguments); g.save(); const f0 = g.filter && g.filter !== 'none' ? g.filter + ' ' : ''; g.filter = f0 + 'brightness(.38)'; try { return fn.apply(this, arguments); } finally { g.restore(); } }; }
lh24Beam = beamLow38(lh24Beam);
// up top: the sky in the panes (the night, the beam sweeping past, the grey dawn, the lights on the fells), the lamp lit or cold
function sky38(x, y, w, h) { const e = E38(), n = chNight(), lit = lit38() && n > .3, day = 1 - n;
  const top = [Math.round(14 + 120 * day), Math.round(16 + 140 * day), Math.round(34 + 170 * day)], bot = [Math.round(30 + 170 * day), Math.round(28 + 130 * day), Math.round(44 + 120 * day)];
  for (let j = 0; j < h - 12; j++) { const t = j / (h - 12); g.fillStyle = `rgb(${top.map((v, i) => Math.round(v + (bot[i] - v) * t)).join(',')})`; g.fillRect(x, y + j, w, 1); }
  g.fillStyle = `rgb(${Math.round(16 + 60 * day)},${Math.round(14 + 50 * day)},${Math.round(20 + 30 * day)})`; g.fillRect(x, y + h - 12, w, 12);   // the heath, flat to the edge
  g.fillStyle = `rgb(${Math.round(30 + 110 * day)},${Math.round(26 + 90 * day)},${Math.round(30 + 50 * day)})`; g.fillRect(x, y + h - 12, w, 1);
  if (n > .5) for (let i = 0; i < 6; i++) { const sx = x + ((i * 37 + x * 3) % w), sy = y + 3 + ((i * 23 + x) % (h - 20)); if (Math.sin(anim * 2 + i + x) > -.6) { g.fillStyle = 'rgba(230,230,255,.7)'; g.fillRect(sx, sy, 1, 1); } }
  if (e.dawn2 && !done38() || e.dawn2 && scene === 'lamp38') { if (x >= 178) for (let i = 0; i < 9; i++) { const lx = x + 3 + ((i * 7 + (x - 178) * 2) % (w - 6)), ly = y + h - 15 - ((i * 5) % 4) - (x > 200 ? 2 : 0); const k = .6 + .4 * Math.sin(anim * 3 + i * 2);
      g.fillStyle = `rgba(255,214,130,${k.toFixed(2)})`; g.fillRect(lx, ly, 1, 1); } if (x >= 178) { g.fillStyle = 'rgba(120,110,130,.9)'; g.fillRect(x, y + h - 16, w, 1); g.fillRect(x + 4, y + h - 17, w - 10, 1); g.fillRect(x + 10, y + h - 18, w - 20, 1); } }
  if (lit) { const ph = ((anim * .45 / 6.283) % .5) * 2, bx = x - 60 + ph * 420 - (x - 84) * 1.2; const a0 = E38().low && on38() ? .25 : .6;
    const gr = g.createLinearGradient(bx - 18, 0, bx + 18, 0); gr.addColorStop(0, 'rgba(255,230,160,0)'); gr.addColorStop(.5, `rgba(255,230,160,${a0})`); gr.addColorStop(1, 'rgba(255,230,160,0)');
    g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.globalCompositeOperation = 'lighter'; g.fillStyle = gr; g.fillRect(bx - 18, y, 36, h); g.restore(); }
  if (e.low && night38() && x !== 144 && n > .5) { const i = (x * 7) % 5; const ex = x + 4 + (i * 5) % (w - 8), ey = y + h - 9; if (Math.sin(anim * 1.1 + x) < .9) { g.fillStyle = 'rgba(220,236,210,.8)'; g.fillRect(ex, ey, 1, 1); g.fillRect(ex + 3, ey, 1, 1); } } }
function room38Draw() { for (const [x, w] of LR38.panes) sky38(x, LR38.py, w, LR38.ph);
  const n = chNight(), dk = Math.max(0, Math.min(.55, n * .6 - (lit38() ? .3 : 0))); if (dk > 0) { g.fillStyle = `rgba(8,8,24,${dk.toFixed(2)})`; g.fillRect(60, 86, 200, 74); } }
function lampItem38() { const [x, y] = LR38.lamp, e = E38(), on = lit38() && chNight() > .3 && scene === 'lamp38', fl = .85 + .15 * Math.sin(anim * 7) * Math.sin(anim * 3.1);
  g.fillStyle = 'rgba(10,8,16,.5)'; g.beginPath(); g.ellipse(x, y + 2, 18, 5, 0, 0, 7); g.fill();
  g.fillStyle = '#2a2632'; g.fillRect(x - 13, y - 14, 26, 15); g.fillStyle = '#5a5464'; g.fillRect(x - 13, y - 14, 26, 2); g.fillStyle = '#1a1820'; g.fillRect(x - 13, y, 26, 1); g.fillStyle = '#3e3a48'; g.fillRect(x - 11, y - 10, 2, 9); g.fillRect(x + 9, y - 10, 2, 9);   // the pedestal
  g.save(); if (!on) { const f0 = g.filter && g.filter !== 'none' ? g.filter + ' ' : ''; g.filter = f0 + 'saturate(.45) brightness(.62)'; } spr38('lamp', x, y - 13, 2); g.restore();
  if (on) { const lowK = e.low && on38() ? .45 : 1; g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = Math.min(1, .55 * fl * lowK); spr38('lampglow', x, y - 44, 1.3); g.restore();
    const sx = Math.round(Math.cos(anim * .45) * 9); g.fillStyle = `rgba(255,255,230,${(.7 * lowK).toFixed(2)})`; g.fillRect(x + sx - 1, y - 54, 3, 24); }
  else { g.fillStyle = 'rgba(200,210,230,.25)'; g.fillRect(x - 6, y - 52, 2, 12); } }
{ const ro = roomOver17; roomOver17 = function (cx, cy) { ro(cx, cy); if (scene === 'lamp38') room38Draw(); }; }
// the lamp room glass at the top of the tower: dark until it's lit (the old build had it always glowing)
{ const nl = n18Lights; n18Lights = function () { const L = nl(); if (lit38() || !story.s17) return L; return L.filter(q => !(q[0] === LH18.x && q[1] === LH18.y - 76)); }; }
// ---- hooks ----------------------------------------------------------------------------------------------------------------------------------
if (!window.__k38) {
  const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { vw(items_, a, b, t, n); if (scene !== 'wild') return; const near = (x, y, r) => Math.abs(x - hero.x) < r && Math.abs(y - hero.y) < r;
    if (near(LH24.x, LH24.y, 600) && (on38() || done38())) items_.push({x: FOOT38.drum[0], y: FOOT38.drum[1], hw: 8, hh: 20, d: drum38Draw});
    if (near(LH24.x, LH24.y, 600)) items_.push({x: FOOT38.log[0], y: FOOT38.log[1] - 10, hw: 4, hh: 10, d: log38Draw});
    if (near(LH24.x, LH24.y, 700) && night38()) items_.push({x: hero.x, y: hero.y + 4000, hw: 1, hh: 1, d: eyes38Draw}); };
  const i13 = items13; items13 = function (out, a, b, t) { i13(out, a, b, t); if (scene !== 'lamp38') return; out.push({x: LR38.lamp[0], y: LR38.lamp[1], hw: 26, hh: 70, d: lampItem38}); };
  // the foot of the tower is kept: a small lantern by the door, night things won't come into it (they wait just past it)
  { const la = lightAt; lightAt = function (x, y) { if (on38() && scene === 'wild' && Math.hypot(x - FOOT38.door[0], (y - FOOT38.door[1]) * 1.3) < 96) return true; return la(x, y); }; }
  { const q = INTERACT.wild.find(q => q.label === 'to make camp'); if (q) { const w0 = q.when; q.when = () => w0() && !((on38() || done38()) && Math.hypot(hero.x - LH24.x, hero.y - LH24.y) < 150); } }
  const sa = story13After; story13After = function (dt) { sa(dt); if (!story.s17) return; const e = E38();
    if (!on38()) return;
    // the night is held while there's lamp left to keep: it doesn't get light until the last fill
    if (night38() && e.lit && NK38(hour) > NK38(5.0) && NK38(hour) < 30) hour = 5.0;
    if (e.n === 2 && e.dawn2 && scene === 'wild' && !e.endSaid && !cut && !convo && Math.hypot(hero.x - FOOT38.door[0], hero.y - FOOT38.door[1]) < 80) { e.endSaid = 1; end38(); }
    if (e.dawn1 && !e.day && scene === 'wild' && !e.daySaid && !cut && !convo && Math.hypot(hero.x - FOOT38.door[0], hero.y - FOOT38.door[1]) < 80) { e.daySaid = 1; day38(); } };
  const qt0 = questText; questText = function () { if (!story.s17) return qt0(); const s = S17(), e = E38();
    if (done38()) { if (s.roadhouse || s.kwGate) return qt0(); return 'Kindlewick\'s lights, far off on the fells. East.'; }
    if (!on38()) return qt0();
    if (!e.met) return 'A drum of lamp oil, and a lighthouse with no sea.';
    if (e.dawn2) return scene === 'lamp38' ? 'Lights on the fells. A whole town of them.' : 'He\'s still in his chair by the door.';
    if (e.dawn1 && !e.day) return scene === 'lamp38' ? 'No ships. Not one.' : 'No ships. Not one. He\'s by the door.';
    if (scene === 'lamp38') return !e.lit ? (e.n === 2 ? 'Second night. On your own.' : 'The lamp, cold.') : e.low ? (e.can ? 'The flame\'s down to a bead.' : 'The flame\'s down to a bead. The oil\'s at the bottom.') : 'The beam goes round. It lands on nothing.';
    if (e.can) return 'A hundred and twelve steps.'; if (e.lit && e.low) return 'The lamp\'s burning down. The drum\'s by the door.';
    return e.n === 2 ? 'Second night. The can, the drum, the stairs.' : 'The can\'s empty. The drum\'s full.'; };
  window.__k38 = {ev: s => eval(s)};
}
// ---- weld fixes v0.29 (checker r1): long cards wrap; the crew fire is solid ------------------------------------------------------
(function () { const st = document.createElement('style'); st.textContent = '#card{white-space:normal;max-width:min(880px,84vw);width:max-content}'; document.head.appendChild(st);
  const wb = wlBlock; wlBlock = function (x, y) { if (scene === 'wild' && Math.abs(x - CREW24.fire[0]) < 11 && y > CREW24.fire[1] - 8 && y < CREW24.fire[1] + 5) return true; return wb.apply(this, arguments); }; })();
