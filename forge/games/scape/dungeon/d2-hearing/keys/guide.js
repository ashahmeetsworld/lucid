// ---------------------------------------------------------------------------------------------------------------------
// WHAT A FIRST-TIMER NEEDS TO SEE (from the feel test, 25 Dec 2026). The dark stays the dark. Four things in it stop being guesses:
// the edges you can't cross, the way out once it's quiet, what's about to hit you, and what your hands can do the first time it matters.
// ---------------------------------------------------------------------------------------------------------------------
// the edges: where the floor stops, worked out once for the room as it stands, shown only as far as the lamp reaches
const GE = {key: '', p: []};
function gEdges() {
  const P = KROOMS.plant, key = [K.id, D3.exitOpen, K.id === 'plant' ? P.dk > .3 : 0].join(); if (key !== GE.key) { GE.key = key; GE.p = []; const W2 = new Uint8Array(400 * 280);
    for (let j = 0; j < 280; j++) for (let i = 0; i < 400; i++) W2[j * 400 + i] = walkable(i * 2, j * 2) ? 1 : 0;
    for (let j = 1; j < 279; j++) for (let i = 1; i < 399; i++) { if (!W2[j * 400 + i]) continue; const l = !W2[j * 400 + i - 1], r = !W2[j * 400 + i + 1], u = !W2[j * 400 + i - 400], d = !W2[j * 400 + i + 400]; if (l || r || u || d) GE.p.push([i * 2 + (l ? -7 : r ? 7 : 0), j * 2 + (u ? -3 : d ? 5 : 0), l || r ? 1 : 0, (i + j) % 5]); } }
  const U = lampU(), R_ = D2.lamp * 1.25 + 14, hid = K.id === 'plant' && P.st >= 1 && P.st < 5 && P.st !== 2 || K.sc; if (hid) return;
  for (const [x, y, v, n] of GE.p) { const d = hyp(x - U.x, (y - U.y + 4) / .76); if (d > R_ || n > 2) continue; const a = clamp((R_ - d) / 16, 0, 1) * .62; if (a < .06) continue; g.fillStyle = `rgba(126,152,204,${a.toFixed(2)})`; g.fillRect(x, y, v ? 1 : 2, v ? 2 : 1); }
}
// the way out: the dark lets go of it and a light comes down it, and the floor points there from wherever you are
function gExit() { const R = D3.room; return R && [R.exit[0], (K.id === 'r1' ? 196 : K.R.gate) - 4]; }
function gExitLight(L) { if (!D3.exitOpen || K.id === 'r1' && !D3.room) return; const [x, y] = gExit(), k = D3.exitK || 0, b = 1 + .06 * Math.sin(anim * 2.2); L.push([x, y - 12, 40 * k * b, .95], [x, y + 20, 30 * k * b, .7]); }
function gExitMark() { if (!D3.exitOpen || mode !== 'play') return; const [x, y] = gExit(), U = units[lead], d = hyp(x - U.x, y - U.y); if (d < 26) return;
  // three small chevrons on the floor, running up into the gap
  for (let i = 0; i < 3; i++) { const q = (anim * 1.3 + i / 3) % 1, Y = Math.round(y + 24 - q * 26), a = Math.sin(q * 3.1416) * .9; g.fillStyle = `rgba(255,226,172,${a.toFixed(2)})`; for (let j = 0; j < 4; j++) { g.fillRect(x - j - 1, Y + j, 2, 1); g.fillRect(x + j, Y + j, 2, 1); } }
  if (d > 70) gPoint(U, x, y); }
