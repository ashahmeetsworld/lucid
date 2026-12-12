// =====================================================================================================================
// v0.29 · EP 18 "BAD PAPERS" (k45.js). M7, Kindlewick, day. Heavy, a choice.
//   They come up from under the square to a town that's decided it was them. The ferry wants papers from a line he hasn't got.
//   The papermaker (stubs17 paperF, k26 price) has moved her vat out into the yard by Render Row, sheets pegged on a line like
//   washing. She can't make him his own papers. She can make him somebody else's: she lifts a sheet out of the vat, a whole life
//   stamped and filled in, the name on it run in the wet so you can't read it. Take the name (S17().papers = 'false': on deck,
//   answering to it) or keep your own (S17().papers = 'cargo': the only berth is below, no window, a number on a tag).
//   Either way, at the south gate a runner brings the word and the leaves swing shut from outside, papers or no. A crate's been
//   left in the arch for the witch: her circle's put her out for going under alone, the badge unpicked off her blazer.
//   The postern's been boarded too. The only way out is back down, to the smugglers' tunnels they passed at the bottom.
// Hand-off in: S17().e44.done (ep 17). Hand-off out: S17().e45 = {done: 1}, S17().papers = 'false' | 'cargo'.
// =====================================================================================================================
const E45 = () => { const s = S17(); if (!s.e45 || typeof s.e45 !== 'object') s.e45 = {}; return s.e45; };
const pre45 = () => !!story.s17 && !!(S17().e44 && S17().e44.done);
const on45 = () => pre45() && !E45().done;
const done45 = () => pre45() && !!E45().done;
// ---- the place: her yard, at the end of the street by the render vats (water from the vat house, fire for the press) -----------
// She stands behind her vat, the drying line behind her along the kerb, sheets pegged on it. The press sits on her other side.
const YARD45 = {pm: [4896, 1074], vat: [4930, 1090], line: [4866, 4950, 1056], press: [4862, 1080]};
const GATE45 = {x: 4462, y: 1622, x0: 4440, x1: 4484};      // the south arch (k40 KW40.south)
const CRATE45 = [4408, 1550];                                // left against the gatehouse, inside, for the young lady
const PAPER45 = {pic: 0, picT: 0, shut: 0, runner: null};    // pic: the close-up, 0..1; shut: the leaves, 0 open .. 1 shut
const dk45 = c => { const n = chNight(); return n > .2 ? nDim25(c, n) : c; };
const R45 = (x, y, w, h, c) => { g.fillStyle = dk45(c); g.fillRect(Math.round(x), Math.round(y), w, h); };
// ---- her things ----------------------------------------------------------------------------------------------------------------
function vat45Draw() { const [x, y] = YARD45.vat;
  R45(x - 15, y - 13, 30, 14, '#5a4030'); R45(x - 15, y - 13, 30, 2, '#8a6444'); R45(x - 14, y - 1, 28, 2, '#3a281c');          // a timber vat, hooped
  R45(x - 15, y - 8, 30, 1, '#2e2a26'); R45(x - 15, y - 4, 30, 1, '#2e2a26');
  R45(x - 13, y - 12, 26, 4, '#d8d4c0'); for (let i = 0; i < 26; i += 3) R45(x - 13 + i, y - 12 + ((i * 7 + (anim * 2 | 0)) % 4 > 2 ? 1 : 0), 1, 1, '#f2eedc');   // pulp, grey-white
  R45(x + 9, y - 22, 2, 12, '#6e4a2c'); R45(x + 5, y - 23, 10, 2, '#8e6844'); }                                                    // the paddle, leaning in
function press45Draw() { const [x, y] = YARD45.press;
  R45(x - 9, y - 22, 3, 22, '#4e3424'); R45(x + 6, y - 22, 3, 22, '#4e3424'); R45(x - 10, y - 24, 20, 3, '#6e4a2c');               // a little screw press
  R45(x - 1, y - 21, 2, 7, '#7a7a80'); R45(x - 5, y - 21, 10, 1, '#9a9aa0');
  R45(x - 7, y - 13, 14, 3, '#8e6844'); R45(x - 7, y - 10, 14, 5, '#e8e0c8'); R45(x - 7, y - 6, 14, 1, '#c8bea4'); R45(x - 8, y - 4, 16, 4, '#5a4030'); }
