# LAG FIX L: python3 weldL.py <in.html> <out.html>
# When the light moves on (gold to dusk, dusk to night) the ground needs its next colours. They were only asked for on the frame the
# new light began, so every piece on screen was finished in one go: seven frames of 50 to 80 ms in the first steps out of the mine.
# Now the next light's ground is painted ahead, in the same small slices, and only ground the screen is really using is ever rushed.
import sys
s = open(sys.argv[1], encoding='utf-8').read(); assert 'LAG FIX L:' not in s
def sub(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:70]); s = s.replace(a, b)
sub("const wc0 = wlChunk; wlChunk = function (ci, cj, m) { if (m !== LM[0]", "const USED = {}; const wc0 = wlChunk; wlChunk = function (ci, cj, m) { if (inDW) USED[m] = lastT; if (m !== LM[0]")
sub("  const pick = () => { const S_ = WL.CH,", """  // LAG FIX L: the light that's coming next, readied before it's needed
  const ahead = () => { const L = LM.slice(); try { if (typeof hour === 'number') for (const h of [.2, .5]) { const q = mixAt(hour + h); for (const m of q[2] > 0 ? [q[0], q[1]] : [q[0]]) if (!L.includes(m)) L.push(m); } } catch (e) { } return L; };
  const pick = () => { const S_ = WL.CH,""")
sub("MS = sv ? sv.m : LM;", "MS = sv ? sv.m : ahead();")
sub("+ (m === MS[0] ? 0 : 60); if (d < bd)", "+ (m === MS[0] ? 0 : m === MS[1] ? 60 : 200); if (d < bd)")
sub("const urgent = !HOLD && job && jb && P0 &&", "const urgent = !HOLD && job && jb && P0 && lastT - (USED[jb[2]] || -1e9) < 120 &&")
# ground 40 px beyond the edge was finished in one frame too (up to 133 ms on a day 5 run): now sliced, with a bigger share of each frame
sub("< 128 + 240 + 40 &&", "< 128 + 240 + 4 &&"); sub("< 128 + 135 + 40;", "< 128 + 135 + 4;")
sub("job && need < 420 ? 8 : BUD", "job && need < 420 ? (jb && P0 && lastT - (USED[jb[2]] || -1e9) < 120 && Math.abs((jb[0] + .5) * WL.CH - P0[0]) < 448 && Math.abs((jb[1] + .5) * WL.CH - P0[1]) < 330 ? 11 : 8) : BUD")
# Continue into the first haven (or the stones): its edges show open land, painted on the first frames, 0.5 s twice. Same dark hold as outdoors,
# and the haven's two one-off set-ups happen under it instead of a second later
sub("if (o && o.scene === 'wild' && isFinite(o.x)) {", "const SO = o && (o.scene === 'wild' ? {x: 0, y: 0} : typeof SEAM !== 'undefined' && SEAM[o.scene]); if (SO && isFinite(o.x)) {")
sub("SV = {x: o.x, y: o.y, m:", "SV = {x: o.x + SO.x, y: o.y + SO.y, m:")
sub("if (wasT && !tl && scene === 'wild') { HOLD = 1; holdT = now; blanks = 1; cover(true); }", "if (wasT && !tl && (scene === 'wild' || SEAM[scene])) { HOLD = 1; holdT = now; blanks = 1; cover(true); }\n      else if (HOLD === 1) { HOLD = 2; try { if (!K37.ready) k37Init(); if (scene !== 'wild' && !POST26.done) { const k = scene; scene = 'wild'; try { post26Fix(); k38Init(); } finally { scene = k; } } } catch (e) { } }")
# in a scene the view drifts away from the boy, but the ground was readied round the boy: a pan ran into bare ground (0.2 s, ep 8's morning).
# While the view is away from him, the painter follows the view
sub("  const wpos = () => { if (typeof hero === 'undefined') return null;", "  let vw = 0; const wpos = () => { const q = wpos0(); if (!q || typeof cam === 'undefined' || HOLD === 1) return q; const H_ = scene === 'wild' ? {x: 0, y: 0} : SEAM[scene], X = cam.x + W / 2 + H_.x, Y = cam.y + H / 2 + H_.y, v = Math.abs(X - q[0]) > 60 || Math.abs(Y - q[1]) > 60 ? 1 : 0; if (v !== vw) { vw = v; lx = null; vx = vy = 0; } return v ? [X, Y] : q; };\n  const wpos0 = () => { if (typeof hero === 'undefined') return null;")
open(sys.argv[2], 'w', encoding='utf-8').write(s)