// pressing up beside the gap slides you into it
function gFunnel(dt) { const B = BOY; if (!D3.exitOpen || mode !== 'play' || units[lead] !== B || !keys.up || B.dodge) return; const [x, y] = gExit(), dx = x - B.x; if (Math.abs(dx) < 2 || Math.abs(dx) > 46 || B.y > y + 34 || walkable(B.x, B.y - 4)) return; const n = B.x + Math.sign(dx) * Math.min(Math.abs(dx), 74 * dt); if (walkable(n, B.y)) B.x = n; }
function gKeys() { if (mode !== 'play') return; const B = BOY, Rg = units[1], tap = anim % .7 < .22;
  gDown(Rg);
  if (K.id === 'plant') { const S = K.R;
    if (S.st === 2 && !gTeach.cover && !Rg.down) { if (S.held > 1) gTeach.cover = 1; const q = pMasks()[0]; if (q && hyp(q.x - B.x, q.y - B.y) < 60) gKey('Space', q.x, q.y - 48, tap); }
    if (S.st === 5) { const T = pTarget(Rg); if ((K.prog.callerHits || 0) < 3) { if (keys.slip) gTeach.q = 1; if (T && Rg.cd <= .15 && S.aim > .5) gKey('Space', Rg.x, Rg.y - 46, tap); else if (!gTeach.q || S.aim < .5) gKey('Q', Rg.x, Rg.y - 46, true); } } }
  // lost in the dark with three knocks: once it has bitten twice and he still isn't found, the true ripple points to him while it lasts
  if (K.id === 'boss' && K.boss && K.boss.m === 'in' && K.boss.miss > 1) { const w = D2.rings.find(q => q.r === 74); if (w) gPoint(B, w.x, w.y); }
  // the singer that has sung itself hoarse is the one to hit: say so until it's been done twice, and point to it from the big skull
  if (K.id === 'choir' && K.boss && K.boss.m === 'sag') { const q = K.boss.sagV; if (q && q.air >= 1 && q.state !== 'calm' && B.y > 0) { const d = hyp(q.x - B.x, (q.y - B.y) / .72); if (d < 40 && (K.prog.sagHits || 0) < 4) gKey('Space', q.x, q.y - 40, tap); else if (d >= 40) { gPoint(B, q.x, q.y); gPoint({x: B.x + (q.x - B.x) / d * 7, y: B.y + (q.y - B.y) / d * 7}, q.x, q.y); } } }
  const w = K.waves.find(w => !w.soft && !w.hit.has(B) && Math.abs(hyp(B.x - w.x, (B.y - w.y) / .72) - w.r) < 58 && hyp(B.x - w.x, (B.y - w.y) / .72) > w.r); if (w && (K.prog.rolled || 0) < 2) gKey('Shift', B.x, B.y - 44, tap); }
const g_top = kTop; kTop = function () { gEdges(); g_top(); gExitMark(); gKeys(); };
const g_lights = kLights; kLights = function () { const L = g_lights(), LU = lampU(); gExitLight(L); if (!K.hideR) for (const u of units) if (u !== LU && !u.down && hyp(u.x - LU.x, u.y - LU.y) > D2.lamp * .7) L.push([u.x, u.y - 2, 17, .75]); for (const s of spirits) if (!KB[s.kind] && (s.state === 'windup' || s.state === 'attack' || s.gs === 'tell')) L.push([s.x, s.y - 8, 21, .85]); return L; };   // whatever is about to hit you can be seen, and nobody you know floats: there's always ground under their feet
const g_update = update; update = function (rdt) { g_update(rdt); gFunnel(rdt); };
// once it's quiet he walks behind, never in the doorway
const g_ally = allyAI; allyAI = function (u, dt) { if (u.id === 'ranger' && D3.exitOpen && units[lead] === BOY && !(K.R.ally && K.id === 'plant')) { const B = BOY, A = u.ai, gx = B.x + (B.x < D3.room.exit[0] ? -12 : 12), gy = B.y + 22, d = hyp(gx - u.x, gy - u.y); if (!A.mv && d > 14) A.mv = true; else if (A.mv && d < 6) A.mv = false; if (!A.mv) return [0, 0]; const [sx, sy] = steer(u, gx, gy); return DIRV[dirOf(sx, sy)]; } return g_ally(u, dt); };
