
// ===== kr4e.js · Part E · the jump menu: episodes 9, 10 and 11 under their new names, with a second start part-way in; the Arrow Tree
// and the Humming Dark are retired (this round tells that part of the story now); the older episodes that follow keep their own names ===
{ const at = t => JUMP27.findIndex(j => j[1] === t), src = JUMP27[at('Ep 8 · The morning after')][2];
  const make = (key, title, pos, r) => { const d = JSON.parse(src), s = d.story.s17; Object.assign(d, {scene: 'wild'}, pos); Object.assign(s.r3, {s8: 5, note: 1, done8: 1}); s.e32.arrows = 0; s.e32.bus = 2; s.e32.fell = []; s.lamp = 'hand'; s.lastRest = {sc: 'wild', x: pos.x, y: pos.y}; if (r) s.r4 = {ff: 0, fire: [], bad: {}, ar: 0, ...r}; else delete s.r4; if (r && r.done10) d.party = ['ranger']; d.ep35 = title; return [key, title, JSON.stringify(d)]; };
  const R9 = {s9: 6, ff: 18, fire: ['cold', 'cold', 'lit'], bad: {t2: 1}, gap: 1, spot: 1, done9: 1, s10: 0}, R10 = {...R9, s10: 2, got: {0: 1, 2: 1, 4: 1}, ar: 3, done10: 1, s11: 0};
  const N = [make('ep9', 'Ep 9 · Up out of the valley', {x: 490, y: 1956, dir: 1, hour: 11.8}, null), make('ep9b', 'Ep 9 · The ledge above', {x: 1120, y: 1440, dir: 2, hour: 14.8}, {s9: 2, ff: 4, fire: ['cold']}),
    make('ep10', 'Ep 10 · The arrows run out', {x: 1060, y: 1034, dir: 3, hour: 17.4}, R9), make('ep10b', 'Ep 10 · He\'s out of arrows', {x: 850, y: 706, dir: 2, hour: 17.6}, {...R9, s10: 1, got: {0: 1, 2: 1, 4: 1}, ar: 3, bad: {t2: 1, u1: 1, u2: 1}}),
    make('ep11', 'Ep 11 · His country', {x: 420, y: 632, dir: 2, hour: 18.4}, R10), make('ep11b', 'Ep 11 · A bit of ground by the fire', {x: 800, y: 300, dir: 3, hour: 19.6}, {...R10, foot: 1, s11: 3, met: {quiet: 1, kid: 1}})];
  for (const t of ['Older ep · The Arrow Tree', 'Older ep · The Humming Dark']) { const i = at(t); if (i >= 0) JUMP27.splice(i, 1); }
  for (const j of JUMP27) { const m = /^Ep (9|1\d|2\d) · (.*)$/.exec(j[1]); if (!m) continue; const d = JSON.parse(j[2]); if (m[1] < 12 || m[1] === '9') j[1] = 'Older ep · ' + m[2]; else j[1] = 'Older ep ' + m[1] + ' · ' + m[2]; d.ep35 = j[1]; j[2] = JSON.stringify(d); }
  JUMP27.splice(at('Ep 8 · The morning after') + 1, 0, ...N);
  const T = {9: 'Up out of the valley', 10: 'The arrows run out', 11: 'His country'}; let put = false;
  for (const m of JG28) { const out = []; for (const e of m[2]) { const ix = t => JUMP27.map((j, i) => t(j[1]) ? i : -1).filter(i => i >= 0); if (e[0] === 'old') continue;
      if (e[0] >= 9 && !put) { put = true; for (const k of [9, 10, 11]) out.push([k, T[k], ix(s => s.startsWith('Ep ' + k + ' ·'))]); }
      if (e[0] >= 9) { const ii = ix(s => s === 'Older ep · ' + e[1] || s.startsWith('Older ep ' + e[0] + ' ·')); out.push(['old', e[1], ii.length ? ii : []]); } else { e[2] = ix(s => s.startsWith('Ep ' + e[0] + ' ·')); out.push(e); } }
    m[2].splice(0, m[2].length, ...out); } window.__jm39 = () => JG28.map(m => [m[0], m[2].map(e => [e[0], e[1], e[2]])]); }