function line45Draw() { const [x0, x1, y] = YARD45.line, n = chNight();
  for (const px of [x0, x1]) { R45(px - 1, y - 26, 3, 26, '#4e3424'); R45(px - 1, y - 26, 3, 1, '#8e6844'); }
  g.strokeStyle = dk45('#a89a7c'); g.lineWidth = 1; g.beginPath(); g.moveTo(x0 + .5, y - 24.5); g.quadraticCurveTo((x0 + x1) / 2, y - 20, x1 + .5, y - 24.5); g.stroke();
  for (let i = 0; i < 6; i++) { const sx = x0 + 6 + i * 13.5, sag = Math.round(Math.sin((i + .5) / 6 * Math.PI) * 4), sw = Math.round(Math.sin(anim * 1.3 + i) * .6);
    R45(sx + sw, y - 24 + sag, 10, 12, i % 2 ? '#ece4ce' : '#e4dcc4'); R45(sx + sw, y - 14 + sag, 10, 2, '#d0c6aa');                   // wet sheets, darker where the water sits
    R45(sx + 2 + sw, y - 21 + sag, 6, 1, '#b8b0a0'); R45(sx + 2 + sw, y - 19 + sag, 4, 1, '#b8b0a0');                                   // ruled, not written yet
    R45(sx + 1, y - 25 + sag, 2, 2, '#6e4a2c'); R45(sx + 7, y - 25 + sag, 2, 2, '#6e4a2c');                                              // pegs
    if (n < .5 && ((anim * 1.7 + i * .37) % 1) < .5) R45(sx + 4 + sw, y - 11 + sag + ((anim * 14 + i * 5) % 7), 1, 1, '#9ab0c0'); } }   // drips
// the witch's crate: done up with ribbon, then opened
function crate45Draw() { const [x, y] = CRATE45, op = !!E45().crate;
  g.fillStyle = 'rgba(20,14,40,.25)'; g.fillRect(x - 10, y - 1, 21, 3);
  R45(x - 9, y - 11, 18, 11, '#9a7448'); R45(x - 9, y - 11, 18, 1, '#c09a64'); R45(x - 9, y - 6, 18, 1, '#6e5030'); R45(x - 1, y - 11, 1, 11, '#6e5030');
  if (!op) { R45(x - 9, y - 13, 18, 3, '#b08a58'); R45(x - 9, y - 13, 18, 1, '#c8a46c'); R45(x - 1, y - 14, 3, 14, '#8a2f4a'); R45(x - 3, y - 16, 2, 3, '#8a2f4a'); R45(x + 1, y - 16, 2, 3, '#8a2f4a'); return; }
  R45(x - 7, y - 13, 5, 3, '#3a4a6e'); R45(x - 7, y - 13, 5, 1, '#5a6a8e'); R45(x - 1, y - 12, 2, 2, '#e8d8a8'); R45(x + 3, y - 13, 4, 2, '#7a3a3a');   // books, a candle end
  R45(x + 10, y - 2, 8, 2, '#b08a58'); R45(x + 12, y - 1, 1, 1, '#8a2f4a'); }                                                         // the lid on the ground, the ribbon off
// the south gate's two leaves: they swing in from the outside face of the arch and meet
function leaves45Draw() { const k = Math.max(0, Math.min(1, PAPER45.shut)); if (k <= 0) return; const {x0, x1, y} = GATE45, half = (x1 - x0) / 2, w = Math.max(2, Math.round(half * k)), h = 30;
  for (const [ax, dir] of [[x0, 1], [x1, -1]]) { const lx = dir > 0 ? ax : ax - w;
    R45(lx, y - h + 8, w, h, '#5a3c26'); for (let i = 0; i < w; i += 5) R45(lx + i, y - h + 8, 1, h, '#3e2818');
    R45(lx, y - h + 13, w, 2, '#2a1c12'); R45(lx, y - 2, w, 2, '#2a1c12'); R45(lx, y - h + 8, w, 1, '#8a6444');
    if (k > .95) { R45(dir > 0 ? lx + w - 4 : lx + 2, y - 14, 2, 3, '#9a9aa0'); } }
  if (k >= 1) { R45(x0 + 6, y - 13, x1 - x0 - 12, 4, '#3a281c'); R45(x0 + 6, y - 13, x1 - x0 - 12, 1, '#6e4a2c'); } }                // the bar, across
