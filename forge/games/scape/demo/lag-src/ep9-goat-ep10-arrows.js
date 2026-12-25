// GOAT + ARROWS W
// Ep 9 has to read without a word: one goat grazes by the foot of the great stair. Come near (or say hello) and it goes up a bit, waits,
// looks back at you, and goes on. At the top it wanders off up the road. It blocks nothing and nobody has to follow it.
{ const P = [[436, 1992], [490, 1950], [490, 1872], [492, 1790], [590, 1752], [716, 1706]], STOP = {0: 1, 2: 1, 3: 1}, Z = {i: 0, k: 0, out: 0, on: 0, hop: 0}, G = {x: P[0][0], y: P[0][1], f: 1, t: 3.1, i: 4, home: 0};
  const live = () => scene === 'wild' && ep9On() && !(r4().s9 > 0) && !Z.out;
  INTERACT.wild.push({x: () => G.x, y: () => G.y + 4, r: 26, label: 'to say hello', badge: () => [G.x, G.y - 34], when: () => live() && Z.i === 0 && !Z.k && !cut && calm39(), act() { Z.k = 1; Z.hop = .5; v17Audio('dust'); }});
  const v0 = v17WildItems; v17WildItems = function (items_, a, b, t, n) { v0(items_, a, b, t, n); if (!live() || !KC.ready || !near39(G.x, G.y, 40)) return; items_.push({x: G.x, y: G.y - 1, hw: 24, hh: 60, keep39: 1, d: () => { SH39(G.x, G.y, 11); const y0 = G.y, h = Math.round(Math.abs(Math.sin(Z.hop * 12.5)) * 5); G.y -= h; if (h) G.cy = G.y; goatDraw39(G, a, b, t); G.y = y0; if (h) G.cy = y0; }}); };
  const st = story13After; story13After = function (dt) { st(dt); if (scene !== 'wild' || !ep9On() || r4().s9 > 0) { if (Z.on) { Object.assign(Z, {i: 0, k: 0, out: 0, on: 0, hop: 0}); [G.x, G.y] = P[0]; G.home = 0; } return; }
    if (!Z.on) { Z.on = 1; Z.out = hero.y < 1770 ? 1 : 0; } if (Z.out || cut || convo) return; const d = Math.hypot(hero.x - G.x, hero.y - G.y);
    if (Z.hop > 0) { Z.hop = Math.max(0, Z.hop - dt); return; }
    if (!Z.k) { if (d < 150) { G.home = 1; if (Math.abs(hero.x - G.x) > 8) G.f = hero.x > G.x ? 1 : -1; } Z.w = d < (Z.i ? 74 : 60) || hero.y < G.y - 8 ? (Z.w || 0) + dt : 0; if (Z.w > (Z.i ? .25 : 1.6)) { Z.k = 1; Z.w = 0; } return; }
    const q = P[Z.i + 1]; if (!q) { G.home = 0; if (d > 280) Z.out = 1; return; } const dx = q[0] - G.x, dy = q[1] - G.y, L = Math.hypot(dx, dy), v = 74 * dt; if (Math.abs(dx) > 3) G.f = dx > 0 ? 1 : -1; if (L <= v) { [G.x, G.y] = q; Z.i++; if (STOP[Z.i]) Z.k = 0; } else { G.x += dx / L * v; G.y += dy / L * v; } };
}
// Ep 10 with the words hidden: the arrows were nearly lost in the dark. Each one still to be picked up has its own small light and a couple of
// fireflies turning over it, the nearest one brightest, and a glint that runs up the shaft. Pull it out and its light goes with it.
{ const l0 = lights39; lights39 = function (n) { l0(n); if (scene !== 'wild' || !ep10On() || PK22.cur || cut) return; const got = r4().got || {}; let best = -1, bd = 1e9;
    SP39.forEach(([x, y], i) => { if (!got[i]) { const d = Math.hypot(hero.x - x, hero.y - y); if (d < bd) { bd = d; best = i; } } });
    SP39.forEach(([x, y], i) => { if (got[i] || !near39(x, y, 60)) return; const p = i === best, b = .5 + .5 * Math.sin(anim * 1.9 + i * 1.7), k = .35 + .65 * Math.min(1, n);
      LT39.push([x, y - 12, p ? 44 : 30, 0]); glow(x, y - 12, p ? 30 + b * 4 : 20, 'rgba(255,214,120,A)', (p ? .42 + b * .16 : .26) * k);
      for (let f = 0; f < (p ? 4 : 2); f++) { const u = anim * (.8 + f * .17) + f * 2.1 + i, X = Math.round(x + Math.cos(u) * (9 + f * 3)), Y = Math.round(y - 20 + Math.sin(u * 1.6) * 8 - f * 2), a = .55 + .45 * Math.sin(anim * 3.1 + f * 1.9 + i); glow(X, Y, 7, 'rgba(214,240,120,A)', .5 * a * k); g.globalAlpha = Math.max(.25, a); g.fillStyle = '#f4ffb0'; g.fillRect(X, Y, 2, 2); g.globalAlpha = 1; }
      const q = (anim * .55 + i * .31) % 1; if (q < .3) { const Y = Math.round(y - 4 - q / .3 * 22), e = Math.sin(q / .3 * 3.14); g.globalAlpha = e; g.fillStyle = '#fffbe0'; g.fillRect(x, Y - 2, 1, 5); g.fillRect(x - 2, Y, 5, 1); g.globalAlpha = 1; } }); }; }
