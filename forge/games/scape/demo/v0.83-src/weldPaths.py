# weldPaths.py <in.html> <out.html> [new version]: the paths round the ranch and the first haven's road.
# Ashah, 25 Dec 1:25pm: "the up and right path at grandmas house and then it just suddenly moves in another direction". The yard's path left the gate going up and right and the
# road outside set off up and LEFT. Now the road carries on the way the yard's path was going and comes round in one bend. Where roads meet, the corners are worn in; a trail that
# ends in the grass thins out instead of stopping dead.
import sys,re
a,out=sys.argv[1:3];s=open(a).read()
def rep(x,y):
    global s
    if y in s: return
    assert s.count(x)==1,(s.count(x),x[:60]); s=s.replace(x,y)
rep("pts: [[+1367, +3458], [+1330, +3420], J1, [+1210, +3350]","pts: [[+1367, +3458], [+1389, +3438], [+1397, +3416], [+1381, +3398], [+1344, +3392], J1, [+1210, +3350]")
rep("[[875, 3715], [922, 3801]","[[930, 3736], [914, 3752], [910, 3771], [922, 3801]")
K="  for (const s of WL_SEGS) { const L = Math.hypot(s.bx - s.ax, s.by - s.ay), n = Math.ceil(L / 6);"
rep(K,"  for (let i = 0; i < 4; i++) koSet(890, 3718 + i * 12, 30);   // the open ground outside the west gate stays open\n"+K)
X="  WL_SEGS.length = 0; for (const s of roads) WL_SEGS.push(s); }"
rep(X,"""  { const wear = [], at = (S, n) => S[Math.max(0, Math.min(S.length - 1, n))];   // paths93
    for (const J of [J1, J2, J3, J4]) { const arms = []; for (const r of WL_ROADS) { const S = v16Smooth(r.pts), i = S.findIndex(p => Math.hypot(p[0] - J[0], p[1] - J[1]) < 1); if (i < 0) continue; for (const d of [-1, 1]) if (S[i + d * 5]) arms.push({S, i, d, hw: WL_HW[r.k], a: Math.atan2(S[i + d * 5][1] - J[1], S[i + d * 5][0] - J[0])}); }
      arms.sort((p, q) => p.a - q.a); arms.forEach((p, n) => { const q = arms[(n + 1) % arms.length], gap = ((q.a - p.a) + Math.PI * 2) % (Math.PI * 2); if (q === p || gap < .3 || gap > 2.5) return;
        for (const n_ of [3, 6]) { const A = at(p.S, p.i + p.d * n_), B = at(q.S, q.i + q.d * n_), hw = Math.min(p.hw, q.hw) * .8; let o = A; for (let k = 1; k <= 4; k++) { const t = k / 4, u = 1 - t, C = [0, 1].map(m => u * u * A[m] + 2 * u * t * (J[m] * .6 + (A[m] + B[m]) * .2) + t * t * B[m]); wear.push({ax: o[0], ay: o[1], bx: C[0], by: C[1], hw, k: 'trail', road: 'wear'}); o = C; } } }); }
    const thin = (id, end, L) => { const R = roads.filter(s => s.road === id); if (!end) R.reverse(); let d = 0; for (let i = R.length - 1; i >= 0 && d < L; i--) { d += Math.hypot(R[i].bx - R[i].ax, R[i].by - R[i].ay); R[i].hw *= Math.min(1, .2 + .8 * d / L); } };
    thin('swlane', 0, 54); thin('swlane', 1, 60); thin('j1w', 1, 80); thin('look', 1, 40); thin('tyrelook', 1, 50); thin('gully', 0, 70); thin('gully', 1, 60); roads.push(...wear); }
"""+X)
# the yard's edge is a wall you can't see from the paddocks: a rail fence along the top, bushes and an oak where the west and south sides had a gap
rep("WL_FENCES.push({k: 'rail', pts: [[758, 3701], [799, 3700], [856, 3672]]});","WL_FENCES.push({k: 'rail', pts: [[758, 3701], [799, 3700], [856, 3672]]});   // edge93\nWL_FENCES.push({k: 'rail', pts: [[914, 3447], [1334, 3447]]}); WL_PLACES.push(['bush_farm_0', 906, 3611], ['bush_farm_0', 904, 3586], ['bush_farm_0', 912, 3643], ['oak_farm_2', 1060, 3768], ['bush_farm_0', 1090, 3762], ['bush_farm_0', 1034, 3764], ['oak_farm_2', 734, 3262], ['oak_farm_2', 757, 3318], ['bush_farm_0', 727, 3284], ['bush_farm_0', 774, 3328]);")
if len(sys.argv)>3:
 m=re.findall(r'demo v0\.99[.\d]*</div>',s);assert len(m)==1;s=s.replace(m[0],f'demo v{sys.argv[3]}</div>')
open(out,'w').write(s)