function bar45Draw() { boom40Draw(GATE45.x0 + 2, GATE45.x1 - 2, GATE45.y + 10, false); }
// the postern (k26): boarded up again, new nails, the door back on, planks across it
function postBoard45Draw() { const x = POST26.x, y0 = POST26.y0, y1 = POST26.y1;
  R45(x - 6, y0 - 22, 12, y1 - y0 + 24, '#5a3c26'); for (let j = 0; j < y1 - y0 + 22; j += 6) R45(x - 6, y0 - 22 + j, 12, 1, '#3e2818');
  for (let j = 4; j < y1 - y0 + 18; j += 11) { R45(x - 9, y0 - 22 + j, 18, 3, '#8e6844'); R45(x - 8, y0 - 21 + j, 1, 1, '#c8c8d0'); R45(x + 7, y0 - 21 + j, 1, 1, '#c8c8d0'); } }
// a runner from the council, up the street to the arch
function runner45Draw() { const r = PAPER45.runner; if (!r) return; const x = Math.round(r.x), y = Math.round(r.y), b = Math.round(Math.abs(Math.sin(anim * 14)) * 2);
  g.fillStyle = 'rgba(20,14,40,.25)'; g.fillRect(x - 5, y - 1, 10, 2);
  R45(x - 3, y - 8 - b, 2, 8, '#3a3a48'); R45(x + 1, y - 8 - b + 1, 2, 7, '#3a3a48'); R45(x - 4, y - 18 - b, 8, 11, '#7a2a2a'); R45(x - 4, y - 18 - b, 8, 1, '#a04040');
  R45(x - 3, y - 24 - b, 6, 6, '#e0b08a'); R45(x - 3, y - 25 - b, 6, 2, '#4a3020'); R45(x + 3, y - 16 - b, 3, 4, '#f2eedc'); }       // a folded note in his hand
