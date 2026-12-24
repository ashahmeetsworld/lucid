# The broken crossing: the tram road ran straight over the deep working here. The middle of it went down. Three stumps of rock still stand in it.
from minelib import *
RECTS = [[212, 196, 592, 440], [406, 440, 470, 522], [230, 100, 282, 200]]
CX, CY, RX, RY = 438, 262, 142, 60                       # the drop
STUMPS = [(360, 268), (438, 236), (516, 268)]
# The wall's gone. The crossing went out into the deep working itself: a hollow the size of a hill, with every gallery anyone ever cut opening
# on to it, tier over tier, and other people's bridges still hanging in it. By lamplight it's only black. You have to hear it.
LN = np.zeros((H, W)); VOICE = []                         # the lines a sound finds (0..1), and where someone is still in there
def ln(x0, y0, x1, y1, v, m=None):
    n = int(max(abs(x1 - x0), abs(y1 - y0))) + 1
    for i in range(n + 1):
        x, y = int(round(x0 + (x1 - x0) * i / n)), int(round(y0 + (y1 - y0) * i / n))
        if 0 <= x < W and 0 <= y < H and (m is None or m[y, x]): LN[y, x] = max(LN[y, x], v)
def dim(c, f, t=(10, 13, 30)): return tuple(int(c[i] * f + t[i] * (1 - f)) for i in range(3))
def rect(im, m, c, x, y, w, h=1):
    x, y, w, h = [int(round(v)) for v in (x, y, w, h)]; x2, y2 = min(W, x + w), min(H, y + h); x, y = max(0, x), max(0, y)
    if x < x2 and y < y2: q = m[y:y2, x:x2]; im[y:y2, x:x2][q] = c
def mouth(im, m, x, y, w, h, f):                           # a gallery opening: timbers round a hole, a tongue of track, spoil at the lip
    rect(im, m, dim(WOOD[1], f), x - 2, y - h - 2, w + 4, h + 2); rect(im, m, (3, 3, 8), x, y - h, w, h); rect(im, m, dim(WOOD[4], f), x - 2, y - h, 2, h); rect(im, m, dim(WOOD[2], f), x + w, y - h, 2, h); rect(im, m, dim(WOOD[5], f), x - 3, y - h - 3, w + 6, 1); rect(im, m, dim(WOOD[3], f), x - 3, y - h - 2, w + 6, 2)
    for q in (.3, .62): rect(im, m, dim(IRON[3], f), x + w * q, y - 3, 1, 4)
    v = .35 + .55 * f; ln(x - 3, y - h - 3, x + w + 3, y - h - 3, v, m); ln(x - 2, y - h, x - 2, y, v, m); ln(x + w + 1, y - h, x + w + 1, y, v, m); ln(x, y - h, x + w, y - h, v * .7, m); ln(x, y - h, x, y, v * .7, m); VOICE.append([int(x + w / 2), int(y - h * .4), round(float(f), 2)])
def ladder(im, m, x, y0, y1, f):
    for y in range(int(y0), int(y1)): rect(im, m, dim(WOOD[4], f), x, y, 1); rect(im, m, dim(WOOD[3], f), x + 5, y, 1); (y % 4 == 0) and rect(im, m, dim(WOOD[5], f), x, y, 6)
    v = .3 + .45 * f; ln(x, y0, x, y1, v, m); ln(x + 5, y0, x + 5, y1, v, m)
    for y in range(int(y0), int(y1), 4): ln(x, y, x + 5, y, v * .7, m)
