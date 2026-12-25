"""lake.py: the way from the mine to Kindlewick (end of ep 13 to ep 14). Same painter and palette as the cliff country (land39.py).
World box: x 3072..4864, y 1536..2304. Palette number 0 = leave the town's own ground alone. Writes lake.png (palette numbers), lake.json, walk grid."""
import numpy as np, json, sys, os, base64
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); P39 = os.path.join(HERE, '../v0.39-src/art'); sys.path.insert(0, P39)
src = open(os.path.join(P39, 'land39.py'), encoding='utf-8').read()
W, H = 1792, 768
def grab(a, b): return src[src.index(a):src.index(b)]
from pal39 import IDX, show, PAL
rng = np.random.default_rng(53)
exec(grab('def noise', 'FACES = [').replace('random(24)', 'random(40)').replace('random(60)', 'random(90)'))
# feet of the three rock faces: 2 = the mine's hill, 1 = its shelf down to the lake, 0 = the drop below the trail
def C(pts, seed, jag=4): return curve(pts, seed, jag)
B2 = [(0,330),(100,318),(170,250),(240,214),(330,206),(450,208),(560,200),(640,176),(700,150),(740,120),(1792,120)]
B1 = [(0,446),(300,440),(560,440),(660,430),(722,352),(744,268),(752,214),(756,170),(1792,150)]
B0 = [(0,650),(300,645),(600,640),(900,622),(1150,636),(1350,652),(1500,640),(1792,628)]
h2 = np.interp(X, [0,140,260,420,600,690,740,1792], [140,140,150,156,140,110,60,0]); h1 = np.interp(X, [0,560,660,722,748,758,1792], [104,104,100,74,46,0,0]); h0 = np.full(W, 128)
base = [C(B0, 100), C(B1, 101), C(B2, 102)]; lip = [np.round(C([(x, y) for x, y in b], 200 + i, 3) - h).astype(int) for i, (b, h) in enumerate(((B0, h0), (B1, h1), (B2, h2)))]
for i, h in enumerate((h0, h1, h2)): base[i] = np.where(h < 6, lip[i], base[i]); lip[i] = np.minimum(lip[i], base[i])
for i in (1, 2): lip[i] = np.where(X > (762 if i == 1 else 790), base[i], lip[i])
HG = [128, 104, 150]; Y = np.arange(H)[:, None]
face = np.full((H, W), -1, np.int8); terr = np.full((H, W), 3, np.int8)
for i in (2, 1, 0):
    f = (Y >= lip[i]) & (Y < base[i]); face[f] = i; below = Y >= base[i]; terr[below] = i; face[below] = -1
O = lambda k, n=0: IDX[k] + n
A = np.zeros((H, W), np.uint8)
ROUTE = [[(330,206),(338,250),(400,272),(500,280),(600,284),(690,262)], [(600,284),(600,470),(700,462),(800,424),(880,400),(960,380),(1040,352),(1110,366),(1180,404),(1290,404),(1356,356),(1376,280),(1396,200),(1388,110)]]
exec(grab('def dist(pts)', 'n64, n24'))
n64, n24, n9, n4 = noise(W,H,70,1), noise(W,H,26,2), noise(W,H,9,3), noise(W,H,4,4); fine = rng.random((H, W), dtype=np.float32)
v = n64 * .62 + n24 * .26 + n9 * .12; G = np.digitize(v, [.24, .36, .72]) + 1; A[:] = O('grass') + G
d = np.minimum.reduce([dist(r) for r in ROUTE]); p = d + (n24 - .5) * 14 + (n9 - .5) * 11 + (n4 - .5) * 5
yard = np.hypot((X - 350) / 96, (Y - 238) / 40) + (n24 - .5) * .6 + (n9 - .5) * .3; tip = np.hypot((X - 676) / 50, (Y - 262) / 26) + (n24 - .5) * .5; p = np.minimum(p, np.minimum(yard, tip) * 13)
A[p < 17] = O('dirt', 1); A[p < 15] = O('dirt', 2); m = p < 13; A[m] = O('dirt') + 2 + np.digitize(n24[m]*.5+n9[m]*.5, [.42, .62])
ground = face < 0
# ---------- the lake: under the town's wall, the falls come down into its west end
LK = [(750,176),(800,160),(1190,90),(1290,102),(1322,150),(1336,190),(1318,232),(1290,262),(1296,300),(1270,338),(1206,352),(1150,336),(1104,300),(1050,292),(1000,312),(940,338),(868,350),(808,338),(774,300),(756,250)]
from PIL import ImageDraw
im = Image.new('L', (W, H)); ImageDraw.Draw(im).polygon(LK, fill=255)
from scipy.ndimage import distance_transform_edt as edt, gaussian_filter as gf
sd = edt(np.array(im) > 0) - edt(np.array(im) == 0) + (n24 - .5) * 22 + (n9 - .5) * 8; wat = (sd > 0) & (face < 0); inner = edt(wat)
shore = (sd > -7 - n9 * 5) & ~wat & ground; sand = (sd > -17 - n24 * 12) & ~wat & ~shore & ground
exec(grab('def stamp', "for _ in range(9000)"))
wetish = sd > -22
for _ in range(11000):
    x, y = int(rng.integers(4, W-10)), int(rng.integers(4, H-6))
    if not ground[y, x] or p[y, x] < 20 or n24[y, x] < .40 or wetish[y, x]: continue
    t = TUFT[rng.integers(4)]; s = int(G[y, x]); stamp(x, y, t, {'a': O('grass', min(6, s+2)), 'b': O('vine', 2) if (x+y) % 3 else O('grass', max(0, s-1)), 'c': O('grass', max(0, s-3))})
