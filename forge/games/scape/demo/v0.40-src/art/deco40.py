"""deco40.py: dresses the old war road, then joins it to land39's sheet: one ground picture, one walk grid, one list of things."""
import numpy as np, json, base64, os
from PIL import Image
from collections import deque
import land40 as L, kit40 as KT
from pal39 import show, IDX
OX, OY = L.OX, L.OY; rng = np.random.default_rng(21); W, H = L.W, L.H; g = L.g4.copy(); D = []; placed = []
hb = lambda i, x: int(L.base[i][x])
GRAVE = (346, 318); POST = (560, 566); STAIR = L.ST['s0'][0]
KEEP = [(330, 520, 56), (1286, 566, 60), (640, 480, 50), (640, 300, 46), (1180, 250, 66), (GRAVE[0], GRAVE[1], 66), (POST[0], POST[1], 40), (450, 300, 40), (900, 560, 40), (1020, 560, 40)]
FOOT = {'pine0': 5, 'pine1': 6, 'pine2': 7, 'pine3': 7, 'rock0': 6, 'rock1': 11, 'rock2': 17, 'red0': 9, 'red1': 11, 'red2': 13, 'lpost': 7, 'barr0': 35, 'barr1': 40, 'barr2': 24, 'helm0': 3, 'helm1': 3, 'helmk': 3}
def ok(x, y, r): return all(np.hypot(x-a, (y-b)*1.4) > r + s for a, b, s in placed)
def put(n, x, y, r=None, block=True):
    r = r if r is not None else FOOT.get(n, 0); D.append([n, int(x) + OX, int(y) + OY]); placed.append((x, y, r))
    if block and r:
        up = 7 if n[:4] == 'barr' else r * .55
        for j in range(int(y - up)//4, int(y + 2)//4 + 1):
            for i in range(int(x - r)//4, int(x + r)//4 + 1):
                if 0 <= j < g.shape[0] and 0 <= i < g.shape[1]: g[j, i] = False
# ---- what the story needs, by hand
put('lpost', *POST)
for n, x, y in [('barr0', 760, 552), ('barr1', 772, 690), ('barr2', 700, 700), ('barr2', 952, 540), ('barr0', 958, 706), ('barr1', 1040, 708), ('barr2', 760, 228), ('barr0', 930, 300)]: put(n, x, y)
for n, x, y in [('helm0', 700, 548), ('helm1', 716, 556), ('helm0', 1010, 530), ('helm1', 1120, 562), ('helm0', 1134, 570), ('helm1', 1150, 560), ('helm0', 860, 236)]: put(n, x, y)
for x, y in [(1130, 238), (1121, 246), (1238, 240)]: put('rock1' if x != 1121 else 'rock0', x, y)                  # what came down when they cut the pass
put('grave', GRAVE[0], GRAVE[1], 0, False); put('helmk', GRAVE[0], GRAVE[1] - 22)
for x, y in [(860, 580), (1070, 690), (540, 690), (1020, 296)]: put('props', x, y, 0, False)
def free(x, y, k):
    if not (30 < x < W - 40 and 20 < y < H - 30) or L.p[int(y), int(x)] < 20 + k: return False
    if any(np.hypot(x-a, y-b) < c + k for a, b, c in KEEP): return False
    if any(np.hypot(x - (a - OX), y - b) < 26 + k for a, b in L.RAIL): return False
    return bool((L.face[max(0, y-3):y+8, max(0, x-k):x+k+1] < 0).all())
def inbox(x, y): return any(L.terr[y, x] == t and x0 < x < x1 and y < y1 for t, x0, x1, y0, y1 in L.BOX)
for _ in range(9000):                                                        # outside: woods
    x, y = int(rng.integers(20, W-40)), int(rng.integers(24, H-20))
    if inbox(x, y): continue
    n = ['pine0','pine1','pine2','pine3','pine1','pine2'][rng.integers(6)]
    if free(x, y, 7) and ok(x, y, 14 - FOOT[n] + 4): put(n, x, y)
for _ in range(7000):                                                        # inside: thin, along the walls and the lip
    x, y = int(rng.integers(20, W-40)), int(rng.integers(24, H-20))
    if not inbox(x, y) or not free(x, y, 15): continue
    wall = (L.face[max(0, y-30):y+1, x] >= 0).any(); lip = (L.face[y:min(H, y+34), x] >= 0).any()
    if not wall and not lip and rng.random() < .985: continue
    n = ['rock0','rock1','rock2','rock1','pine0','rock0'][rng.integers(6)] if wall else ['rock0','rock1','red0','rock0'][rng.integers(4)]
    if L.terr[y, x] == 2 and n[:4] == 'pine': n = 'rock0'
    if ok(x, y, FOOT[n] + 20): put(n, x, y)
for _ in range(1300):
    x, y = int(rng.integers(60, W-60)), int(rng.integers(100, H-70))
    if free(x, y, 6) and ok(x, y, 15) and np.hypot(x - GRAVE[0], y - GRAVE[1]) > 80: put('tuft%d' % rng.integers(3), x, y, 5, False)
g[(L.ST['s0'][1]-14)//4:(L.ST['s0'][2]+14)//4, (STAIR-18)//4:(STAIR+18)//4+1] = True
seen = np.zeros_like(g); q = deque([((L.GATE_W[1] + 14)//4, L.GATE_W[0]//4)]); assert g[q[0]]; seen[q[0]] = True
while q:
    j, i = q.popleft()
    for a, b in ((j+1,i),(j-1,i),(j,i+1),(j,i-1)):
        if 0 <= a < g.shape[0] and 0 <= b < g.shape[1] and g[a, b] and not seen[a, b]: seen[a, b] = True; q.append((a, b))
g = seen
for n, (x, y) in {'grave': (GRAVE[0]+30, GRAVE[1]+8), 'post': (POST[0], POST[1]+14), 'pass': (1180, 200), 'pass top': (1180, 90), 'mine road': (1286, 556)}.items(): assert g[y//4, x//4], n
# ---- the mine yard: its own picture, with the same walking rule its own page uses
E = os.path.join(L.HERE, '../../../dungeon/d2-hearing/room1'); ent = json.load(open(E + '/art/ent.json')); b1 = ent['b1']; EO = [[358,380,25,8],[372,384,14,8],[344,430,36,4],[486,428,34,4],[482,292,30,12],[262,338,52,22]]
def yard(x, y):
    if y < 278 and 390 < x < 414: return y > 244
    if y > 500 or x < 150 or x > 650 or y < b1[round(x)] + 13: return False
    return all(((x-c)/r)**2 + ((y-d)/s)**2 >= 1 for c, d, r, s in EO)
YX, YY = L.YARD
# ---- one sheet
A39 = np.array(Image.open(os.path.join(L.P39, 'land39.png'))); M = json.load(open(os.path.join(L.P39, 'deco39.json'))); H9, W9 = A39.shape; WW = 3376
Z = np.zeros((H9, WW), np.uint8); Z[:, :W9] = A39; Z[OY:OY+H, OX:OX+W] = L.A; Z[H:1700, OX:] = IDX['void']; Z[:1700, OX+W-2:] = IDX['void']                            # black round the yard: nothing out there
Z[1690:, :][:, OX:] = 0
w9, h9, bb = M['walk']; G9 = np.unpackbits(np.frombuffer(base64.b64decode(bb), np.uint8).reshape(h9, -1), axis=1)[:, :w9]; GG = np.zeros((h9, WW//4), np.uint8); GG[:, :w9] = G9
GG[OY//4:OY//4+g.shape[0], OX//4:OX//4+g.shape[1]] = g
for j in range(0, 560, 4):
    for i in range(0, 800, 4): GG[(YY+j)//4, (YX+i)//4] = yard(i+2, j+2)
M['walk'] = [WW//4, h9, base64.b64encode(np.packbits(GG, axis=1).tobytes()).decode()]; M['W'] = WW; M['deco'] += D
M['r40'] = {'gw': [L.GATE_W[0]+OX, L.GATE_W[1]], 'ge': [L.GATE_E[0]+OX, L.GATE_E[1]], 'pass': [L.PX+OX, L.pb], 'grave': [GRAVE[0]+OX, GRAVE[1]], 'post': [POST[0]+OX, POST[1]], 'stair': [STAIR+OX, L.ST['s0'][1], L.ST['s0'][2]], 'holes': L.HOLES, 'rail': L.RAIL, 'yard': L.YARD}
Image.fromarray(Z, 'L').save('sheet40.png', optimize=True); json.dump(M, open('deco40.json', 'w'), separators=(',', ':')); print(len(D), int(g.sum()), M['r40'])
def comp(m_):
    a = show(L.A, m_); s = show(KT.S_, m_)
    for n, x, y in sorted(D, key=lambda d: d[2]):
        x -= OX; q = KT.J[n]; px, py, w, h = q['r']; ox, oy = x - q['a'][0], y - q['a'][1]; x0, y0, x1, y1 = max(0, ox), max(0, oy), min(W, ox+w), min(H, oy+h); k = KT.S_[py+y0-oy:py+y1-oy, px+x0-ox:px+x1-ox]; a[y0:y1, x0:x1][k > 0] = s[py+y0-oy:py+y1-oy, px+x0-ox:px+x1-ox][k > 0]
    return a
if __name__ == '__main__': a = comp('day'); w = np.kron(g, np.ones((4,4), bool))[:H, :W]; a[~w] = (a[~w] * .7).astype(np.uint8); Image.fromarray(a).save('/tmp/w/deco40.png'); Image.fromarray(comp('dusk')).save('/tmp/w/deco40d.png')
