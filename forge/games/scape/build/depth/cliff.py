#!/usr/bin/env python3
"""cliff.py <sheet40.png> <out.png>: gives the cliff country's ground some depth, on the finished indexed sheet.
Same size, same palette numbers, so the four lights keep working. Lips, feet, stairs, water, homes and the walk grid stay exactly where they are:
only grass, road and the crumbs lying on them are repainted. Sun from the upper left, like everywhere else.
Order: rock steps, a sunk road, stones that fell off the cliffs, then the cliffs' own long shadows over the lot."""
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

SCAPE = HERE.parents[1]; STEPS = []
def standing(H, W):
    """ground already taken: trees, rocks, fires, everything that stands on the sheet as a sprite"""
    m = np.zeros((H, W), bool); D = json.loads((SCAPE / 'demo/v0.40-src/art/deco40.json').read_text())
    for s, x, y in D['deco']:
        if s.startswith('tuft'): continue
        a, up, dn = (10, 14, 7) if s[:3] in ('pin', 'oak', 'red') else (30, 24, 12); m[max(0, int(y) - up):int(y) + dn, max(0, int(x) - a):int(x) + a] = True
    for x, y in [(880, 1730), (400, 1366), (1040, 1000), (700, 262), (904, 268)]: m[y - 30:y + 26, x - 60:x + 60] = True                 # the fires and their seats
    for x, y in json.loads((HERE / 'cliff-spots.json').read_text()): m[max(0, y - 22):y + 20, max(0, x - 24):x + 24] = True             # where the story stands people
    return m