for _ in range(1100):
    x, y = int(rng.integers(4, W-10)), int(rng.integers(4, H-6))
    if not ground[y, x] or wat[y, x]: continue
    if p[y, x] < 22 or rng.random() < .25: stamp(x, y, [['.aa.', 'abbc', '.cc.'], ['aa.', 'bbc'], ['.aab.', 'abbbc', 'cbbcc', '.ccc.']][rng.integers(3)], {'a': O('slate', 5), 'b': O('slate', 3), 'c': O('rock', 2)})
    elif rng.random() < .22: q = O('pink', int(rng.integers(1, 3))) if rng.random() < .5 else O('salt', 1); stamp(x, y, ['.a.', 'aba', '.a.'], {'a': q, 'b': O('grass', 6)})
A[sand] = (O('dirt') + 3 + (n9 > .5) + (n4 > .72))[sand]; A[shore] = (O('rock') + 2 + np.digitize(n9, [.35, .6, .85]))[shore]
dl = inner + (n24 - .5) * 16 + (n9 - .5) * 5; A[wat] = (O('water') + np.where(dl < 5, 3, np.where(dl < 13, 2, np.where(dl < 30, 1, 0))))[wat]
up = wat & ~np.roll(wat, 1, 0); A[up] = O('rock', 0); A[np.roll(up, 1, 0) & wat] = O('water', 4); dn = wat & ~np.roll(wat, -1, 0); A[dn] = O('water', 5); lf = wat & ~np.roll(wat, 1, 1); A[lf] = O('water', 4)
for _ in range(210):
    x, y = int(rng.integers(760, 1330)), int(rng.integers(130, 356)); L = int(rng.integers(3, 9))
    if wat[y, x:x+L].all(): A[y, x:x+L] = O('water', 3 if inner[y, x] > 22 else 4)
def lily(x, y):
    for j in range(-3, 4):
        for i in range(-6, 7):
            if (i/6)**2 + (j/3.2)**2 < 1 and not (i > 0 and abs(j) < i * .5 and i < 6) and wat[y+j, x+i]: A[y+j, x+i] = O('vine', 3 if j < 1 else 2)
    if (x + y) % 3 == 0: A[y-2:y+1, x-2:x+2] = O('pink', 2); A[y-1, x-1:x+1] = O('salt', 2)
