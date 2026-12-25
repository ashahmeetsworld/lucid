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
  if (d > 70 && D3.exitOpen) { const A = Math.atan2((y - U.y) / .72, x - U.x), r = 36 + 3 * Math.sin(anim * 5); for (let i = 0; i < 7; i++) for (const s of i ? [-1, 1] : [1]) { const X = Math.cos(A) * (r - i) - Math.sin(A) * i * s, Y = Math.sin(A) * (r - i) + Math.cos(A) * i * s; g.fillStyle = i ? 'rgba(255,214,140,.8)' : '#fff0c4'; g.fillRect(Math.round(U.x + X), Math.round(U.y - 2 + Y * .72), 2, 1); } } }
// pressing up beside the gap slides you into it
function gFunnel(dt) { const B = BOY; if (!D3.exitOpen || mode !== 'play' || units[lead] !== B || !keys.up || B.dodge) return; const [x, y] = gExit(), dx = x - B.x; if (Math.abs(dx) < 2 || Math.abs(dx) > 46 || B.y > y + 34 || walkable(B.x, B.y - 4)) return; const n = B.x + Math.sign(dx) * Math.min(Math.abs(dx), 74 * dt); if (walkable(n, B.y)) B.x = n; }
// ---- keys, drawn in the world on the one who needs them, until it's been done
function gKey(s, x, y, held, a = 1) { const w = s.length > 1 ? s.length * 4 + 9 : 11, X = Math.round(x - w / 2), Y = Math.round(y) + (held ? 1 : 0); g.globalAlpha = a; keyPlate(X, Y, w, 11); g.globalAlpha = 1; txt(s, X + w / 2, Y + 5.2, '#fff3dc', 'center', 7, a, true); }
const gTeach = {};   // kept for the page, so a restart doesn't teach it again
function gKeys() { if (mode !== 'play') return; const B = BOY, Rg = units[1], tap = anim % .7 < .22;
  if (Rg && Rg.down && !B.down) { const k = clamp(D3.revT / 1.3, 0, 1), p = .5 + .5 * Math.sin(anim * 5); for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283 - 1.57, on = i / 40 < k; g.fillStyle = on ? '#fff0c4' : `rgba(${AMBER},${(.55 + .45 * p).toFixed(2)})`; g.fillRect(Math.round(Rg.x + Math.cos(a) * 20), Math.round(Rg.y + 7 + Math.sin(a) * 14), 2, on ? 2 : 1); } const Y = Math.round(Rg.y - 15 - 4 * p); g.fillStyle = '#ffd68c'; for (let j = 0; j < 6; j++) g.fillRect(Math.round(Rg.x) - j, Y - j, j * 2 + 1, 1); }   // stand inside the ring and it fills
  if (K.id === 'plant') { const S = K.R;
    if (S.st === 2 && !gTeach.cover && !Rg.down) { if (S.held > 1) gTeach.cover = 1; const q = pMasks()[0]; if (q && hyp(q.x - B.x, q.y - B.y) < 60) gKey('Space', q.x, q.y - 48, tap); }
    if (S.st === 5) { const T = pTarget(Rg); if ((K.prog.callerHits || 0) < 3) { if (S.aim < .5) gKey('Q', Rg.x, Rg.y - 46, true); else if (T && Rg.cd <= .15) gKey('Space', Rg.x, Rg.y - 46, tap); } } }
  const w = K.waves.find(w => !w.soft && !w.hit.has(B) && Math.abs(hyp(B.x - w.x, (B.y - w.y) / .72) - w.r) < 58 && hyp(B.x - w.x, (B.y - w.y) / .72) > w.r); if (w && (K.prog.rolled || 0) < 2) gKey('Shift', B.x, B.y - 44, tap); }
const g_top = kTop; kTop = function () { gEdges(); g_top(); gExitMark(); gKeys(); };
const g_lights = kLights; kLights = function () { const L = g_lights(); gExitLight(L); for (const s of spirits) if (!KB[s.kind] && (s.state === 'windup' || s.state === 'attack' || s.gs === 'tell')) L.push([s.x, s.y - 8, 21, .85]); return L; };   // whatever is about to hit you can be seen
const g_update = update; update = function (rdt) { g_update(rdt); gFunnel(rdt); };
// once it's quiet he walks behind, never in the doorway
const g_ally = allyAI; allyAI = function (u, dt) { if (u.id === 'ranger' && D3.exitOpen && units[lead] === BOY && !(K.R.ally && K.id === 'plant')) { const B = BOY, A = u.ai, gx = B.x + (B.x < D3.room.exit[0] ? -12 : 12), gy = B.y + 22, d = hyp(gx - u.x, gy - u.y); if (!A.mv && d > 14) A.mv = true; else if (A.mv && d < 6) A.mv = false; if (!A.mv) return [0, 0]; const [sx, sy] = steer(u, gx, gy); return DIRV[dirOf(sx, sy)]; } return g_ally(u, dt); };
