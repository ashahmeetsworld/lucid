
// ks5.js: day 1, supper is real. The goal sent him to wash up and eat, but the laid table did nothing and there was nowhere to wash.
// He can sit to the plate now: a few mouthfuls, it empties, his hearts fill, and the goal moves on to bed. No words. Skipping it still works.
const SUP85 = {t: 0}, sup85 = () => !!S17().ate85;
INTERACT.house.push({x: G19_TBL[0] + 11, y: G19_TBL[2] + 5, r: 24, label: 'to eat', badge: [G19_TBL[0] + 4, G19_TBL[1] - 16], when: () => !!g19SupperState() && !sup85() && !cut && !convo, act() { hero.moving = false; const face = hero.x > G19_TBL[0] + 20 ? 2 : hero.x < G19_TBL[0] - 20 ? 3 : 1; hero.dir = face;
  const bite = n => () => { hero.dir = face; SUP85.t = anim; v17Audio('dust'); if (n === 3) { S17().ate85 = 1; hearts = HMAX; } }; runCut([{at: .2, fn: bite(1)}, {at: .9, fn: bite(2)}, {at: 1.6, fn: bite(3)}, {at: 2.3, fn: () => { questSync(); saveGame('supper'); }}]); }});
{ const p0 = g19Plate; g19Plate = function (x, y, food) { const mine = x === G19_TBL[0] + 11, up = mine && anim - SUP85.t < .22 && SUP85.t ? 1 : 0; p0(x, y, food && !(mine && sup85())); if (up) { g.fillStyle = '#e8b048'; g.fillRect(x, y - 6, 2, 2); } }; }
{ const s0 = g19Supper; g19Supper = function (pass) { if (sup85() && g19SupperState() === 'cold') { if ((pass === 'pre') !== (hero.y >= G19_TBL[2])) return; return g19Plate(G19_TBL[0] - 2, G19_TBL[1] + 1, false); } return s0(pass); }; }
{ const q0 = questText; questText = function () { const r = q0(); return r === 'Supper. Wash up first.' ? sup85() ? 'Bed. Long day.' : 'Supper\'s on the table.' : r; }; }
