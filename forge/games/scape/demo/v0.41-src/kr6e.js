// ===== kr6e.js · Part E · the jump menu: episodes 14 to 16 with part-way starts, the end of 16, and the old Kindlewick chapters taken out ==
for (let i = N0_6; i < INTERACT.wild.length; i++) INTERACT.wild[i].six = 1;
{ const at = t => JUMP27.findIndex(j => j[1] === t), src = JUMP27[at('Ep 14 · Kindlewick, at dusk')][2];
  const make = (key, title, pos, r) => { const d = JSON.parse(src), s = d.story.s17; Object.assign(d, {scene: 'wild'}, pos); s.r6 = {lit: {}, ...r}; s.bells25 = 1; s.lamp = 'hand'; s.lastRest = {sc: 'wild', x: pos.x, y: pos.y}; d.party = ['ranger']; d.ep35 = title; return [key, title, JSON.stringify(d)]; };
  const all = p => Object.fromEntries((p === 'a' ? RUN14 : RUN15).map(q => [p + kL6(...q), 1])), A = {s14: 4, done14: 1, pile: 1}, B = {...A, s15: 3, done15: 1};
  const N = [make('ep14', 'Ep 14 · The glow', {x: 4462, y: 1656, dir: 1, hour: 19.2}, {s14: 0}), make('ep14b', 'Ep 14 · The lamps', {x: 4460, y: 1530, dir: 1, hour: 19.3}, {s14: 1}), make('ep14c', 'Ep 14 · The show', {x: 4466, y: 860, dir: 1, hour: 20.6}, {s14: 2, lit: all('a'), pile: 1}),
    make('ep15', 'Ep 15 · Their side', {x: 3999, y: 1118, dir: 0, hour: 8.4}, {...A, s15: 0}), make('ep15b', 'Ep 15 · The wind', {x: 4480, y: 790, dir: 0, hour: 21}, {...A, s15: 2}),
    make('ep16', 'Ep 16 · The turn', {x: 4478, y: 1392, dir: 0, hour: 19.7}, {...B, s16: 0}), make('ep16b', 'Ep 16 · The great lamp', {x: 4478, y: 900, dir: 1, hour: 20.6}, {...B, s16: 1}), make('ep16c', 'Ep 16 · Gone', {x: 4470, y: 790, dir: 0, hour: 22.2}, {...B, s16: 2}),
    make('ep17', 'Ep 16 · The morning after', {x: 4464, y: 1540, dir: 0, hour: 6.8}, {...B, s16: 3, done16: 1})];
  const dead = /^Older ep 1[3456] · /, kill = JUMP27.filter(j => dead.test(j[1])).map(j => j[1].replace(/^Older ep \d+ · /, ''));
  JUMP27.splice(at('Ep 14 · Kindlewick, at dusk'), 1, ...N); for (let i = JUMP27.length - 1; i >= 0; i--) if (dead.test(JUMP27[i][1])) JUMP27.splice(i, 1);
  for (const m of JG28) for (let i = m[2].length - 1; i >= 0; i--) if (m[2][i][0] === 'old' && kill.some(k => k === m[2][i][1])) m[2].splice(i, 1);
  const T = {14: 'The glow', 15: 'Their side', 16: 'The turn'}, ix = t => JUMP27.map((j, i) => t(j[1]) ? i : -1).filter(i => i >= 0);
  for (const m of JG28) { const i = m[2].findIndex(e => e[0] === 14); if (i >= 0) { m[2].splice(i, 1, ...[14, 15, 16].map(k => [k, T[k], []])); break; } }
  for (const m of JG28) m[2].forEach(e => { if (e[0] !== 'old') e[2] = ix(s => s.startsWith('Ep ' + e[0] + ' ·')); else e[2] = ix(s => s === 'Older ep · ' + e[1] || new RegExp('^Older ep \\d+ · ' + e[1].replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$').test(s) || (s.startsWith('Older ep') && s.endsWith('· ' + e[1]))); }); }
window.__kr6 = {X6t, F6, ev: s => eval(s)};
