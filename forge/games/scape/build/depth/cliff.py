#!/usr/bin/env python3
"""cliff.py <sheet40.png> <out.png>: gives the cliff country's ground some depth, on the finished indexed sheet.
Same size, same palette numbers, so the four lights keep working. Lips, feet, stairs, water, homes and the walk grid stay exactly where they are:
only grass, road and the crumbs lying on them are repainted. Sun from the upper left, like everywhere else.
Order: low rock steps, turf that hangs over itself, a sunk road, stones that fell off the cliffs, then the cliffs' own long shadows over the lot."""
import sys, pathlib, json
import numpy as np
from PIL import Image
from scipy import ndimage as nd
HERE = pathlib.Path(__file__).resolve().parent; sys.path.insert(0, str(HERE.parents[1] / 'demo/v0.39-src/art'))
from pal39 import IDX, RAMPS
O = lambda k, n=0: IDX[k] + n
RANGE = {k: (IDX[k], IDX[k] + len(r)) for k, r in RAMPS.items()}

def noise(h, w, s, seed):
    r = np.random.default_rng(seed); g = r.random((h // s + 3, w // s + 3)).astype(np.float32); f = lambda t: t * t * (3 - 2 * t)
    y, x = np.arange(h) / s, np.arange(w) / s; yi, xi = y.astype(int), x.astype(int); fy, fx = f(y - yi)[:, None].astype(np.float32), f(x - xi)[None].astype(np.float32)
    a, b, c, d = g[yi][:, xi], g[yi][:, xi + 1], g[yi + 1][:, xi], g[yi + 1][:, xi + 1]; return (a * (1 - fx) + b * fx) * (1 - fy) + (c * (1 - fx) + d * fx) * fy

def shift(m, dy, dx, fill=False):
    """what sits dy above and dx to the left of every pixel"""
    out = np.full_like(m, fill); H, W = m.shape; ys, xs = slice(max(0, dy), H + min(0, dy)), slice(max(0, dx), W + min(0, dx))
    out[ys, xs] = m[slice(max(0, -dy), H + min(0, -dy)), slice(max(0, -dx), W + min(0, -dx))]; return out

SCAPE = HERE.parents[1]
def standing(H, W):
    """ground already taken: trees, rocks, fires, everything that stands on the sheet as a sprite"""
    m = np.zeros((H, W), bool); D = json.loads((SCAPE / 'demo/v0.40-src/art/deco40.json').read_text())
    for s, x, y in D['deco']:
        if s.startswith('tuft'): continue
        a, up, dn = (13, 9, 8) if s[:3] in ('pin', 'oak', 'red') else (30, 24, 12); m[max(0, int(y) - up):int(y) + dn, max(0, int(x) - a):int(x) + a] = True
    for x, y in [(880, 1730), (400, 1366), (1040, 1000), (700, 262), (904, 268)]: m[y - 30:y + 26, x - 60:x + 60] = True                 # the fires and their seats
    return m

def deepen(A):
    A = A.copy(); H, W = A.shape; rng = np.random.default_rng(53); inr = lambda *ks: np.logical_or.reduce([(A >= RANGE[k][0]) & (A < RANGE[k][1]) for k in ks])
    # what is what: the big rock (cliffs and what is cut in them), built things, and the open ground
    rock = inr('rock', 'void') | inr('vine'); big = nd.uniform_filter(rock.astype(np.float32), 11) > .55; big = nd.binary_dilation(big, iterations=3) & (rock | (nd.uniform_filter(rock.astype(np.float32), 5) > .6))
    built = nd.binary_dilation(nd.uniform_filter(inr('slate', 'wood', 'cloth', 'iron', 'win', 'fire').astype(np.float32) if 'win' in RANGE else inr('slate', 'wood', 'cloth', 'iron').astype(np.float32), 5) > .3, iterations=3)
    wet = nd.binary_dilation(nd.uniform_filter(inr('water').astype(np.float32), 5) > .3, iterations=16); void = A == 0
    grass, dirt = inr('grass'), inr('dirt'); road = nd.uniform_filter(dirt.astype(np.float32), 5) > .5
    open_ = ~big & ~built & ~wet & ~void; dface = nd.distance_transform_edt(~(big | built | wet | void)); droad = nd.distance_transform_edt(~road)
    n60, n22, n8, n3 = (noise(H, W, s, i) for i, s in ((61, 60), (62, 22), (63, 8), (64, 3)))
    col = lambda s, seed: np.random.default_rng(seed).random(W // s + 2)[np.arange(W) // s][None]                       # one number per block of columns: rock breaks in blocks

    # 1 · low rock steps: the shelf is not one sheet of lawn. Long shallow ledges, 7 to 10 px of stone broken in blocks, sinking into the grass at both ends;
    # kept off the road and off the lips, never close together
    ok = open_ & (dface > 13) & (droad > 8) & ~standing(H, W); taken = np.zeros((H, W), bool); ys, xs = np.nonzero(ok[:, :W - 60]); made = 0
    for n in rng.permutation(len(ys))[:16000]:
        x0, y0, L = int(xs[n]), int(ys[n]), int(rng.integers(56, 190)); bow = rng.choice([-1, 1]) * rng.uniform(6, 18); lean = rng.uniform(-.16, .16); cols = []; x = 0
        while x < L:                                                                                                     # one block of stone after another
            w = int(rng.integers(6, 14)); u = (x + w / 2) / L; y = y0 + bow * np.sin(np.pi * u) + lean * (x + w / 2) + int(rng.integers(-1, 2)); t = round((7 + rng.random() * 3) * min(1, 4.2 * u, 4.2 * (1 - u))); cols += [(x0 + x + i, int(round(y)), max(1, t), i, w, int(rng.integers(0, 3))) for i in range(w) if x + i < L]; x += w
        if any(X >= W - 2 or not (12 < Y < H - 24) or not ok[Y - 6:Y + t + 7, X].all() or taken[Y - 6:Y + t + 8, X].any() for X, Y, t, *_ in cols): continue
        made += 1
        for X, Y, t, i, w, v in cols:
            taken[max(0, Y - 42):Y + 52, max(0, X - 40):X + 40] = True
            for k in range(1, 5):                                                                                        # the ground runs up to the drop in the light
                if O('grass', 1) <= A[Y - k, X] <= O('grass', 4) and n3[Y - k, X] > .16 * k: A[Y - k, X] += 1
            A[Y, X] = O('grass', 6)
            for k in range(1, t + 1):
                c = 5 - (v == 2) if k == 1 else 4 - (v == 1) if k <= (t + 1) // 2 else 3 - (v == 1) if k < t else 1
                A[Y + k, X] = O('rock', 0 if i == w - 1 and t > 2 else min(6, c + (i == 0)))
            if n3[Y, X] > .55 and t > 2: h_ = 1 + int(n3[Y, X] * 3); A[Y + 1:Y + 1 + h_, X] = O('grass', 4); A[Y + 1 + h_, X] = O('grass', 1)   # turf hanging over it
            if n3[Y + t, X] > .7: A[Y + t - 1:Y + t + 1, X] = O('vine', 2)
            A[Y + t + 1, X] = O('grass', 0)
            for k in range(2, 3 + t // 2 + int(n8[Y, X] * 3)):
                if O('grass') <= A[Y + t + k, X + k // 2] <= O('grass', 6): A[Y + t + k, X + k // 2] = O('grass', 1)
    print('steps', made)

    # 2 · turf: where a brighter patch meets a darker one below it, it overhangs in blades with a line of shade
    g = np.where((A >= O('grass')) & (A <= O('grass', 6)), A.astype(np.int16) - O('grass'), -1); lvl = nd.median_filter(np.where(g < 0, 3, g), 7); lay = ok & (dface > 8)
    e = lay & (lvl > shift(lvl, -1, 0, 3)) & (g >= 0)
    for y, x in zip(*np.nonzero(e)):
        k = [1, 3, 2, 4, 1, 2, 5, 2][(x + y // 5) % 8]
        if y + k + 2 < H and lay[y:y + k + 3, x].all(): A[y:y + k, x] = O('grass', min(6, lvl[y, x] + (1 if k > 3 else 0))); A[y + k, x] = O('grass', max(0, lvl[y + 1, x] - 2)); A[y + k + 1, x] = O('grass', max(0, lvl[y + 1, x] - 1))

    # 3 · the road sits in the ground: a bank along its upper and left edge with grass leaning over, a lit rim along the lower one
    rd = road & open_ & ~built & (nd.distance_transform_edt(~nd.binary_opening(inr('water'), iterations=3)) > 60); free = ~nd.binary_dilation(built | big, iterations=2)
    for k in range(1, 6):
        m = rd & free & ~shift(rd, k, k // 2, True) & (A >= O('dirt')) & (A <= O('dirt', 5))
        if k == 1: bank = m
        lim = 3 + (n8 * 4); A[m & (k <= lim) & ~bank] = O('dirt', 1) if k > 2 else O('dirt', 0)
    A[bank] = O('grass', 0); blade = bank & (n3 > .5); A[blade] = O('grass', 3); A[shift(blade, 1, 0) & rd] = O('grass', 1)
    rim = ~rd & shift(rd, 1, 0) & free & grass; A[rim] = O('grass', 5); A[shift(rim, 1, 0) & free & grass & ~rd] = O('grass', 4)
    # worn hollow down the middle, in long broken strokes along the way it runs
    inside = nd.distance_transform_edt(rd); worn = rd & (np.abs(inside - 9 - (n22 - .5) * 3) < 1) & (n8 > .6) & (n22 > .4) & (A >= O('dirt', 1)) & (A <= O('dirt', 5)); A[worn] = O('dirt', 1); A[shift(worn, 1, 0) & rd & ~worn & (A >= O('dirt', 2)) & (A <= O('dirt', 5))] = O('dirt', 4)

    # 4 · what fell off the cliffs: stones thick at the foot, thinner further out, half sunk, each with its own shade
    under = np.full((H, W), 99, np.int16)
    for k in range(34, 0, -1): under[shift(big, k, 0) & open_] = k
    def stone(x, y, a, b, seed):
        r = np.random.default_rng(seed); ph = r.random(3) * 6.3
        for j in range(-b - 1, b + 3):
            for i in range(-a - 1, a + 4):
                Y, X = y + j, x + i
                if not (0 <= Y < H and 0 <= X < W and open_[Y, X]): continue
                th = np.arctan2(j / b, i / a); q = np.hypot(i / a, j / b) * (1 + .13 * np.sin(3 * th + ph[0]) + .08 * np.sin(5 * th + ph[1]))
                if q <= 1:
                    l = -i / a * .55 - j / b * .8; A[Y, X] = O('rock', 5 if l > .55 else 4 if l > .1 else 3 if l > -.35 else 2)
                    if q > .8 and l < -.3: A[Y, X] = O('rock', 0)
                    if j >= b - 1 and r.random() < .5: A[Y, X] = O('grass', 1)
                elif j > -b // 2 and np.hypot((i - 2) / (a + 1), (j - 1) / b) < 1.1 and O('rock') > A[Y, X] or (j > 0 and i > -a and np.hypot((i - 2) / (a + 1), (j - 1) / b) < 1.1):
                    if O('grass') <= A[Y, X] <= O('grass', 6): A[Y, X] = O('grass', 0 if q < 1.3 else 1)
                    elif O('dirt') <= A[Y, X] <= O('dirt', 5): A[Y, X] = O('dirt', 0)
    spots = []; ys, xs = np.nonzero(open_ & (under < 32) & (dface > 1)); pick = rng.permutation(len(ys))[:60000]
    for y, x in zip(ys[pick], xs[pick]):
        u = under[y, x]; heap = n60[y, x] * .5 + n22[y, x] * .5
        if heap < .5 or rng.random() > (.075 if u < 12 else .02) * (heap - .42) * 5 or droad[y, x] < 5: continue
        a = int(rng.integers(3, 8)) if u < 9 else int(rng.integers(2, 5)); spots.append((int(y), int(x), a))
    for n, (y, x, a) in enumerate(sorted(spots)): stone(x, y, a, max(2, round(a * .72)), n)

    # 5 · the cliffs' long shadow, falling down and to the right, its edge broken in blocks. Last, so everything on the ground lies in it
    sh = np.zeros((H, W), bool); reach = 13 + (col(11, 8) * 9).astype(int) + (col(37, 9) * 8).astype(int); caster = nd.binary_opening(big, iterations=4)
    for k in range(1, 31): sh |= shift(caster, k, k // 2) & (k <= reach)
    sh &= open_; edge2 = sh & (~nd.binary_erosion(sh, iterations=1)) & (n3 > .62); sh &= ~edge2
    for name, by_, lo in (('grass', 2, 1), ('dirt', 2, 0), ('rock', 1, 0), ('vine', 2, 0), ('slate', 2, 0), ('pink', 1, 0), ('salt', 1, 0)):
        a, b = RANGE[name]; m = sh & (A >= a) & (A < b); A[m] = np.maximum(np.minimum(A[m], a + lo), A[m].astype(int) - by_).astype(np.uint8)
    return A

if __name__ == '__main__':
    src = np.array(Image.open(sys.argv[1])); out = deepen(src); print('changed', round(float((out != src).mean()) * 100, 1), '%'); assert out.max() <= src.max() and ((out == 0) == (src == 0)).all()
    Image.fromarray(out, 'L').save(sys.argv[2], optimize=True)
