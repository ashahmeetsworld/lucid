"""deco39.py: dresses the cliff country and writes the final ground, walk grid and placement list."""
import numpy as np, json, base64
from PIL import Image
from collections import deque
import land39 as L, kit39 as KT
from pal39 import show, PAL, js
rng = np.random.default_rng(12); W, H = L.W, L.H; g = L.g4.copy(); D = []
KEEP = [(880,1730,60),(400,1366,60),(1040,1000,64),(620,630,190),(344,600,50),(1172,1690,40),(306,1290,40),(306,1080,34),(1200,1000,40),(1200,800,34),(700,262,70),(860,262,60),(520,300,46),(1076,262,60),(440,215,30),(566,215,30),(704,215,30),(842,225,30),(972,225,30),(490,1770,44),(770,1640,60)]
SEE = [(1112,1022),(1176,1056),(1212,782),(1020,716),(948,730),(866,690),(782,706),(905,1236),(640,1312),(800,945),(1150,1048),(1090,738),(810,676),(850,706),(780,300),(830,300),(400,1366),(880,1730),(1040,1000)]
FOOT = {'pine0': 5, 'pine1': 6, 'pine2': 7, 'pine3': 7, 'oak0': 12, 'oak1': 13, 'rock0': 6, 'rock1': 11, 'rock2': 17, 'red0': 9, 'red1': 11, 'red2': 13}
placed = []
def ok(x, y, r): return all(np.hypot(x-a, (y-b)*1.4) > r + s for a, b, s in placed)
def put(n, x, y, block=True, r=None):
    if n[:4] in ('pine', 'oak0', 'oak1') and any(abs(x-a) < 34 and b - 6 < y < b + 70 for a, b in SEE): return
    r = r if r is not None else FOOT.get(n, 0); D.append([n, int(x), int(y)]); placed.append((x, y, r))
    if block and r: 
        for j in range(int(y - r*.55)//4, int(y + 2)//4 + 1):
            for i in range(int(x - r)//4, int(x + r)//4 + 1):
                if 0 <= j < g.shape[0] and 0 <= i < g.shape[1]: g[j, i] = False
def free(x, y, k): 
    if not (4 < x < W-90 and 20 < y < H-60) or L.p[int(y), int(x)] < 20 + k: return False
    if any(np.hypot(x-a, y-b) < c + k for a, b, c in KEEP): return False
    f = L.face[max(0,int(y)-3):int(y)+8, max(0,int(x)-k):int(x)+k+1]; return bool((f < 0).all()) and not (L.pool_d[int(y), int(x)] < 1.3 and 1440 < y < 1640)
# where the story never goes the pines close in
BOX = [(1, 330, 1312, 0, 1968), (2, 262, 1290, 0, 1530), (3, 256, 1330, 0, 1230), (4, 286, 1310, 0, 860), (5, 268, 1190, 0, 470)]
gy, gx = np.mgrid[0:g.shape[0], 0:g.shape[1]] * 4 + 2; T = L.terr[np.minimum(gy, H-1), np.minimum(gx, W-1)]
for t, x0, x1, y0, y1 in BOX: g &= ~((T == t) & ((gx < x0) | (gx > x1) | (gy > y1)) & (L.face[np.minimum(gy, H-1), np.minimum(gx, W-1)] < 0))
g[1787//4:1968//4, 468//4:512//4] = L.g4[1787//4:1968//4, 468//4:512//4]
def inbox(x, y):
    t = L.terr[int(y), int(x)]; b = [q for q in BOX if q[0] == t]
    return bool(b) and b[0][1] < x < b[0][2] and y < b[0][4]
for _ in range(9000):                                                        # outside: woods
    x, y = rng.integers(10, W-90), rng.integers(24, H-70)
    if inbox(x, y): continue
    n = ['pine0','pine1','pine2','pine3','pine1','oak1','oak0','red1'][rng.integers(8)]; r = {'o': 26, 'r': 12}.get(n[0], 15)
    if free(x, y, 8) and ok(x, y, r - FOOT[n] + 4): put(n, x, y)
for _ in range(9000):                                                        # inside: along the walls and lips, never on the way
    x, y = rng.integers(10, W-90), rng.integers(24, H-70)
    if not inbox(x, y) or not free(x, y, 16): continue
    edge = (L.face[max(0,y-34):y+1, x] >= 0).any() or (L.face[y:min(H,y+30), x] >= 0).any()
    n = (['pine0','pine1','red0','red1','rock1','rock2','rock0','pine3','red2','pine1'] if edge else ['rock0','red0','rock1','pine0'])[rng.integers(10 if edge else 4)]
    lipnear = (L.face[y:min(H,y+30), x] >= 0).any()
    if n[:4] == 'pine' and any(abs(x-a) < 30 and b - 6 < y < b + 66 for a, b in SEE): continue          # nothing tall in front of what he has to see
    if ok(x, y, FOOT[n] + (16 if edge else 60)) and not (lipnear and n in ('pine3',)): put(n, x, y)
for x, y, n in [(566,1560,'oak1'),(1000,1580,'oak0'),(520,1650,'red2'),(1030,1620,'red1'),(640,1628,'rock2')]:
    if (L.face[y-2:y+3, x-10:x+11] < 0).all(): put(n, x, y)
for _ in range(1700):                                                        # soft growth, no footprint
    x, y = rng.integers(60, 1430), rng.integers(180, H-70)
    if free(x, y, 6) and ok(x, y, 14): put('tuft%d' % rng.integers(3), x, y, False, 5)
# the village
hb = lambda x: int(L.base[5][x])
V = [('wash0', 1010, hb(1010)+44), ('wash1', 640, hb(640)+22), ('cart', 780, hb(780)+16), ('crate', 488, hb(488)+14), ('crate', 506, hb(506)+20), ('crane', 396, 262), ('lant', 418, hb(418)+16), ('lant', 742, hb(742)+12), ('lant', 940, hb(940)+16), ('pot', 640, 262), ('log', 700, 292), ('seat', 744, 268), ('cart', 1128, 330),
     ('mush1', 1062, 236), ('mush0', 1088, 240), ('mush2', 1118, 258), ('mush2', 1040, 252)]
for n, x, y in V: put(n, x, y, True, {'wash0': 0, 'wash1': 0, 'cart': 14, 'crate': 10, 'crane': 5, 'lant': 3, 'pot': 9, 'log': 17, 'seat': 8}.get(n, 0))
for n, x, y, r in [('log', 836, 1740, 17), ('log', 446, 1376, 17), ("seat", 1002, 1010, 8), ("seat", 1080, 1010, 8)]: put(n, x, y, True, r)
for x, y in ((880,1730),(400,1366),(1040,1000),(700,262),(904,268)): placed.append((x, y, 14)); g[(y-10)//4:(y+6)//4+1, (x-16)//4:(x+16)//4+1] = False
for k in ('s0', 's1', 's2', 's3'): X, t0, t1 = L.ST[k]; g[(t0-14)//4:(t1+14)//4, (X-18)//4:(X+18)//4+1] = True          # the whole width of every stair, head to foot
seen = np.zeros_like(g); q = deque([(1950//4, 490//4)]); seen[q[0]] = True
while q:
    j, i = q.popleft()
    for a, b in ((j+1,i),(j-1,i),(j,i+1),(j,i-1)):
        if 0 <= a < g.shape[0] and 0 <= b < g.shape[1] and g[a, b] and not seen[a, b]: seen[a, b] = True; q.append((a, b))
g = seen; D = [d for d in D]
for n, (x, y) in {'fire1': (880,1746), 'fire2': (400,1380), "fire3": (1040,1020), 'climb': (344,590), 'top': (520,290), 'vill': (860,290), 'mush': (1076,280), 'arena': (620,640), 'east4': (1200,790)}.items(): print(n, bool(g[max(0,y//4-1):y//4+2, x//4-1:x//4+2].any()), end='  ')
rows = [''.join('1' if v else '0' for v in r) for r in g]; bits = np.packbits(g.astype(np.uint8), axis=1)
m = json.load(open('land39.json')); m['walk'] = [int(g.shape[1]), int(g.shape[0]), base64.b64encode(bits.tobytes()).decode()]; m['deco'] = D
try: import os; os.remove('land39.json')
except OSError: pass
json.dump(m, open('deco39.json', 'w'), separators=(',', ':')); print(len(D), int(g.sum()))
def comp(m_):
    a = show(L.A, m_); s = show(KT.S_, m_)
    for n, x, y in sorted(D, key=lambda d: d[2]):
        q = KT.J[n]; px, py, w, h = q['r']; ox, oy = x - q['a'][0], y - q['a'][1]; x0, y0, x1, y1 = max(0, ox), max(0, oy), min(W, ox+w), min(H, oy+h)
        k = KT.S_[py+y0-oy:py+y1-oy, px+x0-ox:px+x1-ox]; a[y0:y1, x0:x1][k > 0] = s[py+y0-oy:py+y1-oy, px+x0-ox:px+x1-ox][k > 0]
    return a
if __name__ == '__main__':
    a = comp('day'); w = np.kron(g, np.ones((4,4), bool))[:H, :W]; b = a.copy(); b[~w] = (b[~w] * .6).astype(np.uint8); Image.fromarray(b).resize((W*5//8, H*5//8)).save('/tmp/w/deco.png')
    Image.fromarray(a[160:430, 420:1160]).resize((1480, 540), 0).save('/tmp/w/v.png')
