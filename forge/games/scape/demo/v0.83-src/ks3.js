
// ks3.js: day 3, the wick. Talk to her before she reaches her spot by the fire and the scene could stand him inside the chopping block, and he could never walk again.
// The scene now hands him back on the nearest open ground.
{ const ws0 = wickStep51; wickStep51 = function (dt) { const w = V51.wick; ws0(dt); if (!w || !w.gone || scene !== 'out' || free(hero.x, hero.y)) return;
    for (let r = 2; r < 60; r += 2) for (let i = 0; i < 16; i++) { const x = Math.round(hero.x + Math.cos(i * Math.PI / 8) * r), y = Math.round(hero.y + Math.sin(i * Math.PI / 8) * r); if (free(x, y) && free(x + 3, y) && free(x - 3, y) && free(x, y + 3)) { hero.x = x; hero.y = y; return; } } }; }
