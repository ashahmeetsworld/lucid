// A keyboard-only player for the Smell room: reads the game state through __d3 (read-only) and plays with REAL key presses.
const KEYS = {up: 'KeyW', down: 'KeyS', left: 'KeyA', right: 'KeyD'};
async function snap(p) { return p.evaluate(() => { const B = __d3.BOY, D = __d3.D3, f = __d3.fumeAt;
  const near = (x, y, r0) => { let best = null, bd = 1e9; for (let r = 0; r <= 90; r += 5) { for (let a = 0; a < 6.28; a += .35) { const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r * .8; if (f(px, py) > .3 || !walkable(px, py)) continue; const d = Math.hypot(px - (r0 ? r0[0] : x), py - (r0 ? r0[1] : y)); if (d < bd) { bd = d; best = [px, py]; } } if (best && r > 10) break; } return best; };
  return {mode: __d3.mode, t: D.t, B: {x: B.x, y: B.y, hp: B.hearts, expo: B.expo || 0, inv: B.inv, dodge: !!B.dodge, down: B.down, punch: B.punch, fume: f(B.x, B.y - 3)},
    exit: D.exitOpen, won: D.won, step: D.s.step,
    S: __d3.spirits.filter(s => s.state !== 'calm').map(s => ({k: s.kind, x: s.x, y: s.y, st: s.state, fumed: __d3.fumed(s), bl: s.bl, lost: s.lost, mt: s.mt, i: s.i, steps: s.steps, on: onScreen(s), tell: s.state === 'windup' || s.mt > 0 || s.bl === 'rustle' || s.ct > 0})),
    shots: __d3.shots.map(o => ({x: o.x, y: o.y, vx: o.vx, vy: o.vy})),
    clean: near(B.x, B.y), D: {b: D.bounces, c: D.cleanHits, cl: D.cleared, fl: D.floods, sp: D.splits, rg: D.regroups, tl: D.tailHits, sn: D.snaps, fh: D.fumeHurt, h: D.hurtN, lost: D.lostN}}; }); }
function makeBot(p) {
  const held = new Set(); let lastAtk = 0, lastDodge = 0, waitT = 0;
  async function setDir(dx, dy) { const want = new Set(); if (dx > .35) want.add('right'); if (dx < -.35) want.add('left'); if (dy > .35) want.add('down'); if (dy < -.35) want.add('up');
    for (const k of [...held]) if (!want.has(k)) { await p.keyboard.up(KEYS[k]); held.delete(k); }
    for (const k of want) if (!held.has(k)) { await p.keyboard.down(KEYS[k]); held.add(k); } }
  async function release() { for (const k of [...held]) await p.keyboard.up(KEYS[k]); held.clear(); }
  async function go(st, tx, ty, stop = 3) { const dx = tx - st.B.x, dy = ty - st.B.y, d = Math.hypot(dx, dy); if (d < stop) return setDir(0, 0); return setDir(dx / d, dy / d); }
  async function tick(now) {
    const st = await snap(p); if (st.mode !== 'play') { await release(); return st; }
    const B = st.B;
    // dodge: a wind-up or a snapping bloom close by, or a spore about to hit
    const danger = st.S.find(s => (s.st === 'windup' && Math.hypot(s.x - B.x, s.y - B.y) < 62) || (s.k === 'bloom' && s.bl === 'rustle' && Math.hypot(s.x - B.x, (s.y - B.y) * 1.25) < 30) || (s.k === 'mourner' && s.mt > 0 && Math.hypot(s.x - B.x, s.y - B.y) < 40))
      || st.shots.find(o => Math.hypot(o.x - B.x, o.y - B.y) < 22);
    if (danger && now - lastDodge > 650 && !B.dodge) { const dx = B.x - danger.x, dy = B.y - danger.y, d = Math.hypot(dx, dy) || 1; let ax = dx / d, ay = dy / d;
      if (st.clean) { const cx = st.clean[0] - B.x, cy = st.clean[1] - B.y, cd = Math.hypot(cx, cy); if (cd > 4) { ax = ax * .5 + cx / cd * .5; ay = ay * .5 + cy / cd * .5; } }
      await setDir(ax, ay); await p.keyboard.press('ShiftLeft'); lastDodge = now; return st; }
    // breathing stench: get out
    if (B.fume > .42 && B.expo > .45 && st.clean) { await go(st, st.clean[0], st.clean[1], 1); return st; }
    // the arch, once open
    if (st.exit && !st.S.length) { await go(st, 400, 140, 1); return st; }
    // pick a target: the nearest one in clean air; else the nearest at all
    const ok = st.S.filter(s => s.st !== 'rise'); if (!ok.length) { await go(st, 400, 300, 20); return st; }
    const dist = s => Math.hypot(s.x - B.x, s.y - B.y);
    const hittable = ok.filter(s => !s.fumed && !(s.k === 'trail' && s.st === 'windup')).sort((a, b) => dist(a) - dist(b));
    let t = hittable[0];
    if (!t) { const f = ok.sort((a, b) => dist(a) - dist(b))[0]; waitT += .05;   // all in fumes: wait in clean air near it, on its way to us
      const sp = await p.evaluate(([x, y, bx, by]) => { const f = __d3.fumeAt; let best = null, bd = 1e9; for (let r = 18; r < 110; r += 6) for (let a = 0; a < 6.28; a += .3) { const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r * .8; if (f(px, py) > .25 || !walkable(px, py)) continue; const d = Math.hypot(px - x, py - y) + Math.hypot(px - bx, py - by) * .3; if (d < bd) { bd = d; best = [px, py]; } } return best; }, [f.x, f.y, B.x, B.y]);
      if (sp) await go(st, sp[0], sp[1], 4); else await setDir(0, 0);
      if (sp && Math.hypot(sp[0] - B.x, sp[1] - B.y) < 8 && dist(f) < 34 && now - lastAtk > 300) { await p.keyboard.press('Space'); lastAtk = now; }
      return st; }
    waitT = 0;
    if (t.k === 'bloom' && t.bl !== 'open') { const d = Math.hypot(t.x - B.x, (t.y - B.y) * 1.25);   // trigger it from the edge of its reach, then step back
      if (t.bl === 'shut' && d > 27) await go(st, t.x, t.y + 8, 1); else { const dx = B.x - t.x, dy = B.y - t.y, n = Math.hypot(dx, dy) || 1; await setDir(dx / n, dy / n); } return st; }
    const d = dist(t), side = B.x < t.x ? -1 : 1, ax = t.x + side * 12, ay = t.y + 2;
    if (d > 15) await go(st, ax, ay, 2);
    else { await setDir((t.x - B.x) / (d || 1) * .5, 0); if (now - lastAtk > 230) { await p.keyboard.press('Space'); lastAtk = now; } }
    return st;
  }
  return {tick, release};
}
module.exports = {makeBot, snap};
