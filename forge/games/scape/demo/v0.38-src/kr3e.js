
// ===== kr3e.js · Part E · the jump menu (episodes 6, 7 and 8 under their new names, each with a second start part-way in) and the
// hand-over to the older episodes: until round 4 builds the cliff country, the Arrow Tree stands on the hill above the town ======
{ const at = t => JUMP27.findIndex(j => j[1] === t), S6 = {s6: 3, cuts: 3, hives: 3, shoot: 1, done6: 1}, S7 = {...S6, s7: 4, sh: [2, 2, 2], hr7: 18, a1: 1, a2: 1, done7: 1}, S8 = {...S7, s8: 5, k8: [0, 1, 2, 3, 4], dk8: {0: 0, 1: 1, 2: 2, 3: 3, 4: 4}, dawn8: 1, note: 1, done8: 1};
  const V5 = {told: 1, asks: {vendor: 1, sweeper: 1, gardener: 1}, crack: 5, koi: 3, fish: [2, 2, 2], split: 1, limb: 1, seen: 1, board: 1, done4: 1, shut: 1, met: {scav: 1, bee: 1, bus: 1}, night: 1, run: 3, looked: 2, dawn: 1, done5: 1};
  const E5 = {told: 1, hands: 1, sent: {nm: 2, mm: 2}, met: 'nm', carry: null, bed: 1, dn: 1, sick: 1, eat: 1, salt: 1, tr: 4, paid: 1, trade: 1};
  const make = (key, title, pos, hd, r3) => { const d = JSON.parse(JUMP27[at('Ep 5 · After dark')][2]), s = d.story.s17; Object.assign(d, {scene: 'wild'}, pos); s.v37 = {...V5}; s.e32 = {...E5}; s.hd = hd; s.atGate = true; s.lamp = 'hand'; s.lastRest = null; s.r3 = r3; if (!d.items.includes('honey37')) d.items.push('honey37'); d.ep35 = title; return [key, title, JSON.stringify(d)]; };
  const N = [make('ep6', 'Ep 6 · Roots cut', {x: 1608, y: 2879, dir: 0, hour: 7}, 3, {}),
    make('ep7', 'Ep 7 · Refused at the gate', {x: CAMP37.x + 6, y: CAMP37.y + 28, dir: 1, hour: 7.4}, 4, {...S6, s7: 0, sh: [0, 0, 0]}),
    make('ep7cart', 'Ep 7 · The cart to the gate', {x: 1300, y: 3396, dir: 3, hour: 18.2}, 4, {...S6, s7: 2, sh: [2, 2, 2], hr7: 18}),
    make('ep8', 'Ep 8 · The hill slips', {x: CAMP37.x - 8, y: CAMP37.y + 34, dir: 1, hour: 20.8}, 4, {...S6, s7: 4, sh: [2, 2, 2], hr7: 18, a1: 1, a2: 1}),
    make('ep8dawn', 'Ep 8 · The morning after', {x: GAP37.x - 4, y: 2912, dir: 0, hour: 6.4}, 5, {...S8, s8: 3, note: 0, done8: 0})];
  const i6 = at('Ep 6 · The Night Bus'); JUMP27.splice(i6, 1, ...N);
  for (const [o, t] of [['Ep 7 · The Arrow Tree', 'Older ep · The Arrow Tree'], ['Ep 8 · The Humming Dark', 'Older ep · The Humming Dark']]) { const i = at(o); if (i >= 0) JUMP27[i][1] = t; }
  for (let i = at('Ep 8 · The morning after') + 1; i < JUMP27.length; i++) { const d = JSON.parse(JUMP27[i][2]); if (d.story && d.story.s17) { d.story.s17.r3 = {...S8}; const old = JUMP27[i][1] === 'Older ep · The Arrow Tree'; if (old) { Object.assign(d, {x: 512, y: 2060, dir: 1, hour: 7.6}); d.story.s17.e32.fell = []; } d.ep35 = JUMP27[i][1]; JUMP27[i][2] = JSON.stringify(d); } }
  const T = {6: 'Roots cut', 7: 'Refused at the gate', 8: 'The hill slips'};
  for (const m of JG28) { for (const e of m[2]) { if (T[e[0]]) e[1] = T[e[0]]; e[2] = JUMP27.map((j, i) => j[1].startsWith('Ep ' + e[0] + ' ·') ? i : -1).filter(i => i >= 0); } }
  const ix = t => JUMP27.map((j, i) => j[1] === t ? i : -1).filter(i => i >= 0), m3 = JG28.find(m => m[2].some(e => e[0] === 9)); if (m3) { const j = m3[2].findIndex(e => e[0] === 9); m3[2].splice(j, 0, ['old', 'The Arrow Tree', ix('Older ep · The Arrow Tree')], ['old', 'The Humming Dark', ix('Older ep · The Humming Dark')]); } }
// the arrows lead on from the top of the stair, not from the old bus stop
MARKS32.splice(0, MARKS32.length, [516, 2050], [540, 2008], [590, 1986], [690, 1994], [800, 1990], [910, 1984]);
