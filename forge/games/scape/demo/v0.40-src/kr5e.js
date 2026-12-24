// ===== kr5e.js · Part E · the jump menu: episodes 12 and 13 under their new names, with part-way starts, and one past the mine =========
{ const at = t => JUMP27.findIndex(j => j[1] === t), src = JUMP27[at('Ep 11 · A bit of ground by the fire')][2];
  const make = (key, title, pos, r) => { const d = JSON.parse(src), s = d.story.s17; Object.assign(d, {scene: 'wild'}, pos); Object.assign(s.r4, {s11: 4, done11: 1, ff: r.ff || 0, dawn: 1}); s.r5 = {s12: 0, got: {}, bad: {}, ...r}; delete s.r5.ff; s.lastRest = {sc: 'wild', x: pos.x, y: pos.y}; s.lamp = 'hand'; d.party = ['ranger']; d.ep35 = title; return [key, title, JSON.stringify(d)]; };
  const all = {kid: 1, quiet: 1, mush: 1}, R0 = {s12: 4, got: all, bad: {v1: 1, v2: 1}, at: 'road'}, R1 = {...R0, s12: 6, bad: {v1: 1, v2: 1, r1: 1, r2: 1}, post: 1, done12: 1, s13: 0};
  const N = [make('ep12', 'Ep 12 · The spill', {x: 868, y: 304, dir: 0, hour: 7.7}, {}), make('ep12b', 'Ep 12 · The old war road', {x: R40.gw[0], y: R40.gw[1] + 24, dir: 0, hour: 10}, {...R0, ff: 12}),
    make('ep13', 'Ep 13 · The other way', {x: 2934, y: 262, dir: 0, hour: 10.2}, R1), make('ep13b', 'Ep 13 · The sealed mine', {x: YD40[0] + 400, y: YD40[1] + 470, dir: 1, hour: 10.4}, {...R1, at: 'yard', s13: 3}),
    make('ep14', 'Ep 14 · Kindlewick, at dusk', {x: 4462, y: 1656, dir: 1, hour: 19.2}, {...R1, at: undefined, s13: 9, done13: 1})];
  JUMP27.splice(at('Ep 11 · A bit of ground by the fire') + 1, 0, ...N);
  const T = {12: 'The spill', 13: 'The mine', 14: 'Kindlewick, at dusk'}, ix = t => JUMP27.map((j, i) => t(j[1]) ? i : -1).filter(i => i >= 0);
  for (const m of JG28) for (const e of m[2]) e.t40 = 0;
  // every index after the new entries has moved: find each list again by its own title
  for (const m of JG28) m[2].forEach(e => { if (e[0] !== 'old') e[2] = ix(s => s.startsWith('Ep ' + e[0] + ' ·')); else e[2] = ix(s => s === 'Older ep · ' + e[1] || new RegExp('^Older ep \\d+ · ' + e[1].replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$').test(s) || (s.startsWith('Older ep') && s.endsWith('· ' + e[1]))); delete e.t40; });
  for (const m of JG28) { const i = m[2].findIndex(e => e[0] === 11); if (i >= 0) { m[2].splice(i + 1, 0, ...[12, 13, 14].map(k => [k, T[k], ix(s => s.startsWith('Ep ' + k + ' ·'))])); break; } } }

// ---- the town at dusk: every person asked for the full list of lamps, and people far off screen were still drawn. One list a frame, only who's in view
{ let fr40 = 0, nF = -1, nV = 0, lF = -1, lV = null;
  { const d0 = draw; draw = function () { fr40++; return d0.apply(this, arguments); }; }
  { const c0 = chNight; chNight = function () { if (nF !== fr40) { nV = c0(); nF = fr40; } return nV; }; }
  { const l0 = n18Lights; n18Lights = function () { if (lF !== fr40) { lV = l0(); lF = fr40; } return lV.slice(); }; }
  { const f0 = drawFolk; drawFolk = function (f, a) { if (scene === 'wild' && a !== 'in' && f && (f.x < cam.x - 60 || f.x > cam.x + W + 60 || f.y < cam.y - 40 || f.y > cam.y + H + 90)) return; return f0.apply(this, arguments); }; } }
