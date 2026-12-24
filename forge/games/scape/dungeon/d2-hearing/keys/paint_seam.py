# The seam hall: the richest light in the mine was here. The miners followed it up the walls of a cavern as tall as a church, gallery over
# gallery, and pulled every stone of it out. Every socket is empty. Up in the roof there's a crack to the outside, and something hangs over it.
# Two pictures: boss-base (the dark) and boss-day (the same place after: daylight down the crack, every socket holding its light again).
from minelib import *
_P = open(D0 + '/paint_plant.py').read(); exec(_P[_P.index('LN = np.zeros'):_P.index('def hollow')])   # the hollow's own small timber: rect, ladder, dim, ln
RECTS = [[196, 262, 604, 440], [368, 440, 432, 520], [380, 214, 420, 262]]
HOLE = (404, 40, 30, 15)
arc = lambda x, yc, b=1.: yc + 26 * b * ((x - 400) / 200) ** 2 + 2.6 * np.sin(x * .047 + yc) + 1.4 * np.sin(x * .13 + yc * .3)
ROWS = [(62, 11, 8, 262, 540), (92, 13, 9, 236, 566), (128, 16, 9, 220, 582), (166, 15, 9, 206, 594), (206, 17, 10, 203, 599), (238, 10, 9, 204, 598)]
def deco(p, rng, info, n2, n3, FL):
    im = p.a; S = []; wall = DOME & ~FL
    shade_ = np.clip(1.02 - np.abs(XX - 400) / 520 - np.clip(150 - YY, 0, 150) / 560, .5, 1); im[wall] = (im[wall] * shade_[wall][:, None]).astype(np.uint8)
    for yc, th, st, x0, x1 in ROWS:                          # the seam itself, in long bowed bands, hacked right through
        for x in range(x0, x1):
            y = arc(x, yc); hh = th * (.72 + .28 * np.sin(x * .061 + yc)) + n3[int(yc), x] * 3; 
            if hh < 4 or (yc > 195 and 352 < x < 448): continue
            a, b = int(y - hh / 2), int(y + hh / 2); im[a - 1, x] = ROCK[0]; im[a:b, x] = (7, 7, 14); im[a:a + 2, x] = ROCK[1]; im[b, x] = ROCK[7]; im[b + 1, x] = ROCK[5 + (x * 7 % 5 > 2)]; im[b + 2:b + 4, x] = ROCK[3]
            if n2[int(yc), x] > .62: im[b + 4:b + 6, x] = ROCK[1]
        for k, x in enumerate(range(x0 + 4, x1 - 4, st)):    # one socket for every stone that was pulled
            for r_ in ((0,) if th < 13 else (-3, 3)):
                X = x + (4 if r_ > 0 else 0); y = arc(X, yc) + r_; hh = th * (.72 + .28 * np.sin(X * .061 + yc))
                if hh < (6.5 if not r_ else 11) or (yc > 195 and 350 < X < 452) or not (0 <= X < W): continue
                y = int(round(y)); p.r([30, 36, 62], X, y - 2, 4, 4); p.r([58, 72, 108], X, y - 2, 1, 3); p.r((4, 4, 9), X + 1, y - 1, 2, 3); S.append([int(X + 2), y])
    m = wall.copy(); f = .92                                  # the miners' galleries: planks on struts, ladders between, a lamp hook every few yards
    for yc, x0, x1, gaps in [(112, 236, 566, ((356, 452),)), (186, 210, 592, ((344, 458),))]:
        for x in range(x0, x1):
            if any(a < x < b for a, b in gaps): continue
            y = arc(x, yc); rect(im, m, WOOD[6 if x % 11 else 3], x, y, 1, 1); rect(im, m, WOOD[4 if x % 11 else 1], x, y + 1, 1, 2); rect(im, m, WOOD[1], x, y + 3, 1, 2); q = im[int(y) + 5:int(y) + 9, x]; q[:] = (q * .5).astype(np.uint8)
            if x % 37 == 5:
                for k in range(15): rect(im, m, WOOD[3], x - k * .55, y + 4 + (15 - k) * .0 + k, 2, 1); 
                rect(im, m, WOOD[5], x, y - 11, 1, 11); rect(im, m, WOOD[2], x + 1, y - 11, 1, 11)
            if x % 37 not in (5, 6): (x % 2) and rect(im, m, WOOD[3], x, y - 8 + 1.5 * np.sin((x % 37 - 5) / 37 * 3.14), 1, 1)
    for x, a, b in [(262, 112, 186), (532, 112, 186), (228, 186, 262), (574, 186, 262), (318, 66, 112), (488, 66, 112)]: ladder(im, m, x, arc(x, a) - 6 if a != 66 else arc(x, 66), arc(x, b) if b < 260 else 262, .95)
    for x, y1, k in ((292, 148, 1.4), (508, 128, 1.2)):       # ore buckets, still up there on their chains
        for y in range(48, y1): rect(im, m, IRON[4 if y % 3 else 1], x, y, 1)
        rect(im, m, IRON[0], x - 5 * k, y1, 10 * k + 1, 9 * k); rect(im, m, IRON[2], x - 5 * k + 1, y1 + 1, 10 * k - 1, 8 * k - 1); rect(im, m, IRON[4], x - 5 * k, y1, 10 * k + 1, 1); rect(im, m, IRON[3], x - 5 * k + 1, y1 + 2, 2, 6 * k)
    hx_, hy_, rx, ry = HOLE; d = np.hypot((XX - hx_) / rx, (YY - hy_) / ry) + (n2 - .5) * .5   # the crack in the roof, and the dark roots of the thing that hangs over it
    S[:] = [q for q in S if rng.random() > .14]
    im[d < 1] = (3, 3, 7); e = (d >= 1) & (d < 1.16); im[e] = ROCK[5]; im[e & (YY < hy_)] = ROCK[1]; info['hole'] = list(HOLE); info['sock'] = S