// ---- the image: the papers, close, still wet (screen space, over the scene) -----------------------------------------------------
const PIC45 = (() => {
  const VW = 150, VH = 96, cv = document.createElement('canvas'); cv.width = VW; cv.height = VH; const c = cv.getContext('2d');
  const mask = document.createElement('canvas'); mask.width = VW; mask.height = VH; { const m = mask.getContext('2d'), BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    for (let y = 0; y < VH; y++) for (let x = 0; x < VW; x++) { const dx = Math.max(0, Math.abs(x + .5 - VW / 2) - (VW / 2 - 12)) / 12, dy = Math.max(0, Math.abs(y + .5 - VH / 2) - (VH / 2 - 10)) / 10, d = Math.hypot(dx, dy);
      if (1 - d > BY[(y % 4) * 4 + (x % 4)] / 16) { m.fillStyle = '#fff'; m.fillRect(x, y, 1, 1); } } }
  const R = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  const hash = (i, j = 0) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5; return s - Math.floor(s); };
  // paper rect inside the deckle
  const PX = 30, PY = 12, PW = 90, PH = 68;
  function draw(t) { c.clearRect(0, 0, VW, VH);
    // the vat water under it, grey with pulp, a slow ripple
    for (let y = 0; y < VH; y++) R(0, y, VW, 1, y % 3 ? '#3e4a4c' : '#46524e');
    for (let i = 0; i < 40; i++) R(hash(i) * VW, (hash(i, 2) * VH + t * 3) % VH, 3, 1, '#5e6a64');
    // the deckle frame, held up out of it
    R(PX - 5, PY - 5, PW + 10, PH + 10, '#6e4a2c'); R(PX - 5, PY - 5, PW + 10, 2, '#9a6e44'); R(PX - 5, PY + PH + 3, PW + 10, 2, '#4e3424');
    // the sheet: cream, darker where it's wettest, a soft ragged edge
    for (let y = 0; y < PH; y++) for (let x = 0; x < PW; x += 2) { const w = (y / PH) * .55 + hash(x >> 2, y >> 2) * .35 + Math.max(0, 1 - Math.hypot(x - 20, y - 50) / 26) * .3;
      R(PX + x, PY + y, 2, 1, w > .62 ? '#cfc4a6' : w > .42 ? '#ddd3b8' : '#ebe4cf'); }
    for (let x = 0; x < PW; x += 1) { if (hash(x, 7) < .4) R(PX + x, PY - 1, 1, 1, '#ebe4cf'); if (hash(x, 9) < .4) R(PX + x, PY + PH, 1, 1, '#cfc4a6'); }
    // the printed form: a heading in a tiny block hand nobody could read at this size, a crest, ruled fields
    for (let i = 0; i < 22; i++) if (hash(i, 3) > .2) R(PX + 30 + i * 2.2, PY + 5, 1.6, 3, '#5a6a8a');
    for (let i = 0; i < 16; i++) if (hash(i, 4) > .3) R(PX + 36 + i * 2.2, PY + 10, 1.6, 2, '#7a88a4');
    // the stamp: a ring, bled pink into the wet
    c.globalAlpha = .35; c.fillStyle = '#d08080'; c.beginPath(); c.arc(PX + 15, PY + 12, 10, 0, 7); c.fill(); c.globalAlpha = 1;
    c.strokeStyle = '#a83a3a'; c.lineWidth = 2; c.beginPath(); c.arc(PX + 15, PY + 12, 7, 0, 7); c.stroke(); for (let a = 0; a < 6; a++) R(PX + 15 + Math.cos(a) * 3.5, PY + 12 + Math.sin(a) * 3.5, 1, 1, '#a83a3a'); R(PX + 14, PY + 11, 2, 2, '#a83a3a');
    const field = (y, w) => { R(PX + 6, y, 18, 2, '#8a94a8'); for (let x = PX + 28; x < PX + 28 + w; x += 2) R(x, y + 3, 1, 1, '#9aa4b4'); };
    field(PY + 26, 54); field(PY + 38, 40); field(PY + 48, 48); field(PY + 58, 30);
    // what's written on the lines: a birthplace, a date, someone's someone (small, plain, not legible)
    for (const [yy, n] of [[PY + 37, 9], [PY + 47, 13], [PY + 57, 7]]) for (let i = 0; i < n; i++) if (hash(i, yy) > .25) R(PX + 30 + i * 2.6, yy - 1 - (hash(i, yy + 1) > .6 ? 1 : 0), 1.6, 2 + (hash(i, yy + 2) > .7 ? 1 : 0), '#3a3450');
    // the name, on the top line: big and dark and it has run. The ink goes down the sheet in long streaks as you watch.
    const run = Math.min(1, t / 5);
    for (let i = 0; i < 18; i++) { const x = PX + 30 + i * 2.8, h = 4 + (hash(i, 11) > .5 ? 2 : 0);
      c.globalAlpha = .85; R(x - .5, PY + 21 - h + 2, 2.6, h, '#2a2440'); c.globalAlpha = .45; R(x - 1.5, PY + 19, 4.6, 7, '#5a5478');        // a smudge over each mark
      const dl = (hash(i, 13) * 14 + 4) * (.35 + .65 * run); c.globalAlpha = .55; R(x, PY + 24, 1, dl, '#4a4468'); c.globalAlpha = .3; R(x - 1, PY + 24, 3, dl * .6, '#6a6488'); }
    c.globalAlpha = .5; R(PX + 28, PY + 15, 54, 2, '#6a6488'); R(PX + 26, PY + 22, 58, 3, '#5a5478'); c.globalAlpha = 1;               // a thumb dragged across it, once
    // drops off the bottom of the frame
    for (let i = 0; i < 5; i++) { const k = (t * .9 + hash(i, 21)) % 1; R(PX + 10 + hash(i, 22) * (PW - 20), PY + PH + 5 + k * 14, 1, 2, '#b8c8d0'); }
    // her hands on the frame: one each side, chapped, a plaster on one thumb
    for (const [hx, f] of [[PX - 9, 1], [PX + PW - 1, -1]]) { R(hx, PY + 30, 10, 16, '#c89478'); R(hx + (f > 0 ? 6 : 0), PY + 28, 4, 4, '#d8a488'); for (let j = 0; j < 4; j++) R(hx + (f > 0 ? 7 : 0), PY + 32 + j * 3, 4, 2, '#d8a488');
      R(hx, PY + 46, 10, 10, '#5a4a6a'); }
    R(PX - 3, PY + 28, 3, 4, '#e8d8b0');
    c.globalCompositeOperation = 'destination-in'; c.drawImage(mask, 0, 0); c.globalCompositeOperation = 'source-over'; }
  function show(a, t) { if (a <= 0) return; draw(t); const x = Math.round((W - VW) / 2), y = 6; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = Math.max(0, Math.min(1, a)); g.drawImage(cv, x, y); g.globalAlpha = 1; }
  return {show, draw, cv, VW, VH};
})();
// ---- the talk: her yard ----------------------------------------------------------------------------------------------------------
const hasWitch45 = () => party.some(p => p.id === 'witch');
function paper45Talk(f) { const e = E45(), s = S17();
  if (s.papers === 'false') return say2([['papermaker', ['Blow on it. Don\'t fold it till it\'s dry.', 'Say it to yourself. Till it stops sounding like a question.', 'I don\'t know you. Never have. That\'s how it goes.'][f.line++ % 3]]]);
  if (s.papers === 'cargo') return say2([['papermaker', ['Cargo goes below. Doesn\'t need a name, cargo.', 'Keep the tag dry. They\'re fussy about the number.', 'Four names, I\'ve had. You\'d think it gets easier.'][f.line++ % 3]]]);
  const W45 = hasWitch45() ? [['witch', 'Don\'t look at me. I\'ve had a name since before I could walk. It\'s on a list somewhere, in gold.']] : [];
  say2([['boy', 'Her yard\'s full of wet sheets, pegged on a line like washing. Up the street, a door shuts. Then another one.'],
    ['papermaker', 'I heard about the square. Night things up to the stalls, and everyone saying they came up after you lot did.'],
    ['papermaker', 'They\'ll want you gone by tonight. They\'re not cruel, love. They\'re frightened, and you\'re the newest thing.'],
    ['boy', 'The ferry wants papers. From my line.'],
    ['papermaker', 'Your line\'s got nothing on paper. I can\'t make you that.'],
    ['papermaker', 'I can make you someone else\'s.']], () => { e.met = 1; saveGame('e45-met');
      pic45(true);
      say2([['boy', 'She lifts a frame out of the vat. A whole life on one sheet, still wet: born somewhere, stamped, filled in.'],
        ['boy', 'On the top line, a name. The ink\'s run. You can\'t read it. It isn\'t yours.'],
        ['boy', 'Whose was it?'],
        ['papermaker', 'Somebody who\'s not using it. That\'s all you need, and more than I should say.'],
        ['papermaker', 'Take it, and you go on deck like anyone. You answer to it at the gangway. You answer to it after, if anyone asks.'],
        ['papermaker', 'Don\'t, and the boat still takes you. As cargo. Below, no window. Cargo doesn\'t need a name.'],
        ['ranger', 'Dad\'s papers were real. Didn\'t help him.'], ...W45],
        () => choose17('', [{t: 'Take the name', k: 'false'}, {t: 'Keep your own', k: 'cargo'}], o => choose45(o.k))); }); }
