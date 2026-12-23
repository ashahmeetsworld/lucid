"""land40.py: the old war road (episodes 12-13), painted with land39's own rock, grass and stairs so it is the same country.
It runs land39's painter on a new set of faces, then adds what the war left: a pass, square holes where the light was dug out, rails.
The result sits east of the cliffs on the same sheet (x + OX). The mine yard is a room of its own under it (ent-base, unchanged)."""
import numpy as np, sys, os
HERE = os.path.dirname(os.path.abspath(__file__)); P39 = os.path.join(HERE, '../../v0.39-src/art'); sys.path.insert(0, P39)
OX, OY = 1760, 0                                                             # where this land starts on the sheet
YARD = [2000, 1072]                                                          # where the mine yard's picture sits (800 x 560)
W40, H40 = 1612, 940
src = open(os.path.join(P39, 'land39.py'), encoding='utf-8').read()
a = src.index('FACES = ['); b = src.index('base = [curve('); r0 = src.index('ROUTE = [['); r1 = src.index('def dist(pts)'); cut = src.index("ST = {'s0'")
FACES = [
 dict(b=[(0,960),(200,930),(460,900),(800,890),(1100,892),(1400,915),(1612,950)], h=168),
 dict(b=[(0,930),(150,900),(200,700),(240,560),(330,500),(520,470),(760,456),(980,470),(1160,505),(1290,540),(1372,600),(1410,760),(1450,910),(1612,940)], h=132),
 dict(b=[(0,720),(170,690),(222,470),(270,290),(400,232),(640,206),(900,200),(1100,214),(1240,250),(1318,360),(1390,560),(1612,700)], h=196),
]
ROUTE = [[(330,512),(360,560),(470,610),(640,620),(840,640),(1010,640),(1160,620),(1286,556)], [(640,620),(640,480)], [(640,330),(640,290),(800,272),(980,266),(1120,272),(1180,232),(1180,40)], [(640,290),(520,280)]]
code = src[:a].replace('W, H = 1664, 1968', f'W, H = {W40}, {H40}').replace('default_rng(39)', 'default_rng(40)') + f'FACES = {FACES!r}\n' + src[b:r0] + f'ROUTE = {ROUTE!r}\n' + src[r1:cut].replace('rng.integers(0, 6)', 'rng.integers(0, len(FACES))')
exec(compile(code, 'land39 on new faces', 'exec'))
# ---------- the stair up, and the pass cut through the top wall
ST = {'s0': stairs(1, 640, 50)}
PX = 1180; pt, pb = 0, int(base[2][PX]) + 4
wl, wr, y = np.zeros(H, int), np.zeros(H, int), 0
r_ = np.random.default_rng(8)
while y < pb:                                                                # its cheeks step in and out by whole rocks
    k = int(r_.integers(9, 20)); wl[y:y+k] = 34 + r_.integers(-6, 9); y += k
