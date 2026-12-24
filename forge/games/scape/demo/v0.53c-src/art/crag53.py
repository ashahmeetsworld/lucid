"""crag53.py: free-standing rock stacks and a long ledge for the cliff country (the places the Ranger stands in episode 9).
Same painter, same palette numbers as land39.py, so they take the four lights with everything else.
Each: a grass top you could stand on, a lit lip, a boulder face under it, rubble and grass at the foot. r = box, a = foot, top = where a person stands."""
import numpy as np, json, os, sys
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)); P39 = os.path.join(HERE, '../../v0.39-src/art'); sys.path.insert(0, P39)
src = open(os.path.join(P39, 'land39.py'), encoding='utf-8').read(); W, H = 420, 330
def grab(a, b): return src[src.index(a):src.index(b)]
ns = {}
exec('import numpy as np\nfrom pal39 import IDX, show, js, PAL\nW, H = %d, %d\nrng = np.random.default_rng(53)\n' % (W, H) + grab('def noise', 'X = np.arange(W)') + 'X = np.arange(W)\nO = lambda k, n=0: IDX[k] + n\n' + grab('def boulders', 'd1, gap, U, V, R ='), ns)
IDX, show, O, noise, boulders = ns['IDX'], ns['show'], ns['O'], ns['noise'], ns['boulders']; K = {}
FY = 250                                                                     # every block's foot is measured from this line
def part(A, ox, oy, w, dt, h, seed, vines=3, mouth=None, dirt=True):
    """one block: w = width, dt = depth of the top, h = height of the face, foot at (W/2 + ox, FY + oy)."""
    r = np.random.default_rng(seed); cx = W // 2 + ox; ty = int(FY + oy - h - dt * .55); lop = (r.random() - .5) * .9; n24, n9, n4 = noise(W, H, 22, seed), noise(W, H, 9, seed + 1), noise(W, H, 4, seed + 2); fine = r.random((H, W))
    d1, gap, U, V, R = boulders(19, 32, seed); x0, x1 = cx - w // 2, cx + w // 2
    # the outline: rounded in plan, broken into rock columns
    u = (np.arange(W) - cx) / (w / 2); ins = np.abs(u) < 1; rnd = np.sqrt(np.clip(1 - np.abs(u) ** 3.2, 0, 1)) * (1 + lop * u * .8 - .22 * np.exp(-((u - lop) / .3) ** 2)); jx = np.zeros(W); x = 0
    while x < W: k = int(r.integers(8, 17)); jx[x:x+k] = r.integers(-4, 5); x += k
    if w < 200: rnd = rnd * np.interp(np.arange(W), np.arange(x0 - 20, x1 + 40, 13), .62 + .5 * r.random(len(np.arange(x0 - 20, x1 + 40, 13)))) + u * lop * .5      # broken off, not turned on a lathe: a drum with grass on top is a tree stump
    front = np.round(ty + dt * .55 * rnd + jx).astype(int); rear = np.round(ty - dt * .45 * rnd - np.roll(jx, 5) * .6).astype(int); foot = np.round(front + h * (.80 + .20 * rnd) + np.roll(jx, 9) * .7).astype(int)
    top = np.zeros((H, W), bool); fc = np.zeros((H, W), bool); Y = np.arange(H)[:, None]
    top[:] = ins & (Y >= rear) & (Y < front); fc[:] = ins & (Y >= front) & (Y < foot)
    G = np.digitize(n24 * .7 + n9 * .3, [.30, .42, .66]) + 2; A[top] = (O('grass') + G)[top]
    worn = top & dirt & (np.hypot((np.arange(W) - cx + lop * w * .2) / (w * .24), (Y - ty - dt * .04 - u * lop * 14) / (dt * .17)) + (n9 - .5) * 1.3 + (n4 - .5) * .5 < 1); A[worn] = (O('dirt') + 2 + np.digitize(n9, [.45, .62]))[worn]
    t = (Y - front) / h; sh = .56 - V * .42 - U * .34 + (R - .5) * .30 + (n9 - .5) * .42 + (n4 - .5) * .16 - (t - .3) * .5 - u * .34                 # lit from the left, falling dark to the right and the foot
    q = np.clip(np.digitize(sh, [.18, .36, .56, .78, .98]) + 1, 1, 6); q = np.where(gap < .075, np.where(gap < .035, 0, 1), q); q = np.where((gap > .075) & (gap < .13) & (V > .1), np.maximum(q - 1, 1), q); A[fc] = (O('rock') + q)[fc]
    for X in np.nonzero(ins)[0]:
        f, b, bk = front[X], foot[X], rear[X]
        k = 2 + int(n4[f, X] * 5 + (n9[f, X] > .6) * 6 * fine[f, X]); A[f:f+k, X] = O('grass', 2); A[f+k-1, X] = O('grass', 0); A[f, X] = O('grass', 4); A[f+k, X] = O('rock', 0); A[f-1, X] = O('grass', 6); A[f-2, X] = O('grass', 5)   # the lit lip, grass hanging over it
        A[bk, X] = O('rock', 1); A[bk+1, X] = O('grass', 1); A[bk+2:bk+4, X] = O('grass', 2)                                            # the far edge drops away behind
        A[b-4:b, X] = O('rock', 0)
        if n9[b, X] > .5: k = int((n9[b, X] - .5) * 60 * fine[b, X]); A[b-k:b, X] = O('vine', 1); A[b-k, X] = O('vine', 3)
    e = np.nonzero(ins)[0]
    for X in (e[0], e[0]+1, e[-1], e[-1]-1): A[rear[X]:foot[X], X] = O('rock', 0)
    for _ in range(vines):
        X = int(r.integers(x0 + 8, x1 - 8)); L0 = int(r.integers(4, 7))
        for s in range(L0):
            xx = X + s * 3; L = int(r.integers(14, max(18, h - 14)))
            for k in range(L):
                y = front[min(W-1, xx)] + k; xk = xx + (1 if (k // 5) % 2 else 0)
                if y >= H or not fc[y, xk]: break
                A[y, xk] = O('vine', 2 if k % 5 else 4)
                if k % 5 in (1, 2): A[y, xk-1] = O('vine', 1 if k % 5 == 2 else 3)
    if w > 60 and w < 200:                                                    # a shoulder of rock still standing at the back of it, leaning with the rest
        X0 = int(cx + (-.30 if lop < 0 else .26) * w)
        for rx, ry, ddx in ((13, 17, 0), (9, 11, 15 if lop < 0 else -15), (6, 6, 25 if lop < 0 else -24)):
            c0, yb = X0 + ddx, rear[X0 + ddx] + 7
            for y in range(yb - ry, yb + 3):
                for x in range(c0 - rx, c0 + rx + 1):
                    i, j = (x - c0) / rx, (yb - y) / ry; edge = 1 - max(0, j) ** 1.5 * .55 - (n9[y, x] - .5) * .5
                    if abs(i) > edge: continue
                    c = .62 - i * .5 + j * .25 + (n9[y, x] - .5) * .5 - (gap[y, x] < .09) * .5; A[y, x] = O('rock', 0) if abs(i) > edge - .13 or y > yb + 1 else O('grass', 4) if j > .86 else O('rock', int(np.clip(np.digitize(c, [.2, .42, .64, .86]) + 1, 1, 5)))
    if mouth is not None:                                                    # an old way in, propped with timber, at the back of the ledge
        mx, mw, mh = cx + mouth[0], mouth[1], mouth[2]; yb = rear[mx] + 5
        for y in range(yb - mh - 5, yb + 1):
            for x in range(mx - mw//2 - 6, mx + mw//2 + 7):
                q = abs(x - mx); tp = yb - mh
                if y >= tp and q < mw//2: A[y, x] = O('void', 0 if q < mw//2 - 3 and y > tp + 7 else 1)
                elif y >= tp and q <= mw//2 + 4: A[y, x] = O('wood', [0, 4, 3, 2, 0][q - mw//2]) if (y // 11) % 4 else O('wood', 2)
                if tp - 5 <= y < tp + 1: A[y, x] = O('wood', [0, 5, 4, 3, 2, 0][y - tp + 5])
    # rubble at the foot, so it grows out of the ground
    for _ in range(int(w / 9)):
        X = int(r.integers(x0 - 4, x1 + 4)); y = int(foot[np.clip(X, x0 + 3, x1 - 3)] + r.integers(-3, 5)); rr = int(r.integers(2, 6))
        for j in range(-rr, rr + 1):
            for i in range(-rr - 1, rr + 2):
                q = np.hypot(i / (rr + 1), j / (rr * .8)); 
                if q < 1: s = .55 - i / (rr+1) * .3 - j / rr * .4; A[y+j, X+i] = O('rock', 0) if q > .8 else O('rock', int(np.clip(1 + s * 5, 1, 5)))
    return front, foot, rear
def crag(name, parts, main=0, mouth=None):
    """parts are painted back to front; `main` is the block somebody stands on."""
    A = np.zeros((H, W), np.uint8); out = []
    for i, p in enumerate(parts): out.append(part(A, *p, mouth=mouth if i == main else None))
    ys, xs = np.nonzero(A); a0, a1, b0, b1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1; ox, oy, w, dt, h = parts[main][:5]; cx = W // 2; ty = int(FY + oy - h - dt * .55)
    base = [[int(p[0]), int(p[1]), int(p[2] / 2 + 5)] for p in parts]          # where it stands on the ground: middle, line, half width
    K[name] = dict(im=A[b0:b1, a0:a1], a=[int(cx - a0), int(FY - b0)], top=[ox, int(ty + dt * .12 - FY)], w=w, h=h, d=dt, base=base, mouth=mouth and [ox + mouth[0], int(out[main][2][cx + ox + mouth[0]] + 6 - FY)])
#        ox  oy   w  depth height seed vines dirt
crag('stack0', [(4, -8, 84, 48, 70, 3, 2), (-44, -3, 40, 24, 40, 14, 1), (34, 1, 44, 22, 24, 15, 0)])
crag('stack1', [(0, -8, 100, 56, 98, 8, 3), (46, -2, 44, 28, 66, 17, 1), (-42, 1, 48, 26, 44, 18, 1)])
crag('ledge0', [(0, -6, 270, 44, 60, 11, 5), (-128, -2, 58, 28, 36, 24, 1), (60, 1, 70, 20, 22, 25, 0)], mouth=(104, 26, 27))
crag('stack2', [(0, -7, 80, 46, 54, 21, 2), (40, 0, 42, 24, 28, 27, 1)])
hA = np.zeros((92, 34), np.uint8)
for y in range(92):
    hA[y, :] = O('rock', 1 if (y // 9) % 3 == 0 else 2); hA[y, 2:32] = O('rock', 3 if (y//5) % 3 else 4); hA[y, 0] = hA[y, 33] = O('rock', 0); k = y % 12; hx = 5 if (y // 12) % 2 else 19
    if k < 5: hA[y, hx:hx+9] = O('rock', 6) if k == 4 else O('void', 1)
    if k == 5: hA[y, hx-1:hx+10] = O('salt', 0)
K['holds'] = dict(im=hA, a=[17, 91], top=None, w=34, h=92, d=0, base=[], mouth=None)
import things53
for n, (a, f) in things53.T.items(): K[n] = dict(im=a, a=f, top=things53.RAILS_AT if n == 'rails' else None, w=a.shape[1], h=a.shape[0], d=0, base=[], mouth=None)
wx = max(sum(k['im'].shape[1] + 2 for k in list(K.values())[:3]), 10); wx = max(wx, *[k['im'].shape[1] + 2 for k in K.values()]); S = np.zeros((1600, wx), np.uint8); J = {}; x = y = rowh = 0
for n, k in K.items():
    h, w = k['im'].shape
    if x + w > wx: x, y, rowh = 0, y + rowh + 2, 0
    S[y:y+h, x:x+w] = k['im']; J[n] = {'r': [x, y, w, h], **{q: k[q] for q in ('a', 'top', 'w', 'h', 'd', 'base', 'mouth')}}; x += w + 2; rowh = max(rowh, h)
S = S[:y + rowh]; Image.fromarray(S, 'L').save('crag53.png', optimize=True); json.dump(J, open('crag53.json', 'w'), separators=(',', ':')); print(S.shape, J)
if __name__ == '__main__': Image.fromarray(np.concatenate([show(S), show(S, 'dusk')])).resize((S.shape[1]*2, S.shape[0]*4), 0).save('/tmp/c/out/crag.png')
