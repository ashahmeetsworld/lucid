"""land39.py: the cliff country (episodes 9-11). Paints one indexed ground picture + a walk grid.
Every terrace is a shelf between two rock faces: base(x) = foot of a face, lip = base - height. Climbing = going north."""
import numpy as np, json, sys
from PIL import Image
from pal39 import IDX, show, js, PAL
W, H = 1664, 1968
rng = np.random.default_rng(39)
def noise(w, h, s, seed):
    r = np.random.default_rng(seed); a = r.random((h // s + 3, w // s + 3)); y = np.arange(h) / s; x = np.arange(w) / s
    yi, xi = y.astype(int), x.astype(int); fy = (y - yi); fx = (x - xi); fy = fy*fy*(3-2*fy); fx = fx*fx*(3-2*fx)
    A = a[yi][:, xi]; B = a[yi][:, xi+1]; C = a[yi+1][:, xi]; E = a[yi+1][:, xi+1]
    return ((A*(1-fx)+B*fx)*(1-fy)[:, None] + (C*(1-fx)+E*fx)*fy[:, None]).astype(np.float32)
X = np.arange(W)
def curve(pts, seed, jag=5):
    """smooth line through pts, then broken into rock columns so no edge is a straight or perfectly curved line"""
    px, py = zip(*pts); t = np.interp(X, px, py)
    k = np.ones(41) / 41; t = np.convolve(np.pad(t, 20, 'edge'), k, 'valid'); q = np.random.default_rng(900 + seed % 100)   # face and lip share the same coves
    t = t + np.interp(X, np.arange(0, W + 90, 74), (q.random(24)[:len(np.arange(0, W + 90, 74))] - .5) * 44) + np.interp(X, np.arange(0, W + 40, 31), (q.random(60)[:len(np.arange(0, W + 40, 31))] - .5) * 20)
    r = np.random.default_rng(seed); out = np.zeros(W); x = 0
    while x < W:
        w = r.integers(8, 19); m = min(W, x + w); out[x:m] = t[(x + m) // 2 if (x+m)//2 < W else W-1] + r.integers(-jag, jag + 1); x = m
    for i in range(1, W):                                                     # soften one pixel of every corner
        if abs(out[i] - out[i-1]) > 2 and i + 1 < W: out[i] = (out[i] + out[i-1]) / 2 if r.random() < .8 else out[i]
    return np.round(out).astype(int)
FACES = [   # foot of each face, its height
 dict(b=[(0,1946),(300,1938),(430,1928),(560,1928),(760,1944),(1000,1934),(1300,1944),(1664,1940)], h=128),
 dict(b=[(0,1850),(260,1850),(330,1790),(400,1610),(520,1500),(660,1462),(860,1462),(980,1510),(1080,1600),(1180,1650),(1270,1690),(1330,1800),(1664,1850)], h=150),
 dict(b=[(0,1690),(180,1660),(220,1540),(250,1290),(330,1236),(560,1190),(840,1180),(1000,1240),(1130,1330),(1230,1420),(1310,1560),(1370,1660),(1664,1700)], h=140),
 dict(b=[(0,1420),(170,1380),(230,1190),(270,1010),(420,900),(640,884),(900,900),(1060,930),(1200,960),(1290,1040),(1350,1230),(1400,1400),(1664,1440)], h=140),
 dict(b=[(0,1150),(190,1110),(250,860),(290,600),(400,560),(560,520),(760,520),(880,600),(1020,640),(1160,630),(1280,680),(1340,840),(1400,1000),(1664,1120)], h=206),
 dict(b=[(0,760),(180,720),(230,420),(270,240),(420,196),(700,186),(960,200),(1120,250),(1190,420),(1260,620),(1340,700),(1664,780)], h=170),
]
base = [curve(f['b'], 100 + i) for i, f in enumerate(FACES)]
lip = [np.round(curve([(x, y - f['h']) for x, y in f['b']], 200 + i, 4)).astype(int) for i, f in enumerate(FACES)]
Y = np.arange(H)[:, None]
face = np.full((H, W), -1, np.int8); terr = np.full((H, W), len(FACES), np.int8)
for i in range(len(FACES) - 1, -1, -1):
    f = (Y >= lip[i]) & (Y < base[i]); face[f] = i; below = Y >= base[i]; terr[below] = i; face[below] = -1
O = lambda k, n=0: IDX[k] + n
A = np.zeros((H, W), np.uint8)
# ---------- ground: olive grass, worn where feet go
ROUTE = [[(500,1960),(496,1900),(490,1800),(540,1740),(640,1690),(800,1680),(960,1690),(1100,1700),(1168,1668),(1172,1500),(1120,1440),(1000,1330),(840,1270),(640,1270),(420,1310),(300,1330),(306,1250),(306,1100),(380,1030),(560,970),(800,980),(1000,1030),(1120,1070),(1196,1000),(1200,810),(1130,740),(960,710),(760,670),(560,660),(400,640),(344,590)],
         [(520,330),(560,300),(700,270),(880,280),(1040,330),(1110,390)], [(420,240),(520,300)]]
def dist(pts):
    d = np.full((H, W), 1e6, np.float32); yy = np.arange(H, dtype=np.float32)[:, None]; xx = np.arange(W, dtype=np.float32)
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        a, b, c, e = [int(v) for v in (max(0, min(x0,x1)-90), min(W, max(x0,x1)+90), max(0, min(y0,y1)-90), min(H, max(y0,y1)+90))]
        dx, dy = x1-x0, y1-y0; L = dx*dx+dy*dy; X_, Y_ = xx[a:b], yy[c:e]; t = np.clip(((X_-x0)*dx+(Y_-y0)*dy)/L, 0, 1)
        d[c:e, a:b] = np.minimum(d[c:e, a:b], np.hypot(X_-(x0+t*dx), Y_-(y0+t*dy)))
    return d
n64, n24, n9, n4 = noise(W,H,70,1), noise(W,H,26,2), noise(W,H,9,3), noise(W,H,4,4); fine = rng.random((H, W), dtype=np.float32)
v = n64 * .62 + n24 * .26 + n9 * .12
G = np.digitize(v, [.22, .33, .70]) + 1                                    # 1..5
A[:] = O('grass') + G
d = np.minimum.reduce([dist(r) for r in ROUTE]); p = d + (n24 - .5) * 16 + (n9 - .5) * 12 + (n4 - .5) * 5
A[p < 17] = O('dirt', 1); A[p < 15] = O('dirt', 2); m = p < 13; A[m] = O('dirt') + 2 + np.digitize(n24[m]*.5+n9[m]*.5, [.42, .62])
ground = face < 0
# tufts and pebbles
def stamp(x, y, rows, pal):
    for j, r in enumerate(rows):
        for i, ch in enumerate(r):
            if ch != '.' and 0 <= y+j < H and 0 <= x+i < W and face[y+j, x+i] < 0: A[y+j, x+i] = pal[ch]
TUFT = [['.a..a.', 'ab.aba', 'bbabbb', '.cbbc.'], ['..a...', 'a.ab.a', 'babbab', '.bccb.'], ['a.a', 'bab', 'cbc'], ['.a.a..a.', 'abab.ab.', 'bbbabbba', '.cbbbcc.']]
for _ in range(9000):
    x, y = int(rng.integers(4, W-10)), int(rng.integers(4, H-6))
    if not ground[y, x] or p[y, x] < 20 or n24[y, x] < .38: continue
    t = TUFT[rng.integers(4)]; s = int(G[y, x]); stamp(x, y, t, {'a': O('grass', min(6, s+2)), 'b': O('vine', 2) if (x+y) % 3 else O('grass', max(0, s-1)), 'c': O('grass', max(0, s-3))})
for _ in range(1500):
    x, y = int(rng.integers(4, W-10)), int(rng.integers(4, H-6))
    if not ground[y, x]: continue
    if p[y, x] < 22 or rng.random() < .3: stamp(x, y, [['.aa.', 'abbc', '.cc.'], ['aa.', 'bbc'], ['.aab.', 'abbbc', 'cbbcc', '.ccc.']][rng.integers(3)], {'a': O('slate', 5), 'b': O('slate', 3), 'c': O('rock', 2)})
    elif rng.random() < .22: q = O('pink', int(rng.integers(1, 3))) if rng.random() < .5 else O('salt', 1); stamp(x, y, ['.a.', 'aba', '.a.'], {'a': q, 'b': O('grass', 6)})
# ---------- rock faces: stacked rounded boulders in columns, big folds on top
def boulders(sx, sy, seed):
    r = np.random.default_rng(seed); gw, gh = W // sx + 3, H // sy + 3
    cx = (np.arange(gw)[None] + .5 + (r.random((gh, gw)) - .5) * .7) * sx; cy = (np.arange(gh)[:, None] + .5 + (r.random((gh, gw)) - .5) * .6 + (np.arange(gw)[None] % 2) * .5) * sy
    cr = r.random((gh, gw)); yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); yy += sy; xx += sx; d1 = np.full((H, W), 9e9, np.float32); d2 = d1.copy(); U = np.zeros((H, W), np.float32); V = U.copy(); R = U.copy()
    gi, gj = (xx // sx).astype(int), (yy // sy).astype(int)
    for oj in (-1, 0, 1):
        for oi in (-1, 0, 1):
            a, b = np.clip(gj + oj, 0, gh-1), np.clip(gi + oi, 0, gw-1); u = (xx - cx[a, b]) / sx; w = (yy - cy[a, b]) / sy; dd = np.maximum(np.abs(u)*1.1, np.abs(w))*.55 + np.hypot(u, w)*.5
            n = dd < d1; d2 = np.where(n, d1, np.minimum(d2, dd)); d1 = np.where(n, dd, d1); U = np.where(n, u, U); V = np.where(n, w, V); R = np.where(n, cr[a, b], R)
    return d1, d2 - d1, U, V, R
d1, gap, U, V, R = boulders(19, 36, 7)
fold = np.interp(X, np.arange(0, W + 60, 46), np.random.default_rng(5).random(W // 46 + 2)[:len(np.arange(0, W + 60, 46))]); fs = np.gradient(np.convolve(np.pad(fold, 6, 'edge'), np.ones(13)/13, 'valid')) * 30
for i in range(len(FACES)):
    m = face == i; t = (Y - lip[i]) / max(1, FACES[i]['h'])
    sh = .50 - V * .42 - U * .34 + (R - .5) * .30 + (n9 - .5) * .42 + (n4 - .5) * .16 + fs * .75 - (t - .3) * .44
    q = np.clip(np.digitize(sh, [.18, .36, .56, .78, .98]) + 1, 1, 6); q = np.where(gap < .075, np.where(gap < .035, 0, 1), q)
    q = np.where((gap > .075) & (gap < .13) & (V > .1), np.maximum(q - 1, 1), q)
    A[m] = (O('rock') + q)[m].astype(np.uint8)
    # foot: dark contact, fallen stones, grass creeping up
    for x in range(W):
        b = base[i][x]; 
        if 0 < b < H and face[b-1, x] == i:
            A[max(0,b-3):b, x] = O('rock', 0); A[b:min(H, b+3), x] = O('grass', 0); A[min(H-1,b+3):min(H, b+6), x] = O('grass', 1)
            if n9[b-1, x] > .56: k = int((n9[b-1, x] - .56) * 40 * fine[b-1, x]) ; A[max(0,b-k):b, x] = O('vine', 1); A[max(0,b-k), x] = O('vine', 3)
        l = lip[i][x]
        if 0 <= l < H and face[l, x] == i:
            k = 2 + int(n4[l, x] * 5 + (n9[l, x] > .6) * 5 * fine[l, x])                 # grass hangs over the lip
            A[l:l+k, x] = O('grass', 2); A[min(H-1, l+k-1), x] = O('grass', 0); A[l, x] = O('grass', 4); A[min(H-1, l+k), x] = O('rock', 0)
            for z, c in ((1, 6), (2, 5), (3, 5)):
                if l - z >= 0 and face[l-z, x] < 0 and (z < 3 or fine[l, x] > .5): A[l-z, x] = O('grass', c)
# hanging vines
for _ in range(330):
    i = int(rng.integers(0, 6)); x = int(rng.integers(20, W-20)); l = lip[i][x]
    if l < 0 or l >= H-40 or face[l, x] != i or n64[l, x] < .4: continue
    for s in range(int(rng.integers(3, 8))):
        xx = x + s * 3 + int(rng.integers(-1, 2)); L = int(rng.integers(14, 66))
        for k in range(L):
            y = l + k; xk = xx + (1 if (k // 5) % 2 else 0)
            if y >= H or xk >= W or face[y, xk] != i: break
            A[y, xk] = O('vine', 2 if k % 5 else 4); 
            if k % 5 in (1, 2) and xk > 0 and face[y, xk-1] == i: A[y, xk-1] = O('vine', 1 if k % 5 == 2 else 3)
            if k == L-1 and rng.random() < .25: A[y, xk] = O('pink', 1)
# ---------- cut steps, hand-holds
walk = np.zeros((H, W), bool); block = np.zeros((H, W), bool)
def stairs(i, xc, w=46):
    y0, y1 = int(lip[i][xc-w//2:xc+w//2].min()) - 2, int(base[i][xc-w//2:xc+w//2].max()) + 4; a = xc - w // 2
    for y in range(y0, y1):
        k = (y - y0) % 8; o = int(((y-y0)//8 * 7) % 5) - 2
        A[y, a-6:a+w+6] = O('rock', 1); A[y, a-6:a-2] = O('rock', 4 if (y // 9) % 2 else 3); A[y, a+w+2:a+w+6] = O('rock', 3 if (y // 11) % 2 else 2); A[y, a-6] = A[y, a+w+5] = O('rock', 0)
        c = O('slate', 5) if k == 0 else O('slate', 4) if k < 4 else O('slate', 3) if k == 4 else O('slate', 0) if k == 5 else O('slate', 1)
        A[y, a:a+w] = c
        for x in range(a, a+w):
            if fine[y, x] < .05: A[y, x] = O('slate', 3)
            if k in (1,2,3) and x == a + 9 + o*3: A[y, x] = O('slate', 2)
            if fine[(y//8)*8 % H, x] < .16 and (x < a+7 or x > a+w-8) and k < 5: A[y, x] = O('vine', 2 if k else 3)
        walk[y, a+1:a+w-1] = True
    return [xc, y0, y1]
def holds(xc, y0, y1, w=22):
    a = xc - w // 2
    for y in range(y0, y1):
        A[y, a-3:a+w+3] = O('rock', 2); A[y, a-3] = A[y, a+w+2] = O('rock', 0); A[y, a:a+w] = O('rock', 3 if (y//5) % 3 else 4); walk[y, a+2:a+w-2] = True
        k = (y - y0) % 12; s = ((y - y0) // 12) % 2; hx = a + (2 if s else w - 10)
        if k < 5: A[y, hx:hx+8] = O('rock', 6) if k == 4 else O('void', 1)
        if k == 5: A[y, hx-1:hx+9] = O('salt', 0)
def shelf(x0, x1, y, dp=22):
    for x in range(x0, x1):
        j = int((n9[y, x] - .5) * 6); top = y + j; A[top:top+dp, x] = O('grass') + np.clip(G[top:top+dp, x], 2, 4); A[top, x] = O('rock', 0); A[top+dp-2:top+dp, x] = O('grass', 6)
        k = 3 + int(n4[y, x] * 6); A[top+dp:top+dp+k, x] = O('grass', 2); A[top+dp+k, x] = O('rock', 0); face[top:top+dp, x] = -1; walk[top+3:top+dp-1, x] = x0+3 < x < x1-3
ST = {'s0': stairs(0, 490, 52), 's1': stairs(1, 1172), 's2': stairs(2, 306), 's3': stairs(3, 1200)}
# the Ranger's way: two climbs with a shelf between, side shelves only goats use
b4, l4 = int(base[4][344]), int(lip[4][520]); mid = (b4 + l4) // 2
shelf(326, 540, mid, 30); holds(344, mid + 24, b4 + 3); holds(520, l4 - 14, mid + 6)
GL = [(424, 470, l4 + 34), (586, 626, mid + 34), (656, 694, mid - 22), (252, 288, mid - 6), (720, 752, mid + 52)]
for a, b, y in GL: shelf(a, b, y, 11)
for a, b, y in GL: walk[y-6:y+20, a:b] = False
ST['climb'] = [344, b4, 520, l4, mid]; ST['goats'] = [[(a+b)//2, y+9] for a, b, y in GL]
# ---------- the fall and its pool
fx = 752; fb = int(base[1][fx]); fl = int(lip[1][fx])
pool_d = np.hypot((np.arange(W) - 770) / 168, (Y - (fb + 62)) / 70) + (n24 - .5) * .34 + (n9 - .5) * .1
wat = (pool_d < 1) & (Y > fb - 4) & (Y < fb + 130); shore = (pool_d < 1.16) & (Y > fb) & ~wat; sand = (pool_d < 1.42) & (Y > fb + 84) & ~wat & ~shore
A[sand] = (O('dirt') + 4 + (n9 > .5))[sand]; A[shore] = (O('rock') + 1 + np.digitize(n9 + (np.roll(wat, 3, 0) & ~wat) * .3, [.35, .6, .9]))[shore]
A[wat] = (O('water') + 1 + np.digitize(n24 * .7 + n9 * .3, [.42, .60]))[wat]; deep = (np.hypot((np.arange(W) - 720) / 60, (Y - (fb + 70)) / 26) + (n9-.5)*.3 < 1) | (np.hypot((np.arange(W) - 846) / 36, (Y - (fb + 48)) / 14) + (n9-.5)*.3 < 1); A[wat & deep] = O('water', 0)
up = wat & ~np.roll(wat, 1, 0); A[up] = O('water', 5); A[np.roll(up, 1, 0) & wat] = O('water', 4); dn = wat & ~np.roll(wat, -1, 0); A[dn] = O('water', 4)
for _ in range(60):
    x, y = int(rng.integers(600, 930)), int(rng.integers(fb, fb+126)); L = int(rng.integers(3, 9))
    if wat[y, x:x+L].all(): A[y, x:x+L] = O('water', 4)
for x, y in [(648, 60), (664, 82), (676, 58), (886, 78), (900, 60), (872, 44)]:                            # lilies
    for j in range(-4, 5):
        for i in range(-7, 8):
            if (i/7)**2 + (j/4)**2 < 1 and not (i > 0 and abs(j) < i * .5 and i < 7): A[fb+y+j, x+i] = O('vine', 3 if j < 1 else 2)
    if (x + y) % 3 == 0: A[fb+y-2:fb+y+1, x-2:x+2] = O('pink', 2); A[fb+y-1, x-1:x+1] = O('salt', 2)
for y in range(fl + 18, fl + 62):                                                                     # the arch it comes from
    for x in range(fx - 38, fx + 39):
        e = ((x - fx) / 34) ** 2 + ((y - (fl + 60)) / 38) ** 2
        if e < 1: A[y, x] = O('void', 0 if e < .6 else 1)
        elif e < 1.35: A[y, x] = O('rock', 5 if (x // 7 + y // 9) % 2 else 6) if e > 1.08 else O('rock', 0)
for x in range(fx - 23, fx + 24):
    c = noise(64, 4, 5, 9)[0, x - fx + 28]
    for y in range(fl + 52 + abs(x - fx) // 5, fb + 6): A[y, x] = O('water', [3, 4, 5][int(np.digitize(c + (fine[y // 7, x] - .5) * .3, [.4, .66]))]) if abs(x - fx) < 21 else O('water', 1)
for _ in range(240):
    x, y = fx + int(rng.normal(0, 17)), fb + 4 + int(rng.normal(0, 4)); A[y:y+2, x:x+3] = O('water', 6 if rng.random() < .5 else 5)
# ---------- homes cut into the top wall
HOMES = []
def arch(xc, yb, w, h, kind):
    for y in range(yb - h, yb):
        for x in range(xc - w//2 - 3, xc + w//2 + 4):
            u = (x - xc) / (w / 2); top = yb - h + w / 2; e = u*u + ((y - top) / (w/2)) ** 2 if y < top else abs(u)
            ins = e < 1; ring = not ins and (e < 1.5 if y < top else abs(x - xc) <= w//2 + 3)
            if ring: A[y, x] = O('slate', 5 if (y // 5 + (x > xc)) % 2 else 4)
            if ins and kind == 'door': A[y, x] = O('wood', 0) if x in (xc - w//2 + 1, xc + w//2 - 1) else O('wood', 2 + ((x - xc) // 4) % 2) if (y - yb) % 9 else O('wood', 1)
            if ins and kind == 'win': A[y, x] = O('wood', 1) if x == xc or y == yb - h//2 else O('win', 2 if y > yb - h//2 else 1)
            if ins and kind == 'dark': A[y, x] = O('void', 0 if e < .75 else 1)
    if kind == 'door': A[yb-h//2:yb-h//2+2, xc+w//4:xc+w//4+2] = O('fire', 2); A[yb:yb+3, xc-w//2-4:xc+w//2+5] = O('slate', 5); A[yb+3, xc-w//2-4:xc+w//2+5] = O('slate', 1)
    if kind == 'win': A[yb:yb+2, xc-w//2-3:xc+w//2+4] = O('slate', 6); A[yb+2, xc-w//2-3:xc+w//2+4] = O('rock', 0)
for x in (440, 566, 704, 842, 972): b = int(base[5][x]); arch(x, b, 24, 38, 'door'); HOMES.append([x, b])
for x, dy in ((410, 34), (476, 44), (534, 38), (604, 46), (668, 32), (742, 44), (806, 36), (884, 46), (936, 34), (1010, 44), (452, 92), (556, 96), (640, 104), (726, 94), (828, 100), (906, 92), (988, 98)):
    arch(x, int(base[5][x]) - dy, 14, 18, 'win'); HOMES.append([x, int(base[5][x]) - dy - 8, 1])
MUSH = [1076, int(base[5][1076])]; arch(MUSH[0], MUSH[1] + 2, 54, 56, 'dark')
def awning(xc, y, w, c):
    for j in range(9):
        for x in range(xc - w//2 - j//3, xc + w//2 + j//3 + 1): A[y+j, x] = O('cloth', c + (1 if ((x - xc) // 5) % 2 else 2)) if j < 7 else O('cloth', c) if (x // 3) % 2 or j == 7 else A[y+j, x]
awning(566, int(base[5][566]) - 48, 40, 0); awning(842, int(base[5][842]) - 48, 40, 3); awning(704, int(base[5][704]) - 48, 36, 6)
# ledge walks between the upper windows (planks on pegs) = people live ON the cliff
for a, b_, yy in ((440, 590, 78), (700, 850, 80), (890, 1010, 76)):
    y = int(base[5][(a+b_)//2]) - yy
    A[y:y+3, a:b_] = O('wood', 4); A[y+1, a:b_:7] = O('wood', 1); A[y+3:y+5, a:b_] = O('wood', 1); 
    for x in range(a + 6, b_, 24): A[y-9:y, x] = O('wood', 3); A[y+5:y+11, x:x+2] = O('wood', 1)
    A[y-9, a+6:b_-4] = O('wood', 4)
# ---------- where he can walk
ter = np.zeros((H, W), bool)
for i in range(1, 6 + 1):
    t = (terr == i) & (face < 0)
    if i <= 5: ter |= t
from numpy import roll
e = ter.copy()
for k in range(1, 7): e &= roll(ter, -k, 0)                      # keep off the lip
for k in range(1, 4): e &= roll(ter, k, 0)                       # and off the foot of the wall behind
for k in (3, 6): e &= roll(ter, k, 1) & roll(ter, -k, 1)
for i, hgt in enumerate(FACES): pass
walk |= e; walk[(pool_d < 1.1) & (Y > fb - 4) & (Y < fb + 140)] = False
walk[:max(0, 0)] = False; walk[:, :60] = False; walk[:, 1430:] = False; walk[terr == 6] = False
walk[1916:, 468:512] = True
g4 = walk[2::4, 2::4]
# only what the road reaches
from collections import deque
seen = np.zeros_like(g4); q = deque([(1950 // 4, 490 // 4)]); seen[q[0]] = True
while q:
    j, i = q.popleft()
    for a, b in ((1,0),(-1,0),(0,1),(0,-1)):
        a, b = j+a, i+b
        if 0 <= a < g4.shape[0] and 0 <= b < g4.shape[1] and g4[a, b] and not seen[a, b]: seen[a, b] = True; q.append((a, b))
g4 = seen
# ---------- east edge and south foot melt into the old land
fade = np.zeros((H, W), bool); ex = 1600 + (n64[:, 0:1] - .5) * 60 + (n9[:, 5:6] - .5) * 26; fade |= np.arange(W) > ex
south = Y > (base[0] + 14 + (n24 - .5) * 18 + (n4 - .5) * 8); fade |= south
A[fade] = 0
if __name__ == '__main__':
    im = Image.fromarray(A, 'P'); pal = PAL['day'].copy(); im.putpalette(pal.reshape(-1).tolist()); im.save('land39.png', optimize=True)
    Image.fromarray((g4 * 255).astype(np.uint8)).convert('1').save('walk39.png')
    json.dump({'W': W, 'H': H, 'pal': js(), 'st': ST, 'homes': HOMES, 'mush': MUSH, 'fall': [fx, fl, fb], 'lip': [[int(v) for v in l[::8]] for l in lip], 'base': [[int(v) for v in b[::8]] for b in base]}, open('land39.json', 'w'), separators=(',', ':'))
    a = show(A); a[~np.kron(g4, np.ones((4,4), bool))[:H, :W]] = (a[~np.kron(g4, np.ones((4,4), bool))[:H, :W]] * .55).astype(np.uint8)
    Image.fromarray(a).resize((W*5//8, H*5//8)).save('/tmp/w/land_walk.png')
    Image.fromarray(np.concatenate([show(A)[1380:1780, 480:1080], show(A, 'night')[1380:1780, 480:1080]], 1)).save('/tmp/w/land_a.png')
    Image.fromarray(np.concatenate([show(A)[20:420, 380:1140], show(A, 'dusk')[300:700, 240:900]], 1)).save('/tmp/w/land_b.png')
    print(ST, HOMES[:5], MUSH, fl, fb, g4.sum())
