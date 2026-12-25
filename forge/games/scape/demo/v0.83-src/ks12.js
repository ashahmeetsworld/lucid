// ks12.js: the outlands answer him past the first haven too (25 Dec). Ashah, 2:17pm: the grass and the birds "really bring it to life". Until now only Grandma's valley had them.
// Same quail, rabbits and butterflies as ks2 (LIFE85), from episode 6 on, by day, everywhere outside the havens and below the cliff country.
// Grandma's valley stays still once the dog is gone, as before.
const FAR94 = [], far94 = n => scene === 'wild' && n < .3 && hour > 6.5 && hour < 17.4 && hero.y > 1990 && (hero.x > 2450 || hero.y < 2820) && !(hero.x < 1900 && hero.y < 2960) && epNow() >= 6;   // the first haven and its camp keep their own life
{ const v0 = v17WildItems; v17WildItems = function (items_, a, b, t, n) { v0(items_, a, b, t, n); if (!far94(n)) { FAR94.length = 0; return; }
    const keep = LIFE85.on; LIFE85.on = FAR94; try { if (hero.moving && !convo && !cut && !pending && !PK22.cur) spring85(hero.x, hero.y); } finally { LIFE85.on = keep; }
    for (let i = FAR94.length - 1; i >= 0; i--) { const e = FAR94[i], u = anim - e.t0; if (u > 4.6 || u < 0) { FAR94.splice(i, 1); continue; }
      items_.push({x: hero.x, y: e.kind === 'rabbit' ? e.y - u * 22 : e.y + 26, hw: 1, hh: 1, d: () => (e.kind === 'quail' ? quail85 : e.kind === 'rabbit' ? rabbit85 : moth85)(e, u)}); } }; }
