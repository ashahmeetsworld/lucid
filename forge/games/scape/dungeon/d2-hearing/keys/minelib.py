# The mine's rooms, painted from one recipe (room 1's: ../room1/paint_room.py), so every room is the same rock, timber and rail.
# room(name, seed, rects, rail lines, props, wall height, deco before props, deco on the finished picture) -> art/<name>-base.png, -echo.png
import os, sys, json
D0 = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, D0 + '/../room1')
from paintlib import *
D, R1 = D0 + '/art/', D0 + '/../room1/art/'
def tset(p, rng, x0, x1, yb):   # posts to the floor line, a cap across
    p.shade(x0 - 2, yb, x1 - x0 + 14, 5, .55); post(p, rng, x0, yb - 40, yb + 2, 8); sideface(p, x0 + 8, yb - 40, yb + 2); post(p, rng, x1, yb - 40, yb + 2, 8); sideface(p, x1 + 8, yb - 40, yb + 2); beam(p, rng, x0 - 5, x1 + 13, yb - 49, 10); p.shade(x0 - 5, yb - 39, x1 - x0 + 18, 4, .55)
def seam(p, rng, x0, x1, yc, n2, n3, th=9, step=8):   # where the light was: a hacked slot with a socket where every stone was pulled. Returns the sockets
    S = []
    Y = lambda x: yc + 5 * np.sin(x * .05) + n2[min(H - 1, int(yc)), x] * 4
    for x in range(x0, x1):
        yy = Y(x); hh = th + 4 * np.sin(x * .11 + 1) + n3[min(H - 1, int(yc)), x] * 3; p.r(ROCK[0], x, yy - hh / 2 - 1, 1, hh + 2); p.r((7, 7, 14), x, yy - hh / 2, 1, hh); p.r(ROCK[7], x, yy + hh / 2 + 1, 1, 1); p.r(ROCK[1], x, yy - hh / 2, 1, 2)
    for x in range(x0 + 5, x1 - 4, step):
        yy = Y(x) + 1; p.r([30, 36, 62], x, yy - 3, 4, 4); p.r([58, 72, 108], x, yy - 3, 1, 3); p.r((5, 5, 10), x + 1, yy - 2, 2, 3); S.append([int(x + 2), int(round(yy - 1))])
    return S
def tool(p, x, y):
    for q_ in range(17): p.r(WOOD[1], x + q_, y - q_ * .4 + 2); p.r(WOOD[5], x + q_, y - q_ * .4, 1, 2)
    p.r(IRON[0], x + 14, y - 11, 4, 9); p.r(IRON[3], x + 15, y - 11, 2, 8); p.r(IRON[4], x + 15, y - 11, 1, 3)