function choose45(k) { const e = E45(), s = S17(); s.papers = k; e.chose = k;
  if (k === 'false') say2([['boy', 'You say yes. It\'s easier than you thought it would be.'],
      ['papermaker', 'Blow on it. Don\'t fold it till it\'s dry. And say it to yourself, till it stops sounding like a question.'],
      ['boy', 'You fold it anyway. The wet name comes off on your thumb.'], ...(hasWitch45() ? [['witch', '...It suits you. That isn\'t a compliment.']] : [['ranger', '...']])],
    () => { pic45(false); items.add('papers45'); questSync(); saveGame('e45-false'); });
  else say2([['boy', 'You put the frame back in her hands. The water runs off it into the vat.'],
      ['papermaker', 'Suit yourself, love. It\'s only a name.'], ['papermaker', '...No. I know it isn\'t. I\'ve had four.'],
      ['boy', 'She ties a cardboard tag to your coat button. Where a name would go, a number.'], ...(hasWitch45() ? [['witch', 'Below decks. With the sheep. ...Fine. I\'ll come down and visit.']] : [['ranger', 'I\'ll ride with the sheep too, then.']])],
    () => { pic45(false); items.add('tag45'); questSync(); saveGame('e45-cargo'); }); }
function pic45(on) { PAPER45.picOn = on; if (on) PAPER45.picT = 0; }
// ---- the gate: shut, papers or no -----------------------------------------------------------------------------------------------
function gate45Before() { say2([['captain', ['Out\'s papers, same as in. Council\'s, not mine.', 'Papers, son. Either way through.', '(Through the bars, he looks at the street behind you, not at you.)'][(E45().gn = (E45().gn || 0) + 1) % 3]]]); }
function gate45() { const e = E45(), s = S17(); if (e.shut) return; e.shut = 1; clear45(); const r = {x: GATE45.x - 60, y: 1470}; PAPER45.runner = null;
  const show = s.papers === 'false' ? [['boy', 'You hold the papers up to the bars. He doesn\'t take them. He reads the name off the top line, out loud.'], ['boy', 'You\'re still waiting for him to call yours.'], ['captain', '...Well? That you or not?'], ['boy', 'You nod. A beat late. He looks at you a while, and lets it do.']]
    : [['boy', 'You hold up the tag.'], ['captain', '(He reads it out.) Two-oh-nine.'], ['boy', 'He nods, as if a number\'s about right.']];
  say2([['captain', 'Off, then?'], ...show, ['captain', 'Right. Bar\'s coming up—']], () => {
    runCut([{at: 0, fn: () => { PAPER45.runner = r; say('Boots on the cobbles behind you. A boy in a council coat, running, a note in his fist.', 3); }},
      {at: 0, dur: 2.4, during: k => { r.x = GATE45.x - 60 + 40 * k; r.y = 1470 + 120 * k; }},
      {at: 2.6, fn: () => { say('He pushes the note through the bars and goes, without looking at any of you.', 2.6); }},
      {at: 2.8, dur: 1.8, during: k => { r.x = GATE45.x - 20 - 40 * k; r.y = 1590 - 130 * k; }},
      {at: 4.6, fn: () => { PAPER45.runner = null; after45(); }}]); }); }
