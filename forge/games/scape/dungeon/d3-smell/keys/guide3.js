// ---------------------------------------------------------------------------------------------------------------------
// WHAT A FIRST-TIMER NEEDS TO SEE in the shrine. Its one rule is that they can only be hit in clean air, so the key shows only then:
// Space over the boy when something near him is open, once for each kind. Over her when something leans on her field.
// ---------------------------------------------------------------------------------------------------------------------
const gTaught = {}; let gLost = 0;
function gOpen(s) { return s.state !== 'calm' && s.state !== 'rise' && !s.dead && s.kind !== 'lean' && s.kind !== 'pufflings' && (KB[s.kind] ? KB[s.kind].open(s) : !d3Fumed(s)); }
function gKeys3() { if (!D3.room || window.__entOn || mode !== 'play') return; const U = units[lead], tap = anim % .7 < .22; gDown(units.find(u => u.id === 'ranger'));
  if (K.id === 'veil' && K.R.st === 2) { if ((K.prog.pushes || 0) < 2 && spirits.some(s => s.kind === 'lean' && !(s.stun > 0) && hyp(s.x - WT.x, s.y - WT.y) < 60)) gKey('Space', WT.x, WT.y - 58, tap); }
  else if (U === BOY && !U.down) for (const s of spirits) { if (gTaught[s.kind] > 1) continue; if (s.g0 == null || s.steps > s.g0) s.g0 = s.steps; if (s.steps < s.g0) { s.g0 = s.steps; gTaught[s.kind] = (gTaught[s.kind] || 0) + 1; continue; } if (gOpen(s) && hyp(s.x - U.x, s.y - U.y) < 40) { gKey('Space', U.x, U.y - 44, tap); break; } }
  if (K.id === 'king' && K.R.ph === 1 && K.R.out > .25 && !K.R.fq) gPoint(U, WT.x, WT.y);   // back to her
  if (K.id === 'witch' && K.R.st === 0 && U === BOY) { const T = D3ROOM.trail; let n = 0, b = 1e9; for (let i = 0; i < 6; i++) { const d = hyp(T[i][0] - U.x, T[i][1] - U.y); if (d < b) { b = d; n = i; } } gLost = b > 16 || !U.moving ? gLost + 1 / 60 : 0; if (gLost > 2.5) gPoint(U, ...T[Math.min(5, n + 1)]); }
  if (K.id === 'witch' && K.R.st === 2 && K.R.t > 2.5) gPoint(U, 262, 262);   // her scorched footsteps are the way
  if (D3.exitOpen) { const [x, y] = D3.room.exit; if (hyp(x - U.x, y - U.y) > 80) gPoint(U, x, y + 14); } }
const g3_top = kTop; kTop = function () { g3_top(); gKeys3(); };
