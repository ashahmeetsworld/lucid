// ===== kr2d.js · Part D · the jump menu: episodes 4 and 5 under their new names, each with a second start part-way in ==============
{ const at = t => JUMP27.findIndex(j => j[1] === t), old4 = 'Ep 4 · Visiting Hour', old5 = 'Ep 5 · The Tree on the Line';
  const make = (key, title, fn) => { const d = JSON.parse(JUMP27[at(old4)][2]), s = d.story.s17 = d.story.s17 || {}; for (const k of ['told', 'jobOn', 'vouched', 'notices']) delete s[k];
    s.e32 = {}; s.lamp = 'hand'; s.lastRest = null; if (!d.items.includes('lamp01')) d.items.push('lamp01'); d.ep35 = title; fn(d, s); return [key, title, JSON.stringify(d)]; };
  const A = {vendor: 1, sweeper: 1, gardener: 1}, D4 = {told: 1, asks: A, crack: 5, koi: 3, fish: [2, 2, 2], split: 1, limb: 1, seen: 1, board: 1, done4: 1};
  const N = [make('ep4', 'Ep 4 · The cracks', (d, s) => { Object.assign(d, {scene: 'wild', x: 890, y: 2988, dir: 1, hour: 8.6}); s.atGate = false; s.v37 = {}; }),
    make('ep4run', 'Ep 4 · The crack runs', (d, s) => { Object.assign(d, {scene: 'haven', x: 416, y: 356, dir: 3, hour: 9.8}); s.atGate = true; s.v37 = {told: 1, asks: A, crack: 3, koi: 3, fish: [2, 2, 2], cl: 150}; }),
    make('ep5', 'Ep 5 · Shut out', (d, s) => { Object.assign(d, {scene: 'wild', x: 890, y: 2988, dir: 1, hour: 7.6}); s.atGate = true; s.hd = 1; s.v37 = {...D4}; }),
    make('ep5dark', 'Ep 5 · After dark', (d, s) => { Object.assign(d, {scene: 'wild', x: CAMP37.x + 6, y: CAMP37.y + 24, dir: 1, hour: 21.4}); s.atGate = true; s.hd = 1; s.v37 = {...D4, shut: 1, met: {scav: 1, bee: 1, bus: 1}, night: 1, run: 0, got: 0}; })];
  const i4 = at(old4); JUMP27.splice(i4, 1, ...N); const i5 = at(old5); if (i5 >= 0) JUMP27.splice(i5, 1);
  for (let i = at('Ep 5 · After dark') + 1; i < JUMP27.length; i++) { const d = JSON.parse(JUMP27[i][2]); if (d.story && d.story.s17) { d.story.s17.v37 = {...D4, shut: 1, met: {scav: 1, bee: 1, bus: 1}, night: 1, run: 3, looked: 2, dawn: 1, done5: 1}; JUMP27[i][2] = JSON.stringify(d); } }
  for (const m of JG28) for (const e of m[2]) { if (e[0] === 4) e[1] = 'The cracks'; if (e[0] === 5) e[1] = 'Shut out'; e[2] = JUMP27.map((j, i) => j[1].startsWith('Ep ' + e[0] + ' ·') ? i : -1).filter(i => i >= 0); } }