// keep the party at least 12px north of the crenels once the leaves shut (the blocker covers the gatehouse top)
function clear45() { const top = GATE45.y - 72; if (hero.y > top) hero.y = top; party.forEach((p, i) => { p.x = hero.x + (i ? 16 : -16); p.y = top - 8; p.moving = false; if (typeof place27 === 'function') place27(p); }); }
function after45() { const s = S17();
  say2([['captain', '(He reads it twice.) ...Every gate. Till the square\'s clear. In or out.'], ['boy', 'But they want us out.'],
    ['captain', 'They want you gone. That\'s not the same thing, to a council.'], ['captain', 'Sorry, son. Shut\'s shut.']], () => {
    runCut([{at: 0, dur: 2.2, during: k => { PAPER45.shut = k * k; }}, {at: 2.25, fn: () => { PAPER45.shut = 1; say('The leaves come together. The bar goes across, on the other side.', 3); }},
      {at: 4.4, fn: () => crate45()}]); }); }
function crate45() { const e = E45(), w = hasWitch45();
  const L = w ? [['boy', 'Against the gatehouse wall, a crate done up in ribbon. A card on it says, in good handwriting, for the young lady.'],
      ['witch', 'Oh. They\'ve had a meeting, then.'],
      ['boy', 'She undoes the ribbon. Her books. A candle end. Her other blazer, folded, the badge unpicked off the pocket. You can see where it was by the colour underneath.'],
      ['witch', 'You don\'t go under alone. That\'s the first thing they teach you.'], ['witch', 'I went under alone.'],
      ['ranger', 'Dad got one of those. A crate. Smaller.'],
      ['witch', 'Don\'t. I\'m fine. I\'m thorough.'],
      ['boy', 'She puts the blazer on over the other one. Two blazers. She doesn\'t take the books.'],
      ['witch', 'There were tunnels at the bottom. Old ones, past where it was leaking. Smugglers\'. They ran towards the sea.'],
      ['ranger', 'Down, then.'], ['witch', 'Down. Obviously.']]
    : [['boy', 'Against the gatehouse wall, a crate done up in ribbon. Nobody comes for it.'],
      ['ranger', 'There were tunnels at the bottom, past the leak. Old ones. They ran towards the sea.'], ['ranger', 'Down, then.']];
  say2(L, () => { e.crate = 1; e.done = 1; e.at = Date.now(); saveGame('e45'); questSync(); }); }