def helmet(p, x, y): p.r(IRON[0], x - 4, y - 7, 9, 8); p.r(IRON[2], x - 3, y - 6, 7, 6); p.r(IRON[2], x - 4, y - 3, 9, 3); p.r(IRON[3], x - 2, y - 6, 4, 3); p.r(IRON[4], x - 2, y - 5, 2, 1); p.r(IRON[1], x - 6, y, 13, 2)
def room(name, seed, rects, rl, obs, tun=None, WH=46, holes=(), deco=None, front=None, extra=None):
    rng = np.random.default_rng(seed); im = np.zeros((H, W, 3), np.uint8); im[:] = (3, 3, 7); FL = np.zeros((H, W), bool)
    jx = np.round((noise(rng, 26, 11) - .5) * 9).astype(int); jy = np.round((noise(rng, 15, 26) - .5) * 7).astype(int)
    for x0, y0, x1, y1 in rects: FL |= (XX + jx >= x0) & (XX + jx < x1) & (YY + jy >= y0) & (YY + jy < y1)
    n1, n2, n3 = noise(rng, 40, 28), noise(rng, 12, 8), noise(rng, 3.5, 3); wall = np.zeros((H, W), bool); dep = np.zeros((H, W))
    for k in range(1, WH + 1): m = np.zeros((H, W), bool); m[:-k] = FL[k:]; new = m & ~FL & ~wall; wall |= new; dep[new] = k
    edgeD = np.full((H, W), 99.0)
    for r in range(1, 12):
        m = np.zeros((H, W), bool)
        for dx, dy in ((r, 0), (-r, 0), (0, r)): m |= np.roll(np.roll(~FL, dx, 1), dy, 0)
        edgeD[FL & m & (edgeD > r)] = r
    lev = 2.0 + n1 * 1.3 + n2 * 1.5 + n3 * 1.3 - np.clip((9 - edgeD) / 9, 0, 1) * 1.7; back = np.zeros((H, W))
    for k in range(1, 13): m = np.zeros((H, W), bool); m[k:] = wall[:-k]; back[FL & m & (back == 0)] = 13 - k
    put(im, FL, DIRT, lev - back / 13 * 2.0)
    d1, d2, idn, ox, oy = cells(rng, 15, 10, 4); q = rng.random(idn.max() + 1); crack = FL & ((d2 - d1) < .07) & (q[idn] < .75); im[crack] = (im[crack] * .45).astype(np.uint8); hl = FL & ((d2 - d1) > .07) & ((d2 - d1) < .15) & (oy < 0) & (q[idn] < .4); im[hl] = np.minimum(255, im[hl] * 1.35).astype(np.uint8)
    f = rockface(rng, 21, 15, .5); pick = ((XX * .8 + YY * 1.6 + n2 * 9) % 7 < 1.1) & (n1 + n3 * .5 > .72); f = f - pick * 1.5 + np.roll(pick, 1, 1) * .9
    f = f - np.clip((12 - dep) / 12, 0, 1) * 1.6 + np.clip((dep - WH + 4) / 4, 0, 1) * 2.4; put(im, wall, ROCK, f); p = Pen(im)
    near = FL | wall; dist = np.full((H, W), 99.0)
    for r in range(1, 15):
        m = np.zeros((H, W), bool)
        for a in np.linspace(0, 6.283, 13): m |= np.roll(np.roll(near, int(round(np.cos(a) * r)), 1), int(round(np.sin(a) * r)), 0)
        dist[~near & m & (dist > r)] = r
    ro = dist < 99; put(im, ro, ROCK, rockface(rng, 11, 9, 0.2) - dist * .28)
    for x, y in [(x, y) for y in range(20, 540, 7) for x in range(20, 780, 9) if ro[y, x] and dist[y, x] < 7 and rng.random() < .6]: stone(p, rng, x + rng.integers(-2, 3), y, rng.integers(8, 14), rng.integers(6, 9), 1.8)
    info = {'sock': []}
    if deco: deco(p, rng, info, n2, n3, FL)
    RP = np.array([[-99, -99]])
    for L in rl: RP = np.concatenate([RP, rails(p, rng, L)])
    hole = np.zeros((H, W), bool)
    for hx_, hy_, rx, ry in holes: hole |= ((XX - hx_) / rx) ** 2 + ((YY - hy_) / ry) ** 2 < 1
    xs = np.where(FL.any(0))[0]; ys = np.where(FL.any(1))[0]
    for i in range(int(FL.sum() / 260)):
        x, y = rng.integers(xs[0], xs[-1]), rng.integers(ys[0], ys[-1])
        if not FL[y, x] or hole[y, x] or np.abs(RP - (x, y)).sum(1).min() < 15: continue
        e = edgeD[y, x] < 9 or back[y, x] > 4
        if e or rng.random() < .24: stone(p, rng, x, y, rng.integers(4, 11 if e else 7), rng.integers(3, 8 if e else 5), 2.3)
    if extra: extra(p, rng, info)
    for o_ in obs: p.shade(o_[0] - 4, o_[1] - 1, 22, 5, .6)
    save(im, D + name + '-base.png')
    full = Image.fromarray(im).convert('RGBA'); PR = {'prop': ('r1-prop', 12, 58), 'cart': ('r1-cart', 32, 43)}; P_ = []
    for x, y, r, k in sorted(obs, key=lambda o: o[1]):
        if k in PR: s = Image.open(R1 + PR[k][0] + '.png'); full.alpha_composite(s, (x - PR[k][1], y - PR[k][2])); P_.append((PR[k][0], x - PR[k][1], y - PR[k][2]))
    if tun: full.alpha_composite(Image.open(R1 + 'r1-tunnel.png'), (tun[0], tun[1])); P_.append(('r1-tunnel', tun[0], tun[1]))
    # the echo picture: only edges you can name
    a = np.asarray(full.convert('L')).astype(float); gx = np.abs(np.roll(a, -1, 1) - a); gy = np.abs(np.roll(a, -1, 0) - a); e = np.maximum(gx, gy)
    on = (e > np.where(FL, 44, 30)) & (near | (dist < 8)); N8 = lambda q: sum(np.roll(np.roll(q, i, 0), j, 1).astype(int) for i in (-1, 0, 1) for j in (-1, 0, 1)); nb = N8(on); on &= nb > 2
    lb = np.where(on, np.arange(1, on.size + 1).reshape(on.shape), 0)
    for _ in range(400):
        n_ = np.max([np.roll(np.roll(lb, i, 0), j, 1) for i in (-1, 0, 1) for j in (-1, 0, 1)], 0) * on
        if (n_ == lb).all(): break
        lb = n_
    sz = np.bincount(lb.ravel()); fl_ = np.bincount(lb.ravel(), FL.ravel()) / np.maximum(sz, 1); on &= (sz >= np.where(fl_ > .5, 60, 14))[lb]
    in_ = FL.copy()
    for dy, dx in ((2, 0), (-2, 0), (0, 2), (0, -2)): in_ &= np.roll(FL, (dy, dx), (0, 1))
    rim_ = FL & ~in_; on |= rim_; e = np.where(rim_, 60, e)
    for nm, ax, ay in P_:
        a_ = np.asarray(Image.open(R1 + nm + '.png'))[..., 3] > 0; pad = np.pad(a_, 1); ed = pad & ~(np.roll(pad, 1, 0) & np.roll(pad, -1, 0) & np.roll(pad, 1, 1) & np.roll(pad, -1, 1)); ed = ed[1:-1, 1:-1]; on[ay:ay + a_.shape[0], ax:ax + a_.shape[1]] |= ed
    o = np.zeros((H, W, 4), np.uint8); s = np.clip(e / 60, .5, 1); o[..., 0] = 60 + 90 * s; o[..., 1] = 120 + 90 * s; o[..., 2] = 220 + 30 * s; o[..., 3] = np.where(on, 110 + 145 * s, 0); save(o, D + name + '-echo.png')
    info.update(rects=rects, obs=obs, tun=tun, holes=[list(h) for h in holes]); json.dump(info, open(D + name + '.json', 'w'))
    full.convert('RGB').save(f'/tmp/r9/{name}-full.png'); return info