def trestle(im, m, pts, z, f, bay=24, gap=()):             # a tram bridge on timber legs, going down into nothing. z: how big it is
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        n = max(1, int(abs(x1 - x0) / (bay * z)))
        for i in range(n + 1):
            t = i / n; x, y = x0 + (x1 - x0) * t, y0 + (y1 - y0) * t
            if any(g0 < x < g1 for g0, g1 in gap): continue
            Lg = (95 + 25 * np.sin(x * .05)) * z
            for k in range(int(Lg)):
                q = f * (1 - k / Lg) ** .8; sp = 3 * z + k * .10
                for sg, c in ((-1, 4), (1, 2)): rect(im, m, dim(WOOD[c], q), x + sg * sp, y + 4 * z + k, max(1, 2.4 * z))
                if k and k % int(24 * z) == 0: rect(im, m, dim(WOOD[4], q), x - sp - 2 * z, y + 4 * z + k, sp * 2 + 5 * z, max(1, 2 * z)); ln(x - sp - 2 * z, y + 4 * z + k, x + sp + 3 * z, y + 4 * z + k, (.3 + .6 * f) * (1 - k / Lg), m)
                for sg in (-1, 1): X, Y = int(x + sg * sp), int(y + 4 * z + k); (0 <= X < W and 0 <= Y < H and m[Y, X]) and LN.__setitem__((Y, X), max(LN[Y, X], (.35 + .6 * f) * (1 - k / Lg)))
            for a in range(int(24 * z)):                    # the cross brace
                q = f * (1 - a / Lg); u = a / (24 * z) * 2 - 1; rect(im, m, dim(WOOD[3], q), x + u * (3 * z + a * .1), y + 4 * z + a, max(1, 1.5 * z)); rect(im, m, dim(WOOD[3], q), x - u * (3 * z + a * .1), y + 4 * z + a, max(1, 1.5 * z))
        for i in range(int(abs(x1 - x0)) + 1):
            t = i / max(1, abs(x1 - x0)); x, y = x0 + (x1 - x0) * t, y0 + (y1 - y0) * t
            if any(g0 < x < g1 for g0, g1 in gap): continue
            rect(im, m, dim(WOOD[1], f), x, y, 1, 5 * z + 1); rect(im, m, dim(WOOD[3 if i % 5 else 1], f), x, y + 1, 1, 3 * z); rect(im, m, dim(WOOD[6 if i % 5 else 3], f), x, y, 1, 1); rect(im, m, dim(IRON[4], f), x, y - 2 * z, 1, 1)
            ln(x, y, x, y, .4 + .6 * f, m); ln(x, y + 5 * z, x, y + 5 * z, .25 + .4 * f, m); (i % 5 == 0) and ln(x, y - 2 * z, x, y, .35 + .4 * f, m)