// ---- hooks ---------------------------------------------------------------------------------------------------------------------
// r2 · a known face turns away: once he has his papers (or his tag), the render boss from the vats ("Good lad") turns his back on him
const boss45 = FOLK.find(f => f.id === 'boss40');
const turn45 = () => on45() && !!E45().chose && !E45().shut;
function turn45Step() { const e = E45(); if (!boss45 || !turn45() || scene !== 'wild') return;
  const here45 = !!(boss45.when && boss45.when()); if (here45) boss45.face = hero.x > boss45.x ? -1 : 1;
  if (!here45 && !e.turned && !cut && !convo && Math.hypot(hero.x - YARD45.pm[0], hero.y - YARD45.pm[1]) > 40 && Math.hypot(hero.x - boss45.x, hero.y - boss45.y) < 200) { e.turned = 1;
    say('In the dark of the vat yard, a voice you know starts up. "MIND YOUR—" And stops.', 4.6); return; }
  if (!here45) return;
  if (!e.turned && !cut && !convo && Math.hypot(hero.x - YARD45.pm[0], hero.y - YARD45.pm[1]) > 40 && Math.hypot(hero.x - boss45.x, hero.y - boss45.y) < 320) { e.turned = 1;
    say('"MIND YOUR EL—" The loud man at the vats sees who it is. He turns back to his copper, and stays turned.', 4.6); } }
if (boss45) { const ie = INTERACT.wild.find(q => q.when === boss45.when); if (ie) { const a0 = ie.act; ie.act = function () { if (turn45()) { boss45.face = hero.x > boss45.x ? -1 : 1; return say2([['boy', 'He doesn\'t turn round. He stirs the copper like it needs all of him.']]); } return a0.apply(this, arguments); }; } }
// the papermaker: re-staged in her yard from ep 18 on; her talk replaced while it runs
{ const pe = INTERACT.wild.find(e => typeof e.x === 'function' && e.label === 'to talk' && Math.abs(e.x() - paperF.x) < 1 && Math.abs(e.y() - paperF.y) < 1);
  if (pe) { const act0 = pe.act; pe.act = function () { if (pre45()) { paperF.hop = .2; return paper45Talk(paperF); } return act0.apply(this, arguments); }; } }
const PF45 = {x: paperF.x, y: paperF.y};
{ const sa = story13After; let q45 = ''; story13After = function (dt) { sa(dt); if (!story.s17) return;
    if (pre45()) { paperF.x = YARD45.pm[0]; paperF.y = YARD45.pm[1]; paperF.face = 1; } else { paperF.x = PF45.x; paperF.y = PF45.y; }
    PAPER45.pic = PAPER45.picOn ? Math.min(1, PAPER45.pic + dt * 1.6) : Math.max(0, PAPER45.pic - dt * 1.6); if (PAPER45.pic > 0) PAPER45.picT += dt;
    if (done45() || E45().shut) PAPER45.shut = Math.max(PAPER45.shut, E45().crate || done45() ? 1 : PAPER45.shut);
    turn45Step();
    if (on45() && S17().papers && !E45().shut && scene === 'wild' && hero.x > 4420 && hero.x < 4506 && hero.y > 1570 && hero.y < 1614 && !cut && !convo) gate45();
    const k = JSON.stringify([E45(), S17().papers]); if (k !== q45) { q45 = k; questSync && questSync(); } }; }
{ const so = storyOverlay; storyOverlay = function () { so(); if (PAPER45.pic > 0) PIC45.show(PAPER45.pic, PAPER45.picT); }; }
{ const wb = wlBlock; wlBlock = function (x, y) {
    if (scene === 'wild' && pre45() && x > 4100 && x < 5400 && y < 1700) {
      if (x > GATE45.x0 - 4 && x < GATE45.x1 + 4 && y > GATE45.y - 6 && y < GATE45.y + 14) return true;
      if ((PAPER45.shut > 0 || E45().shut) && x > GATE45.x - 74 && x < GATE45.x + 74 && y > GATE45.y - 60 && y < GATE45.y + 14) return true;   // shut: the whole gatehouse, battlements and all                  // the boom, then the leaves: you can see both
      if (x > POST26.x - 10 && x < POST26.x + 10 && y > POST26.y0 - 4 && y < POST26.y1 + 2) return true;                  // the postern, boarded
      { const [vx, vy] = YARD45.vat; if (x > vx - 15 && x < vx + 15 && y > vy - 6 && y < vy + 1) return true; }
      { const [px, py] = YARD45.press; if (x > px - 10 && x < px + 10 && y > py - 5 && y < py + 1) return true; }
      for (const px of [YARD45.line[0], YARD45.line[1]]) if (Math.abs(x - px) < 3 && y > YARD45.line[2] - 3 && y < YARD45.line[2] + 1) return true;
      if (!E45().crate && Math.abs(x - CRATE45[0]) < 10 && y > CRATE45[1] - 4 && y < CRATE45[1] + 1) return true; }
    return wb(x, y); }; }
{ const vw = v17WildItems; v17WildItems = function (items_, a, b, t, n) { vw(items_, a, b, t, n); if (scene !== 'wild' || !pre45()) return;
    const near = (x, y, r) => Math.abs(x - hero.x) < r && Math.abs(y - hero.y) < r * .8;
    if (near(YARD45.pm[0], YARD45.pm[1], 460)) { items_.push({x: YARD45.vat[0], y: YARD45.vat[1], hw: 16, hh: 24, d: vat45Draw}); items_.push({x: YARD45.press[0], y: YARD45.press[1], hw: 10, hh: 24, d: press45Draw});
      items_.push({x: (YARD45.line[0] + YARD45.line[1]) / 2, y: YARD45.line[2], hw: 46, hh: 28, d: line45Draw}); }
    if (near(GATE45.x, GATE45.y, 460)) { if (PAPER45.shut > 0) items_.push({x: GATE45.x, y: GATE45.y + 9, hw: 24, hh: 32, d: leaves45Draw}); else items_.push({x: GATE45.x, y: GATE45.y + 11, hw: 22, hh: 16, d: bar45Draw});
      items_.push({x: CRATE45[0], y: CRATE45[1], hw: 10, hh: 16, d: crate45Draw}); }
    if (near(POST26.x, 1300, 460)) items_.push({x: POST26.x, y: POST26.y1 + 7, hw: 10, hh: 40, d: postBoard45Draw});
    if (PAPER45.runner) items_.push({x: PAPER45.runner.x, y: PAPER45.runner.y, hw: 6, hh: 26, d: runner45Draw}); }; }