def cobble(H, W, sx, sy, seed):
    """the cliffs' own stones (land39's boulders), smaller: how far to the joint, and where on its stone each pixel is"""
    r = np.random.default_rng(seed); gh, gw = H // sy + 4, W // sx + 4; cx = (np.arange(gw)[None] + .5 + (r.random((gh, gw)) - .5) * .7) * sx; cy = (np.arange(gh)[:, None] + .5 + (r.random((gh, gw)) - .5) * .6 + (np.arange(gw)[None] % 2) * .5) * sy
    cr = r.random((gh, gw)).astype(np.float32); yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); yy += sy; xx += sx; gi, gj = (xx // sx).astype(int), (yy // sy).astype(int); d1 = np.full((H, W), 9e9, np.float32); d2 = d1.copy(); U, V, R = (np.zeros((H, W), np.float32) for _ in range(3))
    for oj in (-1, 0, 1):
        for oi in (-1, 0, 1):
            a, b = np.clip(gj + oj, 0, gh - 1), np.clip(gi + oi, 0, gw - 1); u, w = (xx - cx[a, b]) / sx, (yy - cy[a, b]) / sy; d = np.maximum(np.abs(u) * 1.1, np.abs(w)) * .55 + np.hypot(u, w) * .5
            n = d < d1; d2 = np.where(n, d1, np.minimum(d2, d)); d1 = np.where(n, d, d1); U = np.where(n, u, U); V = np.where(n, w, V); R = np.where(n, cr[a, b], R)
    return d2 - d1, U, V, R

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
    # 1 · steps in the shelf, so it is not one sheet of lawn. Two kinds, both a lit lip, a face and one joined shadow, both sinking back into the grass at the ends:
    # outcrops of the cliffs' own stone, solid (cliff.js), clear of the road, the lips, every sprite and every place the story uses; and soft turf banks you walk over
    gap, U, V, R = cobble(H, W, 17, 13, 7); face = np.zeros((H, W), bool); taken = np.zeros((H, W), bool); steps = []; stood = standing(H, W)
    def lay(kind, tries, lens, tall, ok, room):
        ys, xs = np.nonzero(ok[:, :W - 60])
        for m, n in enumerate(rng.permutation(len(ys))[:tries]):
            x0, y0 = int(xs[n]), int(ys[n]); L = int(rng.integers(*lens)) if m < tries // 2 else lens[0]
            if taken[y0, x0] or x0 + L >= W - 14: continue
            u = np.arange(L) / L; knots = np.linspace(0, 1, 3 + L // 42); wander = np.interp(u, knots, (rng.random(len(knots)) - .5) * (20 if kind == 'rock' else 26)); wander = np.convolve(np.pad(wander, 7, 'edge'), np.ones(15) / 15, 'valid'); peak = rng.uniform(.28, .72); step = np.repeat(rng.integers(-2, 3, L // 9 + 2), 9)[:L]; crown = np.repeat(rng.integers(-3, 3, L // 13 + 2), 13)[:L]
            top = np.round(y0 + wander + rng.uniform(-.13, .13) * L * u + step * (1 if kind == 'rock' else .7)).astype(int)
            if kind == 'rock':                                                                                           # a level, stepped foot and blunt ends: rock stands on the ground, it doesn't hang in it
                hump = np.minimum(1, np.where(u < peak, u / peak, (1 - u) / (1 - peak)) * 1.9 + .3) ** .8; base = y0 + rng.uniform(-.06, .06) * L * u + np.repeat(rng.integers(-1, 2, L // 15 + 2), 15)[:L]
                t = np.round((rng.uniform(*tall) + crown) * hump).astype(int); top = np.round(base).astype(int) - t
            else: t = np.round((rng.uniform(*tall)) * np.minimum(1, np.where(u < peak, u / peak, (1 - u) / (1 - peak)) * 1.6) ** .8).astype(int)
            X = x0 + np.arange(L)
            if top.min() < 40 or (top + t).max() > H - 34 or not all(ok[top[i] - 3:top[i] + t[i] + 6, X[i]].all() and not taken[top[i], X[i]] for i in range(0, L, 3)): continue
            for i in range(0, L, 6): taken[max(0, top[i] - room):top[i] + room + 14, max(0, X[i] - 34):X[i] + 34] = True
            steps.append((kind, X, top, t))
    lay('rock', 60000, (76, 170), (22, 28), open_ & (dface > 10) & (droad > 10) & ~stood, 40)
    lay('turf', 9000, (130, 330), (7, 11), open_ & (dface > 7) & (droad > 6), 52)
    for kind, X, top, t in steps:
        L = len(X); foot = np.zeros((H, W), bool)
        for i in range(L):
            x, y, h_ = X[i], top[i], t[i]; lift = int((9 + n22[y, x] * 20) * min(1, (4 * min(i, L - i) / L) ** .5))
            for k in range(1, lift):                                                                                     # up here the grass is in the sun, down there it isn't
                if open_[y - k, x] and O('grass', 1) <= A[y - k, x] <= O('grass', 4 if kind == 'rock' else 3): A[y - k, x] += 1
            if kind == 'rock' and lift > 6:                                                                              # and the back of it drops off again
                for k in range(lift, lift + 2 + int(n8[y, x] * 3)):
                    if open_[y - k, x] and O('grass', 2) <= A[y - k, x] <= O('grass', 5): A[y - k, x] -= 1
            if h_ > 1: foot[y + 1:y + h_ + 1, x] = True
        box = np.s_[max(0, top.min() - 4):top.max() + 60, max(0, X[0] - 4):X[-1] + 40]; F = foot[box]; sh = np.zeros_like(F); deep = 11 if kind == 'rock' else 0
        for k in range(1, deep + 1): sh |= shift(F, k, k // 2) & (k <= deep - 3 + (n8[box] * 6).astype(int))
        sh &= ~F & open_[box]; B = A[box]; g = sh & (B >= O('grass')) & (B <= O('grass', 6)); B[g] = O('grass', 1); B[g & shift(F, 1, 0)] = O('grass', 0)
        if kind == 'rock':
            q = .56 - V[box] * .5 - U[box] * .36 + (R[box] - .5) * .3 + (n3[box] - .5) * .18; dep = np.zeros_like(q)
            for k in range(1, 26): dep += shift(foot, k, 0)[box] & F
            c = np.clip(np.digitize(q - dep * .012, [.18, .36, .56, .78, .98]) + 1, 1, 6); c = np.where(gap[box] < .10, np.where(gap[box] < .05, 0, 1), c); c[F & ~shift(F, -1, 0)] = 0
            B[F] = (O('rock') + c)[F]; face |= foot
        else:                                                                                                            # a slope, not a line: it darkens on the way down and is gone again at the bottom
            dep = np.zeros(F.shape); full = np.ones(F.shape)
            for i in range(L): full[:, X[i] - box[1].start] = max(1, t[i]); dep[max(0, top[i] + 1 - box[0].start):, X[i] - box[1].start] = np.arange(F.shape[0] - max(0, top[i] + 1 - box[0].start))
            q = dep / full + (n3[box] - .5) * .5; B[F] = np.where(q < .3, O('grass', 2), np.where(q < .85, O('grass', 1), O('grass', 2)))[F].astype(np.uint8)
        A[box] = B
        for i in range(L):
            x, y, h_ = X[i], top[i], t[i]
            if kind == 'turf':
                if h_ < 2: continue
                if n8[y, x] > .42: A[y, x] = O('grass', 6 if n3[y, x] > .35 else 5)                                      # the lip catches the light in runs
                b_ = 1 + int(n3[y, x] * 4) if n8[y, x] > .5 else int(n3[y, x] * 2); A[y + 1:y + 1 + min(b_, h_ - 1), x] = O('grass', 4 if n3[y, x] > .5 else 3); continue
            A[y - 1, x] = O('grass', 5); A[y, x] = O('grass', 6); b_ = min(h_ - 1, 1 + int(n3[y, x] * 3) + (int(n3[y + 3, x] * 7) if n8[y, x] > .55 else 0))   # turf hanging over it
            A[y + 1:y + 1 + b_, x] = O('grass', 4 if n3[y, x] > .45 else 3); A[y + 1 + b_, x] = O('rock', 0)
            if n8[y + h_, x] > .6: k = 1 + int(n3[y + h_, x] * 4); A[y + h_ - k:y + h_ + 1, x] = O('grass', 1); A[y + h_ - k, x] = O('grass', 3)          # and grass grown up over its foot
        if kind == 'rock':
            for e, d in ((0, -1), (L - 1, 1)): stone(X[e] + 4 * d, top[e] + t[e] - 3, 6, 4, int(X[e])); stone(X[e] + 13 * d, top[e] + t[e] + 1, 3, 2, int(X[e]) + 1)
    STEPS[:] = [[[int(X[i]), int(top[i]), int(t[i])] for i in range(0, len(X), 4)] for kind, X, top, t in steps if kind == 'rock']; print({k: sum(q[0] == k for q in steps) for k in ('rock', 'turf')})

    # 3 · the road sits in the ground: a bank along its upper and left edge with grass leaning over, a lit rim along the lower one
    solid = nd.binary_opening(built, iterations=6) | nd.binary_dilation(inr('iron', 'wood'), iterations=2); rd = nd.binary_closing(road, iterations=4) & ~big & ~void & ~solid & (nd.distance_transform_edt(~nd.binary_opening(inr('water'), iterations=3)) > 60); free = ~nd.binary_dilation(solid | big, iterations=2)
    earth = rd & free & (A >= O('dirt')) & (A <= O('dirt', 5)); deep = 4 + (n8 * 3)
    for k in range(5, 0, -1): m = earth & ~shift(rd, k, 0, True) & (k <= deep); A[m] = O('grass', 0) if k == 1 else O('dirt', 0) if k < 4 else O('dirt', 1)
    left = earth & ~shift(rd, 0, 2, True); A[left] = O('dirt', 0); blade = earth & ~shift(rd, 1, 0, True) & (n3 > .5); A[blade] = O('grass', 3); A[shift(blade, 1, 0) & rd] = O('grass', 1)
    rim = ~rd & shift(rd, 1, 0) & free & grass; A[rim] = O('grass', 5); A[shift(rim, 1, 0) & free & grass & ~rd] = O('grass', 4)
    # 4 · what fell off the cliffs: stones thick at the foot, thinner further out, half sunk, each with its own shade
    under = np.full((H, W), 99, np.int16)
    for k in range(34, 0, -1): under[shift(big, k, 0) & open_] = k
    spots = []; ys, xs = np.nonzero(open_ & (under < 32) & (dface > 1)); pick = rng.permutation(len(ys))[:60000]
    for y, x in zip(ys[pick], xs[pick]):
        u = under[y, x]; heap = n60[y, x] * .5 + n22[y, x] * .5
        if heap < .5 or rng.random() > (.075 if u < 12 else .02) * (heap - .42) * 5 or droad[y, x] < 5: continue
        a = int(rng.integers(3, 8)) if u < 9 else int(rng.integers(2, 5)); spots.append((int(y), int(x), a))
    for n, (y, x, a) in enumerate(sorted(spots)): stone(x, y, a, max(2, round(a * .72)), n)

    # 5 · the cliffs' long shadow, falling down and to the right, its edge broken in blocks. Last, so everything on the ground lies in it
    sh = np.zeros((H, W), bool); reach = 13 + (col(11, 8) * 9).astype(int) + (col(37, 9) * 8).astype(int); caster = nd.binary_opening(big, iterations=4)
    for k in range(1, 31): sh |= shift(caster, k, k // 2) & (k <= reach)
    below = np.zeros((H, W), bool)                                                                                       # narrow shelves cut in a face stay in the light
    for k in range(1, 34): below |= shift(big, -k, 0)
    sh &= open_ & ~(below & (under < 34)); edge2 = sh & (~nd.binary_erosion(sh, iterations=1)) & (n3 > .62); sh &= ~edge2
    for name, by_, lo in (('grass', 2, 1), ('dirt', 2, 0), ('rock', 1, 0), ('vine', 2, 0), ('slate', 2, 0), ('pink', 1, 0), ('salt', 1, 0)):
        a, b = RANGE[name]; m = sh & (A >= a) & (A < b); A[m] = np.maximum(np.minimum(A[m], a + lo), A[m].astype(int) - by_).astype(np.uint8)
    return A

if __name__ == '__main__':
    src = np.array(Image.open(sys.argv[1])); out = deepen(src); print('changed', round(float((out != src).mean()) * 100, 1), '%'); assert out.max() <= src.max() and ((out == 0) == (src == 0)).all()
    Image.fromarray(out, 'L').save(sys.argv[2], optimize=True)
    js = (HERE / 'cliff.js').read_text(); a, b = js.index('/*STEPS*/'), js.index('/*END*/'); (HERE / 'cliff.js').write_text(js[:a] + '/*STEPS*/' + json.dumps(STEPS, separators=(',', ':')) + js[b:]); print('steps', len(STEPS))
