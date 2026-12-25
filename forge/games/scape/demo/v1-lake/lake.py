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
RL = [(330, MY - 14), (331, MY + 14), (342, MY + 34), (372, MY + 50), (420, MY + 60), (480, MY + 64), (540, MY + 62)]
from scipy.interpolate import splprep, splev
tck, _u = splprep(np.array(RL, float).T, s=0); uu = np.linspace(0, 1, 900); rx, ry = splev(uu, tck); dx, dy = splev(uu, tck, der=1); L = np.hypot(dx, dy); nx, ny = -np.array(dy) / L, np.array(dx) / L
arc = np.concatenate([[0], np.cumsum(np.hypot(np.diff(rx), np.diff(ry)))]); arc_end = arc[-1]; k = 0
while k * 7.5 < arc_end:
    i = int(np.searchsorted(arc, k * 7.5)); miss = (k * 37 % 11) == 3; k += 1
    if i >= 900 or miss: continue
    for t in np.linspace(-11, 11, 40):
        x, y = int(round(rx[i] + nx[i] * t)), int(round(ry[i] + ny[i] * t * .8))
        A[y, x] = O('wood', 3); A[y + 1, x] = O('wood', 2); A[y + 2, x] = O('wood', 0)
for sg in (-6.5, 6.5):
    for i in range(900):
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
walk[96:136, 1370:1408] = True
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
    Image.fromarray(A, 'L').save('lake.png', optimize=True)
    json.dump({'mouth': [MX + 3072, MY + 1536], 'st': ST, 'grid': base64.b64encode(np.packbits(seen.reshape(-1)).tobytes()).decode(), 'gw': g4.shape[1], 'gh': g4.shape[0]}, open('lake.json', 'w'))
    S = show(A, 'dusk'); T8 = (T[..., :3] * (.62, .52, .72)).astype(np.uint8); S[A == 0] = T8[A == 0]
    Image.fromarray(S).save('/tmp/kw/lk_dusk.png'); s2 = show(A, 'day'); s2[A == 0] = T[..., :3][A == 0]; w8 = np.kron(seen, np.ones((4, 4), bool)); s2[~w8] = (s2[~w8] * .6).astype(np.uint8); Image.fromarray(s2).save('/tmp/kw/lk_walk.png'); print(MX, MY, ST, seen.sum(), 'gate reached', seen[124//4, 1388//4])