FL_ = (YY > 207)
def extra(p, rng, info):
    im = p.a
    for x, y in [(300, 292), (470, 420), (560, 288), (226, 414)]: tool(p, x, y)
    for x, y in [(244, 290), (520, 300), (352, 424)]: helmet(p, x, y)
    for cx, cy, w, h in [(206, 272, 52, 26), (596, 270, 46, 22), (208, 436, 40, 18), (594, 440, 44, 20), (330, 264, 26, 10), (474, 264, 28, 11)]:   # spoil heaps, everything that wasn't light
        p.shade(cx - w * .6, cy - 1, w * 1.25, 6, .5)
        for k in range(int(w * h / 13)): u = rng.normal(0, .36); t = rng.random() ** .7; X, Y_ = cx + u * w * (.35 + .65 * t), cy - h * (1 - t) * max(.1, 1 - abs(u) * 1.1); stone(p, rng, int(X), int(Y_), rng.integers(4, 10), rng.integers(3, 7), 2.6)
    m_ = np.clip((YY - 218) / 44, 0, 1); q = (np.abs(XX - 400) < 25) & (YY < 262) & FL_ ; im[q] = (im[q] * (np.floor(m_ * 8 + DITH) / 8)[q][:, None]).astype(np.uint8)   # the way on goes off into the dark