for x, y in [(826,318),(842,326),(872,322),(1000,300),(1016,308),(1206,326),(1222,316),(1240,330),(1280,270),(1286,300),(1130,318)]: lily(x, y)
# ---------- the rock
exec(grab('def boulders', "d1, gap, U, V, R = boulders(19, 36, 7)"))
d1, gap, U, V, R = boulders(19, 36, 7)
fold = np.interp(X, np.arange(0, W + 60, 46), np.random.default_rng(5).random(W // 46 + 6)[:len(np.arange(0, W + 60, 46))]); fs = np.gradient(np.convolve(np.pad(fold, 6, 'edge'), np.ones(13)/13, 'valid')) * 30
FACES = [dict(h=h) for h in HG]
exec(grab('for i in range(len(FACES)):\n    m = face == i; t', '# hanging vines'))
for _ in range(130):
    i = int(rng.integers(0, 3)); x = int(rng.integers(20, W-20)); l = lip[i][x]
    if l < 0 or l >= H-40 or face[l, x] != i or n64[l, x] < .4 or (i == 2 and 270 < x < 400): continue
    for s in range(int(rng.integers(3, 7))):
        xx = x + s * 3 + int(rng.integers(-1, 2)); L = int(rng.integers(14, 60))
        for k in range(L):
            y = l + k; xk = xx + (1 if (k // 5) % 2 else 0)
            if y >= H or xk >= W or face[y, xk] != i: break
            A[y, xk] = O('vine', 2 if k % 5 else 4)
            if k % 5 in (1, 2) and face[y, xk-1] == i: A[y, xk-1] = O('vine', 1 if k % 5 == 2 else 3)
walk = np.zeros((H, W), bool)
exec(grab('def stairs(', 'def holds('))
ST = stairs(1, 600, 48)
# ---------- the mine's back door: the same timber as the front, open, nothing nailed over it
MX, MY = 330, int(base[2][310:350].max()) + 1
def R_(x, y, w, h, c): A[y:y+h, x:x+w] = c
for y in range(MY - 78, MY + 1):                                              # loose rock round the frame
    for x in range(MX - 48, MX + 49):
        e = ((x - MX) / 48) ** 2 + ((y - MY) / 78) ** 2
        if e < 1 and gap[y, x] < .1: A[y, x] = O('rock', 0)
for y in range(MY - 54, MY + 2):
    for x in range(MX - 25, MX + 26):
        t = (MY - y) / 54; a = abs(x - MX) / 25; A[y, x] = O('void', 0 if a < .62 + (n4[y, x] - .5) * .2 and t > .16 else 1 if t > .06 else 2)
for k in range(6): R_(MX - 20 + k * 2, MY - 48 + k * 9, 2, 9, O('rock', 1))        # the first of the wall, going in
def post(x, y0, y1, w=9):
    for y in range(y0, y1):
        for i in range(w): A[y, x + i] = O('wood', 0 if i in (0, w - 1) else 4 if i in (1, 2) else 2 if i > w - 4 else 3) if (y * 7 + i * 3) % 23 else O('wood', 1)
post(MX - 34, MY - 60, MY + 3); post(MX + 25, MY - 60, MY + 3)
for x in range(MX - 45, MX + 46):
    s = int((x - MX) * .04); y0 = MY - 72 + s; R_(x, y0, 1, 1, O('wood', 0)); R_(x, y0 + 1, 1, 3, O('wood', 5)); R_(x, y0 + 4, 1, 5, O('wood', 3 if (x // 13) % 4 else 4)); R_(x, y0 + 9, 1, 3, O('wood', 1)); R_(x, y0 + 12, 1, 2, O('void', 0))
for x in (MX - 32, MX + 28): R_(x, MY - 66, 5, 6, O('iron', 2)); R_(x + 1, MY - 65, 2, 2, O('iron', 3))
for x0, sgn in ((MX - 26, 1), (MX + 24, -1)):                                   # braces in the corners
    for k in range(13): R_(x0 + sgn * k, MY - 45 - k, 3, 3, O('wood', 3)); A[MY - 42 - k, x0 + sgn * k] = O('wood', 1)
# ---------- rails out of the dark and along the shelf, to where they stop
RL = [(330, MY - 14), (331, MY + 14), (342, MY + 34), (372, MY + 50), (420, MY + 60), (480, MY + 64), (540, MY + 62), (610, MY + 52), (664, MY + 32), (712, MY + 22), (752, MY + 21)]
from scipy.interpolate import splprep, splev
tck, _u = splprep(np.array(RL, float).T, s=0); uu = np.linspace(0, 1, 1500); rx, ry = splev(uu, tck); dx, dy = splev(uu, tck, der=1); L = np.hypot(dx, dy); nx, ny = -np.array(dy) / L, np.array(dx) / L
arc = np.concatenate([[0], np.cumsum(np.hypot(np.diff(rx), np.diff(ry)))]); arc_end = arc[-1]; k = 0
while k * 7.5 < arc_end:
    i = int(np.searchsorted(arc, k * 7.5)); miss = (k * 37 % 11) == 3; k += 1
    if i >= 1500 or miss: continue
    for t in np.linspace(-11, 11, 40):
        x, y = int(round(rx[i] + nx[i] * t)), int(round(ry[i] + ny[i] * t * .8))
        A[y, x] = O('wood', 3); A[y + 1, x] = O('wood', 2); A[y + 2, x] = O('wood', 0)
for sg in (-6.5, 6.5):
    for i in range(1500):
        x, y = int(round(rx[i] + nx[i] * sg)), int(round(ry[i] + ny[i] * sg * .8)); A[y - 2, x] = O('iron', 3); A[y - 1, x] = O('iron', 2); A[y, x] = O('iron', 0)
# ---------- spoil: what they dug out, tipped along the shelf's edge
def heap(cx, cy, w, h, seed):
    r = np.random.default_rng(seed)
    for _ in range(int(w * h / 9)):
        a = r.random() * 6.28; q = r.random() ** .6; x = int(cx + np.cos(a) * q * w); yb = cy - (1 - abs(x - cx) / w) * h * r.random(); y = int(yb); s = int(r.integers(2, 6)); c = int(r.integers(0, 3))
        for j in range(s):
            for i in range(s + 1):
                if (i in (0, s) and j in (0, s - 1)): continue
                A[y + j, x + i] = O('slate', 5 if j == 0 else 3 + (c == 0) if j < s - 1 else 1)
heap(236, 262, 34, 22, 1); heap(500, 322, 44, 13, 2); heap(446, 222, 26, 13, 3)
# ---------- wild flowers in drifts
fl = noise(W,H,46,21) * .6 + noise(W,H,15,22) * .4; kind = noise(W,H,90,23)
for _ in range(26000):
    x, y = int(rng.integers(3, W-4)), int(rng.integers(3, H-4))
    if face[y, x] >= 0 or p[y, x] < 19 or wat[y, x] or sd[y, x] > -9 or fl[y, x] < .54 + rng.random() * .16 or terr[y, x] == 0 and y > 640: continue
    k = kind[y, x]; c = O('salt', 1 + int(rng.random() < .5)) if k < .45 else O('pink', 1 + int(rng.random() < .6)) if k < .6 else O('grass', 6)
    A[y, x:x+2] = c; A[y+1, x] = c
    if rng.random() < .5: A[y+2, x] = O('vine', 2)
# ---------- the old bridge: the rails crossed the lake here once. It fell a long time ago and things have grown on it since
YD, HF = 220, 40; gr = np.random.default_rng(77)
def span(x0, x1, cutl, cutr, pier0):
    """deck seen from above, then its south face with arches, standing in the water; cutl/cutr = which ends are broken"""
    rag = lambda n: np.convolve(gr.random(n + 8), np.ones(5) / 5, 'same')[4:n+4]
    L = x0 + (cutl * 26 * rag(HF + 34)).astype(int) + cutl * (np.arange(HF + 34) // 5); R_e = x1 - (cutr * 26 * rag(HF + 34)).astype(int) - cutr * (np.arange(HF + 34) // 5)[::-1] // 2
    for j in range(20):                                                       # deck: flags, worn grass between them
        y = YD + j; row = j // 5; off = (row * 9) % 17
        for x in range(L[j], R_e[j]):
            e = j in (0, 19) or x < L[j] + 1 or x >= R_e[j] - 1; jn = j % 5 == 4 or (x + off) % 17 == 0; g_ = n24[y, x] * .6 + n9[y, x] * .6
            A[y, x] = O('slate', 0) if e else O('grass', 2 + int(n4[y, x] * 3)) if g_ > .68 else O('slate', 2) if jn else O('slate', 5 if j < 3 else 4 if n9[y, x] + n4[y, x] * .4 > .62 else 3)
    for j in range(HF + 8):                                                   # the face
        y = YD + 20 + j; q = min(j + 20, HF + 33)
        sg_ = (j // 6 * 7) % 11 if j < HF + 8 else 0
        for x in range(L[q] - (sg_ if x0 < 710 else 0), R_e[q] + (sg_ if x1 > 1330 else 0)):
            u = (x - pier0) % 58; ax = (u - 37) / 21; arch = 750 < x < 1300 and u >= 16 and j > 30 - 22 * np.sqrt(max(0, 1 - ax * ax)); ring = 747 < x < 1303 and u >= 13 and not arch and j > 25 - 25 * np.sqrt(max(0, 1 - (ax * .88) ** 2))
            low = HF + int(n9[y, x] * 6) - (0 if not arch else 0)
            if j >= low: continue
            if arch: 
                A[y, x] = O('slate', 0) if j < 30 - 22 * np.sqrt(max(0, 1 - ax * ax)) + 6 else O('dirt', 0 if j < 44 else 1) if not wat[y, x] else O('water', 0) if n4[y, x] < .8 else O('water', 1); continue
            row = j // 6; off = (row % 2) * 6; jn = j % 6 == 5 or (x + off) % 12 == 0; b_ = n9[y, x] * .7 + n4[y, x] * .3
            A[y, x] = O('slate', 5) if j == 0 else O('slate', 1) if j < 3 or jn else O('vine', 1 + int(b_ * 3)) if (j > HF - 10 and b_ > .42) or n24[y, x] > .66 and b_ > .5 else O('slate', (4 if ring else 3) - int(b_ > .6) - int(u > 11 and u < 16))
    for x in range(L[-1], R_e[-1]):                                           # what the water makes of it
        u = (x - pier0) % 58
        if u >= 16: continue
        for k in range(34):
            y = YD + 20 + HF + 4 + k
            if wat[y, x] and n4[y, x // 1] + (y % 3 == 0) * .3 < .75 - k * .017: A[y, x + int(np.sin(k * .9) * 1.6)] = O('slate', 1) if k < 9 else O('water', 0)
    for _ in range((x1 - x0) // 5):                                           # it hangs down in green
        x = int(gr.integers(x0 + 8, x1 - 8)); Lh = int(gr.integers(5, 26))
        for k in range(Lh):
            y = YD + 18 + k; xk = x + (1 if (k // 4) % 2 else 0)
            if L[min(k + 18, HF + 33)] <= xk < R_e[min(k + 18, HF + 33)]: A[y, xk] = O('vine', 3 if k % 4 else 4); A[y, xk - 1] = O('vine', 1 + k % 2)
span(706, 850, 0, 1, 744); span(922, 974, 1, 1, 940); span(1048, 1176, 1, 1, 1064); span(1254, 1336, 1, 0, 1300)
for cx, cy, n in [(872,292,7),(900,284,5),(1000,290,7),(1022,296,4),(1200,290,6),(1226,282,5)]:   # what came down
    for _ in range(n):
        x, y, s_ = int(cx + gr.normal(0, 13)), int(cy + gr.normal(0, 5)), int(gr.integers(3, 8))
        if not wat[y + 4, x]: continue
        A[y:y+s_, x:x+s_+2] = O('slate', 3); A[y, x:x+s_+2] = O('slate', 5); A[y+s_-1, x:x+s_+2] = O('slate', 1); A[y+s_, x-2:x+s_+4] = O('water', 4)
for sg, y in ((0, YD + 5), (1, YD + 13)):                                      # two rails out to nothing
    for x in range(716, 812 - sg * 22): dy = int(max(0, x - 786 + sg * 22) ** 1.4 * .07) if not sg else 0; A[y - 1 - dy, x] = O('iron', 3); A[y - dy, x] = O('iron', 1)
# ---------- the old stone on the shelf: a row of tall pillars the rails were laid through, long after whoever built them had gone
def leaves(cx, cy, rx, ry, n, bl=.1):
    Q = sorted([(cx + gr.normal(0, .45) * rx, cy + gr.normal(0, .45) * ry) for _ in range(n)], key=lambda q: q[1])
    for x, y in Q:
        x, y = int(x), int(y); q = int(gr.integers(2, 5))
        for j in range(-q, q + 1):
            for i in range(-q, q + 1):
                if i * i + j * j > q * q + 1 or not (0 <= y + j < H and 0 <= x + i < W): continue
                l = -(i * .5 + j) / q; A[y + j, x + i] = O('vine', 4 if l > .75 else 3 if l > .15 else 2 if l > -.45 else 1)
        if gr.random() < bl: A[y - 1, x:x+2] = O('salt', 2); A[y, x] = O('salt', 1)
def pillar(x, foot, w, h, whole):
    rag = (np.convolve(gr.random(w + 4), np.ones(3) / 3, 'same')[2:w+2] * 9).astype(int) if not whole else np.zeros(w, int)
    for i in range(-2, w + 9): 
        for j in range(5): 
            if 0 <= foot - 2 + j < H and A[foot-2+j, x+i+2] and j < 4 - abs(i - w / 2) / w * 2: A[foot - 2 + j, x + i + 2] = O('grass', 0)
    for i in range(w):
        u = i / (w - 1); c = [1, 3, 5, 6, 6, 5, 5, 4, 3, 3, 2, 1][min(11, int(u * 12))]; cv = int(round((1 - (2 * u - 1) ** 2) * 3))
        for j in range(h - rag[i]):
            y = foot - j + cv - 2; jn = (j + 3) % 13 == 0; b_ = n9[y, x + i] * .6 + n4[y, x + i] * .4
            A[y, x + i] = O('vine', 2 + int(b_ * 2.4)) if b_ > .63 and (j < 14 or u < .3) else O('slate', max(0, c - 2)) if jn else O('slate', min(6, c + ((j + 3) % 13 == 12))) if b_ > .3 else O('slate', max(1, c - 1))
    for i in range(-3, w + 3):                                                # foot, and a head if it still has one
        for j in range(6): A[foot + 1 - j, x + i] = O('slate', 1 if j == 0 or i in (-3, w + 2) else 5 if j == 5 else 3 if i > w * .6 else 4)
        if whole:
            for j in range(8): A[foot - h - j, x + i] = O('slate', 1 if j == 0 or i in (-3, w + 2) else 6 if j > 5 else 3 if i > w * .6 else 4)
def arch(xa, xb, foot, h, w):
    cx, R0 = (xa + w + xb) / 2, (xb - xa - w) / 2
    for y in range(int(foot - h - R0 - 22), foot - h + 1):
        for x in range(xa - 2, xb + w + 2):
            d = np.hypot(x - cx, (y - (foot - h)) * 1.05)
            if d < R0 or y < foot - h - R0 - 13 - 2 * n24[y, x] * 3: continue
            vs = int(np.degrees(np.arctan2(foot - h - y, x - cx)) // 15); ringd = d < R0 + 9; b_ = n9[y, x] * .6 + n4[y, x] * .4; e = abs((np.degrees(np.arctan2(foot - h - y, x - cx)) / 15) % 1) < .1
            A[y, x] = O('slate', 1) if d < R0 + 1 or (ringd and e) or x in (xa - 2, xb + w + 1) else O('slate', 5 if vs % 2 else 4) if ringd else O('slate', 2) if (y % 7 == 0 or (x + (y // 7 % 2) * 6) % 13 == 0) else O('slate', 4 - int(b_ > .55))
PF = 236; SP = [(404, 44, 0), (452, 74, 1), (512, 74, 1), (572, 56, 0), (632, 82, 1), (684, 30, 0)]
for x, h_, wh in SP: pillar(x, PF, 17, h_, wh)
arch(452, 512, PF, 82, 17)
leaves(490, PF - 122, 34, 9, 46); leaves(456, PF - 92, 9, 26, 34); leaves(530, PF - 108, 9, 14, 18); leaves(641, PF - 90, 17, 8, 26); leaves(646, PF - 66, 6, 22, 20); leaves(581, PF - 52, 10, 5, 10); leaves(411, PF - 38, 11, 7, 14)
for x, h_ in [(428, 9), (482, 14), (656, 11)]: pillar(x, 312, 17, h_, 0); leaves(x + 4, 312, 9, 3, 7, .2)
for x, y, L_ in [(536, 312, 40), (392, 244, 0)]:                              # one that fell, in its drums
    for q in range(3 if L_ else 1):
        for i in range(13):
            for j in range(14): A[y - j, x + q * 15 + i] = O('slate', 1 if i in (0, 12) or j in (0, 13) else 5 if j > 9 else 4 if j > 5 else 3 if j > 2 else 2)
    if L_: leaves(x + 20, y - 8, 20, 4, 14, .2)
for y in range(243, 300):                                                     # the floor they stood on, under the grass
    for x in range(396, 700):
        if A[y, x] in range(O('grass', 0), O('grass', 6) + 1) and n24[y, x] * .6 + n9[y, x] * .4 > .52: jn = y % 9 == 0 or (x + y // 9 % 2 * 8) % 16 == 0; A[y, x] = O('grass', 1) if jn else O('slate', 5 if y % 9 == 1 else 4 if (x // 16 + y // 9) % 3 else 3)
# ---------- somebody's garden, on the slope by the gate
GX, GY = 1428, 236
for r_ in range(4):
    y = GY + r_ * 11
    for x in range(GX, GX + 50):
        A[y:y+7, x] = [O('dirt', 1), O('dirt', 2), O('dirt', 3), O('dirt', 2), O('dirt', 1), O('dirt', 1), O('dirt', 0)]
for r_ in range(4):
    y = GY + r_ * 11
    for q, x in enumerate(range(GX + 5, GX + 48, 9)):
        if r_ % 2: stamp(x, y - 2, ['..aaa..', '.abaab.', 'aabcaba', 'abcacbb', '.cbbcc.'], {'a': O('grass', 6), 'b': O('vine', 4), 'c': O('vine', 1)})
        else: stamp(x, y - 5, ['a..a.a', '.a.b.a', 'a.bab.', '..cc..', '.rrrr.', '..ss..'], {'a': O('vine', 4), 'b': O('vine', 3), 'c': O('vine', 1), 'r': O('red', 4), 's': O('red', 2)})
for x in range(GX - 6, GX + 56):                                              # a low fence
    for y0 in (GY - 9, GY + 46):
        A[y0, x] = O('wood', 4); A[y0 + 1, x] = O('wood', 1)
        if x % 9 == 0: A[y0-4:y0+4, x] = O('wood', 5); A[y0-4:y0+4, x+1] = O('wood', 2)
dp = dist([(1386, 312), (1440, 318), (1500, 296), (1534, 236)]) + (n9 - .5) * 6
m = (dp < 7) & ground; A[m] = O('dirt', 3); A[(dp >= 7) & (dp < 9) & ground] = O('dirt', 1)
# ---------- walking
ter = (((terr == 2) & (Y > base[2] + 4)) | ((terr == 1) & (Y > base[1] + 4))) & (face < 0); ter &= ~wat & ~(sd > -3)
e = ter.copy()
for k in range(1, 7): e &= np.roll(ter, -k, 0)
for k in (3, 6): e &= np.roll(ter, k, 1) & np.roll(ter, -k, 1)
walk |= e; walk[:, :190] = False; walk[230:275, 196:276] = False; walk[300:326, 452:552] = False; walk[206:226, 418:476] = False
walk[MY-4:MY+12, MX-18:MX+18] = True
# ---------- the town's own ground stays: everything above the foot of its cliff
T = np.array(Image.open(os.path.join(HERE, 'town-base.png')).convert('RGBA')).astype(int); r_, g_, b_ = T[..., 0], T[..., 1], T[..., 2]
opn = ((r_ > 165) & (g_ < 160) & (b_ < 95) & (r_ > g_ * 1.45)) | ((r_ > 170) & (abs(r_ - g_) < 26) & (b_ > 125) & (b_ < 190)) | ((b_ > 130) & (r_ < 90))
FT = np.interp(X, [684,697,770,785,925,930,985,1000,1190,1230,1330,1400,1440,1520,1690,1792], [150,205,200,165,165,180,180,140,135,105,100,96,140,170,178,205])
# its foot, traced from the live map: [up to x, y]
STEP = [(717,228),(740,222),(762,203),(786,190),(835,181),(855,178),(904,175),(925,183),(942,197),(954,200),(985,197),(994,187),(1005,169),(1021,165),(1036,152),(1063,151),(1083,160),(1105,157),(1134,160),(1156,156),(1167,148),(1180,145),(1191,132),(1201,122),(1223,115),(1233,110),(1254,116),(1272,124),(1322,128),(1343,125),(1359,113),(1394,111),(1409,127),(1424,137),(1441,153),(1456,167),(1478,174),(1492,183),(1506,187),(1543,189),(1557,191),(1570,194),(1585,199),(1600,198),(1621,204),(1642,196),(1655,202)]
foot = np.zeros(W, int); k = 0
for x in range(690, W):
    while k < len(STEP) - 1 and x >= STEP[k][0]: k += 1
    foot[x] = STEP[k][1] if x < 1655 else 202
for a, b in ((994,1063),): foot[a:b] -= 3
sm = np.convolve(np.pad(foot[697:].astype(float), 9, 'edge'), np.ones(19) / 19, 'valid') + (np.convolve(np.random.default_rng(4).random(W-697), np.ones(5)/5, 'same') - .5) * 5; f3 = foot.copy(); f3[697:] = np.minimum(foot[697:], np.round(sm)); f3[762:787] = 190; foot = f3
keep = (Y < foot) & (X >= 697); A[keep] = 0; walk[keep] = False
for x in range(697, W):                                                      # where the two rocks meet the ground: dark, then grass
    b = foot[x]; A[b:b+2, x] = O('rock', 0) if not wat[b+2, x] else O('water', 0); 
    if not wat[b+2, x]: A[b+2:b+4, x] = O('grass', 0)
    else:                                                                     # the wall carries on down under the water, losing light
        n = n9[min(b, H-1), x]; A[b+1, x] = O('water', 0); w_ = 2 + int(n * 5)
        for k in range(w_ + 9):                                               # its shadow on the water, broken up by the ripples
            if k < w_ or (n4[b+2+k, x] + n9[b+2+k, x] * .6 > .55 + (k - w_) * .07): A[b+2+k, x] = O('water', 0)
        if n24[b, x] + n4[b, x] * .5 > .72: A[b+1, x] = O('water', 4)          # a thin line where it laps
walk[:, 1372:1404] |= ((Y > 108) & (Y < 200))[:, :1]; walk[:, 1452:] = False
for j in range(104, 132):                                                     # two broad treads to the foot of the town's steps, lit from the gate
    q = (j - 104) % 9; ex = (j - 104) // 9 * 3
    for x in range(1364 - ex, 1412 + ex):
        edge = x < 1366 - ex or x > 1409 + ex; A[j, x] = O('slate', 1 if edge or q == 8 else 2 if q > 5 else 5 if q == 0 else 4 if (x * 7 + j // 9 * 5) % 17 else 3)
# ---------- the shelf's cliff turns the corner instead of stopping dead
eg = 716 + (noise(1, H, 26, 31)[:, 0] * 20 + noise(1, H, 7, 32)[:, 0] * 8 - 10) if noise(1, H, 26, 31).shape == (H, 1) else 720 + np.zeros(H)
for y in range(56, 204):
    e = int(eg[y] - max(0, 66 - y) * 1.6)
    for x in range(697, e):
        v = int(A[y, 2 * 696 - x])
        if v >= 15: A[y, x] = v if x < e - 3 or (x + y) % 2 else O('grass', 0); continue
        if not v or not (1 <= v <= 7): v = O('rock', 1)
        A[y, x] = O('rock', 0) if x >= e - 2 else max(1, v - (2 if x > e - 9 else 1 if x > e - 17 else 0))
    for x in range(e, e + 9):
        if A[y, x] == 0 and (x + y) % 2 == 0 and x < e + 6: A[y, x] = O('grass', 0)
for x in range(690, 716):
    for j in range(int(5 + 3 * n9[56, x])): A[53 + max(0, x - 706) // 2 + j, x] = O('grass', 1 + (j < 3) + (j < 1))
leaves(714, 190, 14, 7, 26, .15); leaves(708, 70, 10, 5, 14, .1)
leaves(703, 288, 8, 15, 46, .12); leaves(716, 300, 18, 6, 36, .12); leaves(708, 252, 6, 8, 14, .1); leaves(736, 304, 9, 5, 14, .1); leaves(730, 336, 9, 24, 40, .1)
leaves(1340, 268, 8, 13, 34, .12); leaves(1334, 282, 14, 5, 26, .12); leaves(1338, 238, 6, 7, 12, .1)
for cx, cy, n in [(716, 306, 9), (1344, 288, 8)]:
    for _ in range(n):
        x, y, s_ = int(cx + gr.normal(0, 13)), int(cy + gr.normal(0, 4)), int(gr.integers(3, 8)); A[y:y+s_, x:x+s_+2] = O('slate', 3); A[y, x:x+s_+2] = O('slate', 5); A[y+s_-1, x:x+s_+2] = O('slate', 1)
# ivy on the bank either side of the gate steps
leaves(1346, 104, 13, 8, 60, .1); leaves(1352, 92, 9, 5, 24, .1); leaves(1430, 98, 12, 6, 30, .1)
walk[96:136, 1370:1408] = True; walk[224:239, 692:836] = True; walk[222:286, 1420:] = False; walk[222:239, 398:706] = False; walk[300:316, 424:450] = False; walk[300:316, 478:504] = False; walk[300:316, 532:582] = False; walk[300:316, 652:678] = False
walk[(X > 1300) & (Y < 128) & ~((X > 1370) & (X < 1408))] = False
for _ in range(520):
    a = rng.random() * 6.283; q = rng.random() ** .7; x, y = int(775 + np.cos(a) * q * 25), int(197 + np.sin(a) * q * 13)
    if 190 <= y and x > 748: L = int(rng.integers(2, 6)); A[y, x:x+L] = O('water', 5 if q < .55 else 4 if q < .85 else 3)
# east: the wood closes in
DECO = json.load(open(os.path.join(HERE, 'deco.json')))
for n, x, y in DECO:
    if n.startswith(('pine', 'oak', 'rock2', 'rock1', 'red2', 'cart', 'crate', 'log', 'lpost')) and 0 < x < W: walk[max(0,y-7):y+2, max(0, x-(18 if n == 'cart' else 9)):x+(19 if n == 'cart' else 10)] = False
if __name__ == '__main__':
    g4 = walk[2::4, 2::4]
    from collections import deque
    seen = np.zeros_like(g4); q = deque([((MY + 30) // 4, 330 // 4)]); seen[q[0]] = True
    while q:
        j, i = q.popleft()
        for a, b in ((1,0),(-1,0),(0,1),(0,-1)):
            a, b = j+a, i+b
            if 0 <= a < g4.shape[0] and 0 <= b < g4.shape[1] and g4[a, b] and not seen[a, b]: seen[a, b] = True; q.append((a, b))
    tall = []; tr = np.random.default_rng(9); used = np.zeros((H, W), bool)
    for _ in range(120000):
        if len(tall)   >= 1150: break
        x, y = int(tr.integers(6, W - 6)), int(tr.integers(60, 512))
        if face[y, x] >= 0 or wat[y, x] or A[y, x] == 0 or p[y, x] < 21 or p[y, x] > 95 or sd[y, x] > -5 or fl[y, x] < .44 or used[y, x] or x < 180 or (1418 < x < 1490 and 200 < y < 292) or (1484 < x < 1590 and 120 < y < 242) or (1490 < x < 1592 and 286 < y < 318) or dp[y, x] < 12 or (396 < x < 704 and 120 < y < 240) or (700 < x < 1340 and 214 < y < 292): continue
        used[max(0, y-3):y+4, max(0, x-5):x+6] = True; k = kind[y, x]; tall.append([x, y, 0 if tr.random() < .5 else 1 if k < .45 else 2 if k < .6 else 3])
    for x, y, k in [(1500, 238, 1), (1508, 240, 2), (1516, 239, 3), (1523, 241, 1), (1552, 241, 2), (1560, 239, 1), (1568, 240, 3), (1576, 238, 2), (1424, 226, 3), (1482, 228, 2), (1488, 244, 1), (1486, 262, 3), (1424, 284, 2), (1440, 288, 1), (1462, 287, 3), (1478, 284, 1)]: tall.append([x, y, k])
    for _ in range(900):
        x, y = int(tr.integers(1486, 1625)), int(tr.integers(250, 350))
        if used[y, x] or dp[y, x] < 12 or 1492 < x < 1590 and 278 < y < 316 or n24[y, x] < .4: continue
        used[max(0, y-4):y+5, max(0, x-6):x+7] = True; tall.append([x, y, int(tr.integers(0, 4))])
    tall.sort(key=lambda q: q[1]); print('tall', len(tall))
    Image.fromarray(A, 'L').save('lake.png', optimize=True)
    json.dump({'mouth': [MX + 3072, MY + 1536], 'st': ST, 'grid': base64.b64encode(np.packbits(seen.reshape(-1)).tobytes()).decode(), 'tall': tall, 'gw': g4.shape[1], 'gh': g4.shape[0]}, open('lake.json', 'w'))
    S = show(A, 'dusk'); T8 = (T[..., :3] * (.62, .52, .72)).astype(np.uint8); S[A == 0] = T8[A == 0]
    Image.fromarray(S).save('/tmp/kw/lk_dusk.png'); s2 = show(A, 'day'); s2[A == 0] = T[..., :3][A == 0]; w8 = np.kron(seen, np.ones((4, 4), bool)); s2[~w8] = (s2[~w8] * .6).astype(np.uint8); Image.fromarray(s2).save('/tmp/kw/lk_walk.png'); print(MX, MY, ST, seen.sum(), 'gate reached', seen[124//4, 1388//4])
