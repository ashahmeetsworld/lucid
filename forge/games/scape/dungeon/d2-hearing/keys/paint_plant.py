# The broken crossing: the tram road ran straight over the deep working here. The middle of it went down. Three stumps of rock still stand in it.
from minelib import *
RECTS = [[212, 196, 592, 440], [406, 440, 470, 522], [230, 100, 282, 200]]
CX, CY, RX, RY = 438, 262, 142, 60                       # the drop
STUMPS = [(360, 268), (438, 236), (516, 268)]
def deco(p, rng, info, n2, n3, FL):
    im = p.a; ang = np.arctan2((YY - CY) / RY, (XX - CX) / RX); d = np.hypot((XX - CX) / RX, (YY - CY) / RY)
    w = np.interp(ang, np.linspace(-np.pi, np.pi, 40), np.r_[(q := rng.random(39)), q[0]]) * .07 - .035 + (n3 - .5) * .05; inn = d < 1 + w
    im[(d < 1.05 + w) & ~inn] = (im[(d < 1.05 + w) & ~inn] * .55).astype(np.uint8)
    depth = np.zeros((H, W)); run = np.zeros(W)            # the far face drops away into nothing
    for y in range(H): run = np.where(inn[y], run + 1, 0); depth[y] = run
    f = rockface(rng, 13, 20, .4) - depth * .13; put(im, inn, ROCK, f); im[inn & (depth > 30)] = (3, 3, 7); m = inn & (depth <= 30) & (depth > 20) & ((XX + YY) % 2 == 0); im[m] = (3, 3, 7); im[inn & (depth == 1)] = ROCK[6]
    near = ~inn & np.roll(inn, 1, 0); im[near] = ROCK[5]; im[np.roll(near, 1, 0) & ~inn] = ROCK[4]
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
    for x, y, l in ((424, 206, 6), (452, 205, 9)): p.r(WOOD[1], x, y, 5, l + 3); p.r(WOOD[4], x, y, 3, l)
    for x, h in ((330, 5), (560, 7), (300, 6)): crystal(p, x, 178, h, True)
def extra(p, rng, info):
    tset(p, rng, 226, 278, 204)
    for x, y in [(560, 352), (318, 398)]: tool(p, x, y)
    for x, y in [(530, 402), (548, 408), (296, 352)]: helmet(p, x, y)       # nobody came back for these
i = room('plant', 131, RECTS, [[(438, 520), (438, 336)], [(256, 200), (256, 96)], [(330, 350), (290, 330), (262, 296), (256, 250), (256, 200)]], [[250, 380, 6, 'prop'], [566, 384, 6, 'prop'], [336, 416, 6, 'prop']], tun=[209, 146], WH=58, holes=[(CX, CY, RX, RY)], deco=deco, extra=extra)
print(i['holes'])
