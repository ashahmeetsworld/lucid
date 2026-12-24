# The singing cave: the miners broke through into something far older. Dripstone has grown down the back wall into pipes, like an organ
# nobody built. The rails stop at the breach. Under the pipes, a stepped shelf of flowstone with still water caught in every lip.
from minelib import *
CAL = np.array([hx(c) for c in ['#0c0d1a', '#181b30', '#2a3049', '#434c62', '#677078', '#939a8e', '#c4c4a8', '#ece6c8']], np.uint8)
RECTS = [[206, 266, 594, 430], [286, 226, 514, 266], [372, 430, 428, 520], [530, 120, 580, 266]]
PIPES = []
def pipe(im, rng, cx, w, y0, y1, tip, dim=0.):   # one column of dripstone: round, ringed where it grew, a drop of water at the end
    n = rng.random(400); wob = np.cumsum(rng.normal(0, .12, 400)); wob -= np.linspace(0, wob[-1], 400)
    for y in range(int(y0), int(y1)):
        t = (y1 - y) / max(1, tip); hw = w / 2 * (1 if t > 1 else max(.12, t ** .55)); c = cx + wob[y - int(y0)] * .8; ring = -.9 if n[(y - int(y0)) // 3] < .16 else (.5 if n[(y - int(y0)) // 3] > .86 else 0)
        for x in range(int(round(c - hw)), int(round(c + hw)) + 1):
            u = (x - c) / max(1., hw); l = 4.6 - (u + .38) ** 2 * 3.4 + ring - dim + (DITH[y % H, x % W] - .5) * .9
            if u > .82: l = .4
            if 0 <= x < W and 0 <= y < H: im[y, x] = CAL[int(np.clip(np.floor(l), 0, 7))]
def shelf(im, rng, cx, cy, rx, ry, h, pool):   # a lip of flowstone: pale rounded edge, fluted front, still water behind the edge
    for x in range(int(cx - rx - 2), int(cx + rx + 3)):
        u = (x - cx) / rx
        if abs(u) >= 1: continue
        e = cy + np.sqrt(1 - u * u) * ry + np.sin(x * .33) * 1.6 + np.sin(x * .13 + cx) * 1.8; b = cy - np.sqrt(1 - u * u) * ry * .8
        for y in range(int(b), int(e)): l = (2.4 + (y - b) / max(1, e - b) * 1.6 - u * .8 + (DITH[y, x] - .5)) if not pool else (.9 + (DITH[y, x] > .8) * .7); im[y, x] = CAL[int(np.clip(l, 0, 7))]
        for k in range(3): im[int(e) - 1 + k, x] = CAL[[7, 6, 5][k] if u < .3 else [6, 5, 4][k]]
        hh = h + np.sin(x * .8) * 1.5 + np.sin(x * .27) * 2
        for k in range(int(hh)): l = 4.2 - k * .34 - (1.5 if (x * 7 // 5) % 5 == 0 else 0) - u * .9 + (DITH[int(e) + 2 + k, x] - .5) * .6; im[int(e) + 2 + k, x] = CAL[int(np.clip(l, 0, 7))]
        for k in range(4): im[int(e) + 2 + int(hh) + k, x] = (im[int(e) + 2 + int(hh) + k, x] * [.4, .55, .7, .85][k]).astype(np.uint8)
def deco(p, rng, info, n2, n3, FL):
    im = p.a; G = []
    for k, cx in enumerate(range(262, 542, 11)):   # the back rank: thin, tall, going up into the dark
        d = abs(cx - 400) / 140; y1 = 214 - (1 - d) * 8 + rng.integers(-10, 8); pipe(im, rng, cx + rng.integers(-2, 3), rng.integers(9, 13), 146 - (1 - d ** 1.5) * 62 + rng.integers(0, 9), y1 + (12 if d > .75 else 0), 14, 1.5)
    front = [(284, 15, 118, 196), (304, 17, 104, 214), (326, 16, 92, 196), (349, 19, 78, 208), (374, 18, 64, 188), (400, 22, 54, 200), (426, 18, 62, 186), (451, 19, 80, 210), (474, 16, 94, 194), (496, 17, 106, 212), (515, 14, 122, 192)]
    for cx, w, y0, y1 in front: pipe(im, rng, cx, w, y0, y1, 26); PIPES.append([cx, y0 + 8, y1, w])
    lip = np.zeros(W) + 0.   # the roof comes down over their shoulders in one ragged brow of rock
    f = rockface(rng, 15, 9, .3); m = np.zeros((H, W), bool)
    for x in range(262, 540): d = abs(x - 400) / 140; yb = 58 + 62 * d ** 1.7 + n2[80, x] * 13 + n3[90, x] * 5; m[int(yb) - 26:int(yb), x] = True; im[int(yb):int(yb) + 9, x] = (im[int(yb):int(yb) + 9, x] * np.linspace(.35, .95, 9)[:, None]).astype(np.uint8)
    dn = m & ~np.roll(m, -3, 0); f = np.where(dn, f - 1.6, f); put(im, m, ROCK, f)
    info['pipes'] = PIPES
def extra(p, rng, info):
    im = p.a
    shelf(im, rng, 400, 236, 104, 24, 9, False); shelf(im, rng, 400, 232, 76, 16, 7, False)
    for cx, cy, rx, ry, h in [(318, 262, 26, 8, 6), (484, 264, 28, 8, 6), (352, 274, 22, 6, 5), (449, 275, 20, 6, 5)]: shelf(im, rng, cx, cy, rx, ry, h, True)
    for cx, cy, h, w in [(232, 286, 34, 15), (250, 292, 20, 11), (222, 300, 16, 10), (574, 408, 26, 13), (560, 416, 14, 9), (226, 414, 22, 12), (300, 238, 30, 13), (502, 240, 26, 12)]:   # standing stones, grown up from the drips
        p.shade(cx - w * .7, cy - 2, w * 1.9, 5, .5)
        for y in range(h): 
            t = y / h; hw = w / 2 * (.28 + .72 * t ** .7)
            for x in range(int(-hw), int(hw) + 1): u = x / hw; l = 5 - (u + .4) ** 2 * 3.2 - (1. if (y * 5 // 7) % 6 == 0 else 0) + (DITH[cy - h + y, cx + x] - .5); im[cy - h + y, cx + x] = CAL[int(np.clip(l, 0, 7))]
    for cx, cy, rx, ry in info['pw']:   # deep still water, black glass, pale rim
        for y in range(int(cy - ry) - 3, int(cy + ry) + 6):
            for x in range(int(cx - rx) - 4, int(cx + rx) + 5):
                d = np.hypot((x - cx) / rx, (y - cy) / ry) + np.sin(np.arctan2(y - cy, x - cx) * 5 + cx) * .045
                if d < .9: im[y, x] = [[6, 10, 22], [9, 17, 34], [14, 30, 52]][int(np.clip((y - cy) / ry * 1.1 + .9 + (DITH[y, x] - .5) * .8, 0, 2))]
                elif d < 1.02: im[y, x] = CAL[5 if y > cy else 2]
                elif d < 1.1: im[y, x] = CAL[3 if y > cy else 1]
    for i_ in range(7):   # seven runnels the water cut, one under each singer, all the way across the floor
        x1, y1, x0, y0 = 226 + i_ * 58, 432, 400 + (i_ - 3) * 15, 262; L_ = np.hypot(x1 - x0, y1 - y0)
        for d in np.arange(14, L_ - 2, .5):
            X = int(round(x0 + (x1 - x0) * d / L_ + round(np.sin(d * .06 + i_ * 1.7) * 2.2))); Y = int(round(y0 + (y1 - y0) * d / L_))
            if any(((X - a) / (c + 3)) ** 2 + ((Y - b) / (e_ + 3)) ** 2 < 1 for a, b, c, e_ in info['pw']) or im[Y, X].max() < 14: continue
            im[Y, X - 2] = CAL[3 if d % 11 > 3 else 2]; im[Y, X - 1:X + 2] = [CAL[0], CAL[1], CAL[0]]; im[Y, X + 2] = CAL[4 if d % 7 > 2 else 3]
            if int(d) % 23 < 3: im[Y, X] = [40, 78, 96]
    m_ = 1 - np.clip((262 - YY) / 90, 0, 1) * np.clip((36 - np.abs(XX - 555 - (n_ := (noise(rng, 9, 7) - .5) * 14))) / 12, 0, 1) * np.clip((YY - 96 + n_) / 40, 0, 1) * .82; m_ = np.where(YY < 262, m_, 1); im[:] = (im * np.floor(m_ * 9 + DITH)[..., None].clip(0, 9) / 9).astype(np.uint8)   # the way on goes off into the dark
    # the breach: broken boards, a frame the miners put up, and a cart that never went back
    for x, h in ((364, 26), (430, 34)): p.shade(x - 2, 446, 20, 5, .55); post(p, rng, x, 448 - h, 448, 8); sideface(p, x + 8, 448 - h, 448)   # what's left of the frame they put up
    plank(p, rng, 376, 436, 352, 446, 6); plank(p, rng, 420, 428, 446, 440, 6)
    for x, y in [(352, 440), (462, 440), (300, 420)]: tool(p, x, y)
    for x, y in [(338, 424), (446, 424), (498, 424)]: helmet(p, x, y)
    # small lights somebody left on the stone, long burnt out
    for x, y in [(330, 284), (470, 286), (290, 300), (512, 300), (380, 290), (424, 291)]: p.shade(x - 3, y, 8, 3, .6); p.r(WOOD[0], x - 2, y - 5, 5, 6); p.r(WOOD[6], x - 1, y - 4, 2, 4); p.r(WOOD[4], x + 1, y - 4, 1, 4); p.r((5, 5, 10), x, y - 6, 1, 2)
an = np.random.default_rng(5); DOME = (np.abs(XX - 400) / 152) ** 2.4 + (np.clip(236 - YY, 0, 999) / (204 + (noise(an, 14, 9) - .5) * 26)) ** 2.4 < 1; DOME &= YY < 240
PW = [(262, 340, 32, 17), (548, 338, 26, 14)]
def deco2(*a): a[2]['pw'] = PW; deco(*a)
i = room('choir', 211, RECTS, [[(400, 520), (400, 470), (397, 440)]], [[322, 404, 6, 'prop'], [512, 388, 6, 'prop'], [474, 414, 15, 'cart']], tun=[508, 202], WH=64, holes=[*PW, (400, 238, 92, 26)], deco=deco2, extra=extra, dome=DOME)