_r = np.random.default_rng(9); _n = noise(_r, 16, 10) - .5
DOME = ((np.abs(XX - 400) / (210 + _n * 14)) ** 3 + (np.clip(262 - YY, 0, 999) / (246 + _n * 22)) ** 3 < 1) & (YY < 262)
i = room('boss', 211, RECTS, [[(400, 520), (400, 400), (400, 300), (400, 214)], [(400, 480), (400, 408), (300, 358), (208, 358)], [(400, 470), (400, 392), (504, 340), (594, 340)]], [[262, 352, 17, 'cart'], [540, 338, 17, 'cart'], [330, 414, 17, 'cart'], [588, 404, 6, 'prop'], [212, 300, 6, 'prop']], tun=[353, 204], WH=78, deco=deco, extra=extra, join=True, dome=DOME)
# ---- after. Daylight, and what it finds -------------------------------------------------------------------------------------------------
def day(lit, out):
 B = np.asarray(Image.open(D + 'boss-base.png').convert('RGB')).astype(float); rng = np.random.default_rng(3); hx_, hy_, rx, ry = HOLE
 S = np.array(i['sock'], float) if lit else np.zeros((0, 2)); gl = np.zeros((H, W)); near = B.max(2) > 12
 for x, y in S:
     y0, y1, x0, x1 = int(max(0, y - 16)), int(y + 17), int(max(0, x - 16)), int(min(W, x + 17)); gl[y0:y1, x0:x1] += np.exp(-((XX[y0:y1, x0:x1] - x) ** 2 + (YY[y0:y1, x0:x1] - y) ** 2) / 60)
 far = np.asarray(Image.fromarray(np.clip(gl * 60, 0, 255).astype(np.uint8)).resize((80, 56), 2).resize((W, H), 2)).astype(float) / 255 * np.clip(1.5 - (YY - 200) / 200, .15, 1)
 t = np.clip((YY - hy_) / (352 - hy_), 0, 1.25); cx = hx_ + (396 - hx_) * t; hw = 26 + 104 * t; u = (XX - cx) / hw; beam = np.clip(1 - np.abs(u) ** 2.2, 0, 1) * (YY > hy_) * np.where(t < 1, 1, np.sqrt(np.clip(1 - ((t - 1) / .22) ** 2, 0, 1)))
 rays = .72 + .28 * np.sin(u * 9 + 1) * np.sin(u * 4.3); pool = np.clip(1.25 - np.hypot((XX - 396) / 128, (YY - 350) / 64), 0, 1); amb = .95 + .5 * np.clip(1 - np.hypot((XX - 400) / 330, (YY - 300) / 230), 0, 1)
 L = np.stack([amb * .98 + pool * 2.1 + gl * 1.6 + far * 1.5, amb * 1.02 + pool * 1.95 + gl * 1.05 + far * .85, amb * 1.12 + pool * 1.45 + gl * .25], -1); V = B * L
 def tuft(x, y, h, k):                                       # fern and grass, wherever the light lands
     for a in range(5 + h // 2):
         an = rng.normal(0, .8); 
         for q in range(h): X, Y_ = int(x + np.sin(an) * q * .9 + np.sin(an) * q * q * .03), int(y - q * np.cos(an) + q * q * .035); c = [(34, 74, 48), (58, 112, 56), (104, 160, 70), (176, 208, 104)][min(3, int(q / h * 3 + (an < 0) * .9))]; (0 <= X < W and 0 <= Y_ < H) and V.__setitem__((Y_, X), np.array(c) * k)
 sp = sorted([(rng.normal(396, 74), rng.normal(352, 34)) for _ in range(120)], key=lambda q: q[1])
 for x, y in sp:
     if abs(x - 400) < 15 or not (268 < y < 432) or pool[int(y), int(x)] < .3 or any(np.hypot(x - o[0], y - o[1]) < 24 for o in [(262, 352), (540, 338), (330, 414)]): continue
     V[int(y):int(y) + 2, int(x) - 4:int(x) + 5] *= .55; tuft(x, y, int(rng.integers(4, 9)), .75 + pool[int(y), int(x)] * .5)
     if rng.random() < .5: fx, fy = int(x + rng.integers(-4, 5)), int(y - rng.integers(4, 9)); V[fy - 1:fy + 1, fx:fx + 2] = [(255, 236, 170), (240, 244, 255), (255, 206, 120)][rng.integers(0, 3)]
 for x0, y0, n in [(382, 50, 96), (392, 54, 60), (420, 54, 120), (430, 50, 74), (372, 46, 44), (440, 45, 36)]:   # green things hang down through the crack
     x = x0
     for q in range(n):
         x += rng.normal(0, .35); Y_ = y0 + q; V[Y_, int(x)] = (70, 96, 56)
         if q % 4 == 0: s = 1 if (q // 4) % 2 else -1; c = np.array([(76, 128, 62), (128, 172, 78)][rng.integers(0, 2)]); V[Y_:Y_ + 2, int(x) + s:int(x) + s + (2 if s > 0 else 1)] = c; V[Y_ + 1, int(x) + 2 * s] = c * 1.15
 d = np.hypot((XX - hx_) / rx, (YY - hy_) / ry); m = (B.max(2) < 9) & (d < 1.2); q_ = np.clip((YY - (hy_ - ry)) / (2 * ry), 0, 1); sky = np.stack([112 + 118 * q_, 172 + 62 * q_, 218 + 20 * q_], -1)
 cl = noise(np.random.default_rng(4), 11, 5) + q_ * .35; sky[cl > .74] = (244, 248, 250); V[m] = sky[m]
 up = m & ~np.roll(m, 1, 0)                                   # the roof has a thickness: you see the underside of its broken lip, and roots
 for yy, xx in np.argwhere(up):
     n = 3 + int(3 * (.5 + .5 * np.sin(xx * .9)) + 2 * (.5 + .5 * np.sin(xx * .37)));
     for k in range(n): m[yy + k, xx] and V.__setitem__((yy + k, xx), np.array([(26, 28, 46), (52, 54, 76), (92, 92, 104), (150, 142, 128)][min(3, int(k / n * 4))]))
 lo = m & ~np.roll(m, -1, 0)
 for yy, xx in np.argwhere(lo): n = 2 + int(2 * (.5 + .5 * np.sin(xx * .7 + 1))); V[yy - n:yy + 1, xx] = (150, 146, 136); V[yy - n, xx] = (250, 240, 206)
 for x0 in (384, 391, 399, 411, 419, 425):
     x = float(x0); y0 = int(np.argwhere(m[:, x0])[0][0]) if m[:, x0].any() else 30
     for q in range(int(rng.integers(12, 30))): x += rng.normal(0, .5); V[y0 + q, int(x)] = (46, 32, 30); q < 10 and V.__setitem__((y0 + q, int(x) + 1), (94, 70, 54))
 w = (B[..., 2] > B[..., 0] * 1.75) & (B[..., 2] > 24) & (YY > 268) & (YY < 430) & (np.abs(XX - 400) < 170) & (B[..., 2] < 90) & near      # still water, with the sky in it
 wn = sum(np.roll(np.roll(w, a, 0), b, 1).astype(int) for a in (-1, 0, 1) for b in (-1, 0, 1)); w &= wn > 6; V[w] = V[w] * .4 + np.array([92, 142, 176])
 for x, y in S.astype(int):                                   # every stone back where it was pulled from: a leaning shard, no two the same
     h, w_, le = int(rng.choice([3, 4, 5, 6, 8, 11], p=[.2, .24, .22, .16, .11, .07])), int(rng.integers(1, 4)), rng.uniform(-.5, .5); G_ = np.exp(-(XX[y - 5:y + 6, x - 6:x + 7] - x) ** 2 / 9 - (YY[y - 5:y + 6, x - 6:x + 7] - y) ** 2 / 9)[..., None]; V[y - 5:y + 6, x - 6:x + 7] = V[y - 5:y + 6, x - 6:x + 7] * (1 - G_) + np.array([196, 112, 34]) * G_
     for q in range(h):
         k = q / h; X = x + le * (q - h / 2) * .7; ww = max(1, int(round(w_ * (1 - max(0, k - .45) * 1.5)))); Y_ = y + h // 2 - q; X0 = int(round(X - ww / 2)); V[Y_, X0 - 1] = (150, 82, 24); V[Y_, X0 + ww] = (176, 98, 30)
         for z in range(ww): V[Y_, X0 + z] = [(255, 246, 200), (255, 214, 112), (238, 158, 58)][min(2, z + (k < .25))]
 a = beam * (1 - .55 * np.clip(t, 0, 1)) * rays * .95; a = np.floor(a * 14 + DITH) / 14; V = V * (1 - a[..., None] * .5) + np.array([255, 240, 200]) * a[..., None] * .62
 for _ in range(170): y = rng.uniform(70, 350); tt = (y - hy_) / (352 - hy_); x = hx_ + (396 - hx_) * tt + rng.uniform(-1, 1) * (20 + 84 * tt); V[int(y), int(x)] = (255, 250, 226)
 o = np.zeros((H, W, 4), np.uint8); o[..., :3] = np.clip(V, 0, 255); o[..., 3] = np.where(near | m | DOME, 255, 0); Image.fromarray(o).save(D + out)
day(True, 'boss-day.png'); day(False, 'boss-dawn.png'); print(len(i['sock']))