y = 5
while y < pb: k = int(r_.integers(9, 20)); wr[y:y+k] = 34 + r_.integers(-6, 9); y += k
wr[:5] = wr[5]
for y in range(pt, pb):
    for x in range(PX - wl[y], PX + wr[y] + 1):
        d_ = min(x - PX + wl[y], PX + wr[y] - x); A[y, x] = O('rock', 0) if d_ < 3 else O('grass', 0) if d_ < 5 else O('dirt', 1) if d_ < 8 or n9[y, x] < .3 else O('dirt') + 2 + int(np.digitize(n24[y, x]*.5 + n9[y, x]*.5, [.42, .62])); face[y, x] = -1
        if d_ > 7 and y > 60: walk[y, x] = True
    A[y, PX + wr[y] + 1:PX + wr[y] + 4] = O('rock', 6 if (y // 7) % 3 else 5); A[y, PX - wl[y] - 3:PX - wl[y]] = O('rock', 1)
# the cheeks are cut rock with a face to them, and the road runs up into the cut instead of stopping at a line
for y in range(pt, pb + 1):
    for s, e in ((-1, PX - wl[min(y, pb-1)]), (1, PX + wr[min(y, pb-1)])):
        for k in range(14):
            x = e - s * k; seam = (y + int(6 * n9[y, x])) % 17 < 2 or k == 13 or k == (y // 17 * 5) % 9 + 2
            A[y, x] = O('rock', 0 if seam else (3 if s < 0 else 4) - (k > 8) - (n24[y, x] < .42)); face[y, x] = -1
            if k < 8: walk[y, x] = False
for y in range(pb - 8, pb + 34):
    t = max(0, (y - pb) / 34); xm = PX - 34 * t                              # it leans off to the west, the way the road goes
    for x in range(PX - 110, PX + 70):
        if y < pb + 1:
            if abs(x - PX) > 21: continue
        elif abs(x - xm) > 34 * (1 - t ** 1.6) + 10 + (n9[y, x] - .5) * 26 + (n24[y, x] - .5) * 24 - 14 * t or face[y, x] >= 0: continue
        A[y, x] = O('dirt', 1) if n9[y, x] < .3 else O('dirt') + 2 + int(np.digitize(n24[y, x]*.5 + n9[y, x]*.5, [.42, .62]))
# ---------- square holes where the light was dug out of the rock. Nothing shines in there now
HOLES = []
def hole(i, x, up, w, h):
    y1 = int(base[i][x]) - up; HOLES.append([x + OX, y1, w, h])
    for y in range(y1 - h - 4, y1 + 4):
        for q in range(x - w//2 - 5, x + w//2 + 6):
            ins = abs(q - x) < w//2 - (2 if (y // 5) % 3 == 0 else 0) and y1 - h <= y < y1; rim = abs(q - x) <= w//2 + 3 and y1 - h - 3 <= y < y1 + 3
            if ins: A[y, q] = O('void', 0 if y > y1 - h + 3 and abs(q - x) < w//2 - 3 else 1)
            elif rim: A[y, q] = O('rock', 5 if y < y1 - h else 6 if y >= y1 else 4 if q < x else 2)
    r = np.random.default_rng(x)
    for k in range(7):                                                       # pick marks round it, and grey crumbs of what it was
        q, y = x + int(r.integers(-w//2 - 12, w//2 + 12)), y1 - int(r.integers(4, h)); 
        if abs(q - x) > w//2 + 4: 
            for e in range(5): A[y + e, q + e // 2] = O('rock', 0); A[y + e, q + e // 2 + 1] = O('rock', 5)
    for k in range(4): q = x - w//2 + int(r.integers(0, w)); A[y1 - 3:y1, q] = O('salt', 0); A[y1 - 2:y1, q + 1] = O('slate', 3)
for i, x, up, w, h in [(1, 470, 20, 22, 20), (1, 780, 24, 34, 34), (1, 862, 34, 20, 18), (1, 1010, 18, 40, 36), (1, 1110, 30, 22, 26), (1, 1204, 22, 30, 30), (2, 470, 40, 26, 24), (2, 770, 26, 34, 32), (2, 850, 60, 20, 18), (2, 960, 28, 38, 36), (2, 1040, 50, 22, 22)]: hole(i, x, up, w, h)
# ---------- the way in from the village, the way on to the mine
def mouth(xc, yb, w, h):
    for y in range(yb - h - 5, yb + 1):
        for x in range(xc - w//2 - 7, xc + w//2 + 8):
            u = abs(x - xc) / (w / 2); top = yb - h; roof = top <= y < top + 7
            if y >= top and u < 1: A[y, x] = O('void', 0 if u < .8 and y > top + 12 else 1)
            if (1 <= u and abs(x - xc) <= w//2 + 6 and y >= top): A[y, x] = O('wood', 3 if abs(x-xc) < w//2 + 2 or x < xc else 1) if (y // 13 + (x > xc)) % 5 else O('wood', 2)
            if roof and abs(x - xc) <= w//2 + 7: A[y, x] = O('wood', [5, 4, 3, 3, 3, 2, 0][y - top]) if (x // 17) % 6 or y % 3 else O('wood', 2)
            if y == top - 1 and abs(x - xc) <= w//2 + 7: A[y, x] = O('void', 0)
GATE_W = [330, int(base[1][330])]; GATE_E = [1286, int(base[1][1286])]; mouth(*GATE_W, 42, 46); mouth(*GATE_E, 46, 50)
# ---------- rails: out of the mine road, back along the shelf until the grass has them
RL = [(1286, GATE_E[1] - 4), (1285, 566), (1270, 592), (1236, 612), (1180, 622), (1100, 634), (1010, 648), (900, 652), (800, 640), (724, 630)]
def rails(pts):
    q = []; 
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        n = int(np.hypot(x1 - x0, y1 - y0)); q += [(x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n) for k in range(n)]
    q = np.array(q); k = np.ones(31) / 31; q = np.stack([np.convolve(np.pad(q[:, i], 15, 'edge'), k, 'valid') for i in (0, 1)], 1); g_ = np.gradient(q, axis=0); L = np.hypot(g_[:, 0], g_[:, 1])[:, None]; g_ = g_ / np.maximum(L, 1e-6); nx = np.stack([-g_[:, 1], g_[:, 0]], 1); N = len(q); r = np.random.default_rng(3)
    def dot(p, c, w=1, h=1):
        x, y = int(round(p[0])), int(round(p[1])); A[y:y+h, x:x+w] = c
    for i in range(4, N, 8):
        if r.random() < .08 + .34 * max(0, i / N - .6) * 2.5: continue
        t = (r.random() - .5) * .3
        for s in np.arange(-10, 10.1, .5):
            p = q[i] + nx[i] * s * [1, .8] + g_[i] * s * t; dot(p, O('wood', 2 if r.random() < .8 else 3), 3, 2); dot(p + [0, 2], O('dirt', 0), 3, 1)
    for s in (-6, 6):
        for i in range(N):
            if n9[int(q[i][1]) , int(q[i][0])] < .30 * max(0, i / N - .35) * 2.6: continue           # grass over it
            p = q[i] + nx[i] * s * [1, .8]; dot(p, O('iron', 1), 2, 3); dot(p, O('iron', 3) if (i // 5) % 3 else O('slate', 4), 2, 1)
    return [[int(x) + OX, int(y)] for x, y in q[::20]]
RAIL = rails(RL)
# ---------- where he can walk (land39's own rule, on these faces)
ter = np.zeros((H, W), bool)
for i in (1, 2): ter |= (terr == i) & (face < 0)
e = ter.copy()
for k in range(1, 7): e &= np.roll(ter, -k, 0)
for k in range(1, 4): e &= np.roll(ter, k, 0)
for k in (3, 6): e &= np.roll(ter, k, 1) & np.roll(ter, -k, 1)
walk |= e; walk[:, :60] = False; walk[:, 1540:] = False; walk[:60] = False
for gx, gy in (GATE_W, GATE_E): walk[gy - 14:gy + 8, gx - 15:gx + 16] = True
walk[terr == 3] = False
BOX = [(1, 236, 1366, 0, 790), (2, 280, 1300, 0, 460)]                       # shelf: x from, to, y from, to
for t, x0, x1, y0, y1 in BOX:
    m = terr == t; m &= (X[None] < x0) | (X[None] > x1) | (Y > y1); walk[m & (face < 0)] = False
walk[60:pb, PX-24:PX+25] |= (face[60:pb, PX-24:PX+25] < 0)
g4 = walk[2::4, 2::4].copy()