def hollow(im, m, rng, n2, n3):
    f = rockface(rng, 26, 34, .4); yy = YY / 330; put(im, m, ROCK, 1.0 + (f - 3) * .55 + n3 * .8 - yy * 1.6); im[m] = (im[m] * .72 + np.array([9, 12, 30]) * .28).astype(np.uint8)
    tiers = [(34, .34), (82, .44), (134, .56), (192, .7)]    # the galleries, the lowest nearest
    for i, (ty, q) in enumerate(tiers):
        yl = lambda x: ty + 7 * np.sin(x * .013 + i * 2.1) + 3 * np.sin(x * .06 + i)
        for x in range(290, W):
            y = int(yl(x)); h = 2 + i; rect(im, m, dim(ROCK[7], q), x, y, 1, 1); rect(im, m, dim(ROCK[6], q), x, y + 1, 1, h - 1 + (x // 9 % 2)); rect(im, m, dim(ROCK[3], q), x, y + h, 1, 3 + i); rect(im, m, dim(ROCK[0], q), x, y + h + 3 + i, 1, 4); ln(x, y, x, y, .32 + .5 * q, m); (n3[min(H - 1, y + h), x] > .5) and ln(x, y + h + 3 + i, x, y + h + 3 + i, .15 + .3 * q, m)
        x = 300 + i * 17 + rng.integers(0, 20); w, h = 7 + i * 3, 9 + i * 4
        while x < W - 20:
            if not (i == 3 and 330 < x < 560): mouth(im, m, x, int(yl(x + w / 2)), w, h, q)
            if rng.random() < .55 and i: lx = x + w + 9; ladder(im, m, lx, tiers[i - 1][0] + 7 * np.sin(lx * .013 + (i - 1) * 2.1) + 3 * np.sin(lx * .06 + i - 1), yl(lx), q * .9)
            x += rng.integers(34 + i * 9, 62 + i * 16)
    gone = m & (YY > 212); d = np.clip((YY - 212) / 46, 0, 1); im[gone] = (im[gone] * (1 - d[gone])[:, None] + np.array([3, 3, 7]) * d[gone][:, None]).astype(np.uint8)
    for x, y0, y1, q in ((352, 0, 118, .5), (612, 0, 226, .8), (688, 0, 96, .45)):                                             # what the lifts hung on
        for y in range(y0, y1): rect(im, m, dim(IRON[4 if y % 3 else 1], q), x, y, 1)
        ln(x, y0, x, y1, .3 + .3 * q, m); s = 1 + q; rect(im, m, dim(IRON[1], q), x - 5 * s, y1, 10 * s, 9 * s); rect(im, m, dim(IRON[3], q), x - 5 * s, y1, 10 * s, 1.5); rect(im, m, dim(IRON[2], q), x - 4 * s, y1 + 2 * s, 3 * s, 6 * s)
        for a, b, c, e in ((-5, 0, 5, 0), (-5, 9, 5, 9), (-5, 0, -5, 9), (5, 0, 5, 9)): ln(x + a * s, y1 + b * s, x + c * s, y1 + e * s, .4 + .5 * q, m)
    trestle(im, m, [(300, 62), (520, 50), (800, 78)], .45, .42, bay=42, gap=((566, 640),)); trestle(im, m, [(288, 128), (430, 112), (640, 122), (800, 104)], .72, .62, bay=36, gap=((486, 548), (690, 716))); trestle(im, m, [(590, 214), (700, 188), (800, 196)], 1.15, .9, bay=30, gap=((716, 742),))
def deco(p, rng, info, n2, n3, FL):
    im = p.a; ang = np.arctan2((YY - CY) / RY, (XX - CX) / RX); d = np.hypot((XX - CX) / RX, (YY - CY) / RY)
    w = np.interp(ang, np.linspace(-np.pi, np.pi, 40), np.r_[(q := rng.random(39)), q[0]]) * .07 - .035 + (n3 - .5) * .05; jag = (n2 - .5) * 16 + (n3 - .5) * 6
    inn = (d < 1 + w) | (YY < CY) & (XX > 297 + jag - np.clip((210 - YY) / 210, 0, 1) * 0) | (XX > 588 + jag) & (YY < 300 + jag); info['hol'] = 1; global HOL; HOL = inn
    near_ = ~inn & (np.roll(inn, 1, 1) | np.roll(inn, 2, 1) | np.roll(inn, -1, 1)); hollow(im, inn, rng, n2, n3)
    near = ~inn & np.roll(inn, 1, 0) & (YY > 200); 
    for k in range(1, 9): sh = ~inn & np.roll(inn, -k, 1) & (XX < 330); im[sh] = (im[sh] * .93).astype(np.uint8)
    side = ~inn & np.roll(inn, -1, 1) & (XX < 330); im[side] = ROCK[6]; im[near] = ROCK[7]; im[np.roll(near, 1, 0) & ~inn] = ROCK[5]
    rim = (near | side | ~inn & np.roll(inn, 1, 1)) & (XX < 780); LN[rim] = 1; LN[:, :200] = 0
    for sx, sy in STUMPS:
        for y in range(sy, sy + 46):
            t = (y - sy) / 46; ww = 21 - t * 5 + 2 * np.sin(y * .7)
            for x in range(int(sx - ww), int(sx + ww)):
                u = (x - sx) / ww; l = 5.2 - (u + 1) * 1.7 - t * 4.2 + (n3[y, x] - .5) * 3
                if inn[y, x] and l > .2: im[y, x] = ROCK[int(np.clip(l, 0, 8))]
        top = ((XX - sx) / 22) ** 2 + ((YY - sy) / 9) ** 2 < 1 + (n3 - .5) * .3; put(im, top, ROCK, 4.6 + n2 * 1.8 - (XX - sx) / 22); im[top & ~np.roll(top, 1, 0)] = ROCK[7]; im[top & ~np.roll(top, -1, 0)] = ROCK[2]
        for _ in range(5): stone(p, rng, sx + rng.integers(-15, 15), sy + rng.integers(-5, 6), 5, 4, 3)
    # what's left of the crossing: rails run out over the edge and stop
    # the iron outlived the wood: it bows down into the drop
    for x, n, b in ((429, 36, 1), (445, 27, -1)):
        for q in range(n): y = 336 - q; u = x + b * int((q / 9) ** 2); s_ = int((q / 11) ** 2 * 1.5); p.r(IRON[0], u - 1, y - 4 + s_, 4, 4); p.r(IRON[1], u, y - 5 + s_, 2, 3); p.r(IRON[4 if q % 9 < 5 else 3], u, y - 6 + s_)
    for y, a in ((324, 0), (317, 1), (311, 3)): p.r(WOOD[1], 427, y + 2, 23 - a, 2); p.r(WOOD[4], 427 + a, y, 23 - a, 3); p.r(WOOD[5], 427 + a, y, 23 - a)
    for sx, sy in STUMPS:
        rr = np.random.default_rng(sx); k = 1 + (rr.random(17) - .5) * .34; k[-1] = k[0]; P = [(sx + 22 * k[i] * np.cos(i / 16 * 6.283), sy + 9 * k[i] * np.sin(i / 16 * 6.283)) for i in range(17)]
        for a, b in zip(P, P[1:]): ln(*a, *b, 1)
        for u0 in (-20, -9, 4, 12, 20):                       # the ribs of it, breaking up as they go down
            x, y = sx + u0, sy + 4 + 5 * (1 - (u0 / 21) ** 2); v = .8 if abs(u0) == 20 else .45; L_ = rr.integers(26, 54) if abs(u0) == 20 else rr.integers(12, 34)
            while L_ > 0: q = rr.integers(4, 9); nx = x - np.sign(u0) * .1 * q + rr.integers(-3, 4); ln(x, y, nx, y + q, max(.12, v)); x, y, v, L_ = nx, y + q, v * .84, L_ - q
def extra(p, rng, info):
    tset(p, rng, 226, 278, 204)
    for x, y in [(560, 352), (318, 398)]: tool(p, x, y)
    for x, y in [(530, 402), (548, 408), (296, 352)]: helmet(p, x, y)       # nobody came back for these
i = room('plant', 131, RECTS, [[(438, 520), (438, 336)], [(256, 200), (256, 96)], [(330, 350), (290, 330), (262, 296), (256, 250), (256, 200)]], [[250, 380, 6, 'prop'], [566, 384, 6, 'prop'], [336, 416, 6, 'prop']], tun=[209, 146], WH=58, holes=[(CX, CY, RX, RY)], deco=deco, extra=extra)
print(i['holes'])

# the sound picture: the room's own lines, and out past the edge the hollow's, drawn from what's there and not from paint
e = np.asarray(Image.open(D + 'plant-echo.png')).copy(); e[HOL] = 0; o = np.zeros_like(e); k = np.clip(LN, 0, 1); o[..., 0] = 46 + 110 * k; o[..., 1] = 96 + 124 * k; o[..., 2] = 190 + 62 * k; o[..., 3] = np.where(LN > .04, 30 + 225 * k, 0)
save(o, D + 'plant-hollow.png'); q = o[..., 3] > e[..., 3]; e[q] = o[q]; save(e, D + 'plant-echo.png'); i['voices'] = VOICE; json.dump(i, open(D + 'plant.json', 'w')); print(len(VOICE), 'voices')
