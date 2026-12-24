// ===== kr9a.js · round 9 · the dungeons' key rooms inside the story. The mine and the shrine are their own pages; this remembers how far
// in you got (so coming back starts at that room, not the first) and lets the jump menu drop you straight into each one ===================
const ROOMS9 = [/*ROOMS9*/];
addEventListener('message', e => { if (typeof e.data !== 'string' || !e.data.startsWith('scape-room:') || !document.getElementById('dngFrame')) return; const id = e.data.slice(11); let r = null;
  if (X40.mine === 'room') { r = r5(); if (r.s13 < 9) r.room9 = id; } else if (typeof Xt7 !== 'undefined' && Xt7.sml === 'room') { r = S17().r7; r.room9 = id; } if (!r) return; const c = cut; cut = null; try { saveGame('r9-' + id); } catch (q) {} finally { cut = c; } });
{ const find = t => JUMP27.findIndex(j => j[1] === t);
  for (const [key, title, after, src, room, part] of ROOMS9) { const d = JSON.parse(JUMP27[find(src)][2]), s = d.story.s17; if (part === 'mine') { Object.assign(d, {x: DOOR40[0], y: DOOR40[1] + 18, dir: 1}); Object.assign(s.r5, {s13: 6, at: 'yard', pulled: 4, room9: room}); s.lastRest = {sc: 'wild', x: d.x, y: d.y}; } else s.r7.room9 = room; d.ep35 = title; JUMP27.splice(find(after) + 1, 0, [key, title, JSON.stringify(d)]); }
  const ix = t => JUMP27.map((j, i) => t(j[1]) ? i : -1).filter(i => i >= 0);
  for (const m of JG28) m[2].forEach(e => { if (e[0] !== 'old') e[2] = ix(s => s.startsWith('Ep ' + e[0] + ' ·')); else e[2] = ix(s => s === 'Older ep · ' + e[1] || new RegExp('^Older ep \\d+ · ' + e[1].replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$').test(s) || (s.startsWith('Older ep') && s.endsWith('· ' + e[1]))); }); }
window.__kr9 = {ev: s => eval(s)};
