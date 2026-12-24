// ===== kd4.js · CLIFF COUNTRY, LIFTED (eps 11 and 12) · part 13 ==================================================================
// His board 3 note: the village keeps goats and he'd never seen one. Three more of them live here now, day and night, where you'd look anyway: one on
// somebody's roof, two on the grass past the small fire. They turn to watch you go by. When the others come up they go round the
// ring, not through it, and stand clear of everybody.
// ===============================================================================================================================
const HERD4 = [{x: 842, y: 165, z: 211, f: -1, t: .6, home: 1, i: 1}, {x: 950, y: 252, f: -1, t: 5.2, home: 1, i: 4}, {x: 1004, y: 288, f: -1, t: 1.9, home: 1, i: 3}];
{ const v0 = v17WildItems; v17WildItems = function (items_, a, b, t, n) { v0(items_, a, b, t, n); if (scene !== 'wild' || !on39() || !KC.ready || hero.y > 700) return;
  for (const G of HERD4) if (near39(G.x, G.y, 40)) { const d = Math.hypot(hero.x - G.x, hero.y - G.y); if (d < 90 && Math.abs(hero.x - G.x) > 8) G.f = hero.x > G.x ? 1 : -1; items_.push({x: G.x, y: (G.z || G.y) - 1, hw: 24, hh: 60, keep39: 1, d: () => { if (G.z) { g.fillStyle = 'rgba(12,9,20,.42)'; g.fillRect(G.x - 12, G.y - 1, 26, 3); } else SH39(G.x, G.y, 11); goatDraw39(G, a, b, t); }}); } }; }
const PEN4 = [[592, 306], [798, 236], [806, 320], [534, 282], [944, 314], [462, 262]], WAY4 = [[560, 318], [806, 344], [812, 338], [520, 300], [905, 350], null];
PEN4.forEach((q, i) => { GSLOT40[i] = q; });
{ const s0 = goatStep40; goatStep40 = function (dt) { if (X40.gdown) GOAT39.forEach((G, i) => { const w = WAY4[i]; if (!w) return; if (X40.gdown < .1) G.w4 = 0; if (!G.w4 && Math.hypot(w[0] - G.x, w[1] - G.y) < 12) G.w4 = 1; GSLOT40[i] = G.w4 ? PEN4[i] : w; }); s0(dt); }; }
{ const j0 = goats40; goats40 = function (jump) { PEN4.forEach((q, i) => { GSLOT40[i] = q; }); j0(jump); if (jump && dark12()) GOAT39.forEach((G, i) => { G.x = PEN4[i % 6][0]; G.f = i % 6 === 1 || i % 6 === 2 || i % 6 === 4 ? 1 : -1; }); }; }