INTERACT.wild.push({x: GATE45.x, y: GATE45.y - 12, r: 22, label: 'to talk', badge: [GATE45.x, GATE45.y - 44], when: () => on45() && !S17().papers, act() { gate45Before(); }});
INTERACT.wild.push({x: GATE45.x, y: GATE45.y - 12, r: 22, label: 'to look', badge: [GATE45.x, GATE45.y - 44], when: () => done45(), act() {
  say2([['boy', ['Shut. Through the crack, a strip of the coast road, going on without you.', 'The bar\'s across on their side. Somebody\'s chalked a date on it.'][(E45().gl = (E45().gl || 0) + 1) % 2]]]); }});
INTERACT.wild.push({x: POST26.x - 14, y: (POST26.y0 + POST26.y1) / 2, r: 20, label: 'to look', badge: [POST26.x - 14, POST26.y0 - 30], when: () => pre45(), act() {
  say2([['boy', 'Planks across the gap where the wall was out. The nails are new. Somebody did it this morning, in a hurry.']]); }});
INTERACT.wild.push({x: CRATE45[0], y: CRATE45[1] + 6, r: 16, label: 'to look', badge: [CRATE45[0], CRATE45[1] - 30], when: () => done45(), act() {
  say2([['boy', hasWitch45() ? 'Her books, still in the crate. She doesn\'t look at it.' : 'The crate. Nobody\'s come for it.']]); }});
INTERACT.wild.push({x: (YARD45.line[0] + YARD45.line[1]) / 2, y: YARD45.line[2] + 4, r: 16, label: 'to look', badge: [(YARD45.line[0] + YARD45.line[1]) / 2, YARD45.line[2] - 40], when: () => pre45(), act() {
  say2([['boy', ['Sheets on the line, ruled and blank. Nobody\'s on them yet.', 'They drip on the cobbles. Each one\'s waiting for somebody.'][(E45().ll = (E45().ll || 0) + 1) % 2]]]); }});
Object.assign(ITEMS, {papers45: {name: 'Papers (someone else\'s)', key: true, d: 'Stamped and filled in. The name on the top line ran in the wet. Some of it came off on your thumb.'},
  tag45: {name: 'A cargo tag', key: true, d: 'Cardboard, on string, tied to your coat button. Where a name would go, a number.'}});
{ const qt0 = questText; questText = function () { if (!story.s17) return qt0(); const s = S17();
    if (done45()) { if (s.e46 && s.e46.done) return qt0(); return 'Back down under the square. The old tunnels run towards the coast.'; }
    if (on45()) { if (s.papers) return 'Out of Kindlewick, by the south gate.'; return 'The town wants us gone. The ferry wants papers. The papermaker, out by the render vats.'; }
    return qt0(); }; }
window.__k45 = {ev: s => eval(s)};
