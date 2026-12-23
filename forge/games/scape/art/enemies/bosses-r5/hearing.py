#!/usr/bin/env python3
"""Scape D2 HEARING boss, round 5: THE GREAT SHADOW, four ideas.
It is not a body: it is a shape the dark takes in one room, the hall where the mine's richest light seam was. So each idea is drawn
into that hall (native 200 x 128). Colours of the shadow: #050509 and, rarely, #f2f4ff. Three views: dark, flare, lit (designer only).
Run: python3 hearing.py -> great-shadow-{name}-{view}.png beside this file (or in $OUT)."""
import os, sys, math, random, importlib.util
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
OUT = os.environ.get('OUT', HERE)
_a = sys.argv[:]; sys.argv = [_a[0]]
_s = importlib.util.spec_from_file_location('r4s', HERE + '../hearing-r4/shadows.py'); S4 = importlib.util.module_from_spec(_s); _s.loader.exec_module(S4)
sys.argv = _a
R3 = S4.R3; G, SH, WH, hx = R3.G, R3.SH, R3.WH, R3.hx
BOY, RANGER = R3.BOY, R3.RANGER
LAN = Image.open(HERE + '../hearing-r2/skull-flame-lantern-idle0.png').convert('RGBA'); LAN = LAN.crop(LAN.getbbox())
W, H, WALL = 200, 128, 74                                          # wall meets floor at y = WALL
SEAMX = 104
ROCK = [hx(c) for c in ('0a1416', '10282a', '17403f', '1f5a56', '2f7d73', '58b3a0')]   # one teal light, five steps


# ================================================================ the hall, as brightness 0..5 per pixel
def hall():
    """a mined-out cave: raw rock in rough facets, timber holding it up, and the long socket where the light seam was dug away"""
    r = random.Random(4); v = [[0] * W for _ in range(H)]
    pts = [(gx * 17 + r.uniform(0, 15), gy * 12 + r.uniform(-2, 10), r.choice((0, 0, 1, -1))) for gx in range(-1, 13) for gy in range(-1, 7)]
    foot = lambda x: WALL + 2.2 * math.sin(x * .09) + 1.6 * math.sin(x * .37)
    for y in range(H):
        for x in range(W):
            if y < foot(x):
                D = sorted(((math.hypot(x - a, (y - c) * 1.35), a, c, t) for a, c, t in pts))[:2]
                (d1, a, c, t), (d2, *_) = D; n = (a - x) * .55 + (c - y) * 1.1        # each lump of rock: lit from above, falling away below
                b = 2 + (n > 3) + (n > 8) - (n < -4) + (t if abs(n) < 6 else 0)
                if d2 - d1 < 1.3: b = 1 if n < 2 else 2
                b = max(0 if d2 - d1 < 1.3 and n < -3 else 1, b)
            elif y < foot(x) + 3: b = 1
            else:                                                  # trodden dirt
                b = 3 if (x * 13 + y * 7) % 31 else 2
                if (x // 3 * 7 + y * 5) % 43 == 0: b = 4
            v[y][x] = b
    for k in range(16):                                            # loose rock along the foot of the wall
        cx, cy, q = r.randrange(4, W - 4), WALL + 4 + r.randrange(5), r.uniform(2, 5)
        for y in range(int(cy - q), int(cy + 2)):
            for x in range(int(cx - q * 1.3), int(cx + q * 1.3) + 1):
                if 0 <= x < W and ((x - cx) / q / 1.3) ** 2 + ((y - cy) / q) ** 2 <= 1: v[y][x] = 4 if y - cy < -q * .45 else 2 if x > cx + q * .4 else 3
    for x in range(W):                                             # the emptied seam: a slanting socket, stubs of broken crystal still in it
        m = 50 - x * .17 + 3 * math.sin(x * .13); h = 4.5 + 2 * math.sin(x * .21)
        for y in range(int(m - h), int(m + h)): v[y][x] = 0 if y > m - h + 1 else 1
        v[int(m + h)][x] = 4
    for x0 in list(range(5, 78, 9)) + list(range(134, 196, 8)):
        m = 50 - x0 * .17 + 3 * math.sin(x0 * .13) + 4; n = r.randint(3, 7); ln = r.uniform(-.4, .4)
        for j in range(n):
            v[int(m - j)][min(W - 2, int(x0 + ln * j))] = 5; v[int(m - j)][min(W - 1, int(x0 + ln * j) + 1)] = 3
            if j < n - 2: v[int(m - j)][max(0, int(x0 + ln * j) - 1)] = 4
    for k in range(38):                                            # pebbles
        x, y = r.randrange(2, W - 3), r.randrange(WALL + 6, H - 2); v[y][x] = v[y][x + 1] = 5; v[y + 1][x] = v[y + 1][x + 1] = 1
    def timber(x0, y0, x1, y1, w):                                  # rough logs: round, knotted, not quite straight
        n = int(max(abs(x1 - x0), abs(y1 - y0))); flat = abs(x1 - x0) > abs(y1 - y0)
        for i in range(n + 1):
            x = x0 + (x1 - x0) * i / n; y = y0 + (y1 - y0) * i / n; o = math.sin(i * .15) * .7
            for k in range(-w, w + 1):
                X, Y = (int(x), int(y + k + o)) if flat else (int(x + k + o), int(y))
                if 0 <= X < W and 0 <= Y < H: v[Y][X] = 0 if abs(k) == w else 5 if k == -w + 1 and i % 11 else 4 if k < 0 else 3 if k < w - 1 else 2
                if (i * 7) % 29 == 0 and k == 0 and 0 <= X < W and 0 <= Y < H: v[Y][X] = 1
    for x0, x1 in ((20, 23), (182, 179)): timber(x0, 12, x1, WALL + 6, 4)
    timber(38, 14, 24, 34, 2); timber(164, 14, 178, 34, 2); timber(0, 9, W - 1, 11, 4)
    for y in range(WALL, H):                                       # cart rails running in under it
        for c in (-13, 13):
            x = int(150 + c + (y - WALL) * (.25 if c > 0 else -.05)); v[y][x] = 5; v[y][x + 1] = 1
        if y % 6 == 0:
            for x in range(int(134 - (y - WALL) * .05), int(168 + (y - WALL) * .25)): v[y][min(W - 1, x)] = 1
    return v


HALL = hall()


# ================================================================ 1. THE SEAM. they took the light out of the wall, and this is what was behind it
def seam(g):
    """the whole wall is the face. the emptied seam is its mouth, standing on end, roof to floor. the teeth are the rock itself"""
    r = random.Random(8); c = lambda y: SEAMX + 6 * math.sin(y * .075 + .6) + 2.4 * math.sin(y * .29)
    HT = WALL + 14; half = lambda y: 4 + 23 * math.sin(math.pi * min(1, max(0, (y + 6) / (HT + 10)))) ** 1.25
    for y in range(HT):
        for x in range(int(c(y) - half(y)), int(c(y) + half(y)) + 1): g.px(x, y)
    y = 5; k = 0
    while y < HT - 8:                                              # broken rock from both sides, out of step, never quite meeting
        side = 1 if k % 2 else -1; n = half(y) * (.62, .9, .5, .78, .7)[k % 5]; th = (6, 8, 5, 7, 6)[k % 5]
        for j in range(int(n)):
            w = th / 2 * (1 - (j / n) ** 1.5) + .4
            for d in range(int(-w), int(w) + 1): g.off(c(y) + side * (half(y) - j + 1), y + d + j * .12 * side)
        y += (5, 6, 5, 7, 5)[k % 5]; k += 1
    def crack(x, y, a, n):                                         # the split reaches out: thick where it leaves, straight runs, hard corners, gone to a point
        N = n; q = 0
        while n > 0:
            if q <= 0: a += r.choice((-.7, -.45, .45, .7)); q = r.randint(5, 9)
            x += math.cos(a); y += math.sin(a) * .8; w = 3.2 * (n / N) ** 1.3; q -= 1; n -= 1
            if w > .8: g.ell(x, y, max(.8, w / 2 + .3), max(.8, w / 2))
    for x, y, a, n in ((92, 12, 3.3, 34), (116, 10, -.1, 34), (92, 66, 3.0, 30), (120, 66, .1, 30)): crack(x, y, a, n)
    for side in (-1, 1):                                           # two places where the rock has sunk in. under each brow, one slit
        ex, ey = SEAMX + side * 45, 34 + (side > 0) * 3
        for dx in range(-17, 18):
            u = dx / 17; top = -5 - 5 * (1 - u * u) + side * u * -4 + r.choice((-3, -1, 0, 0, 1, 2)) - 2 * math.sin(dx * .9); bot = 9 * (1 - u * u) ** .8 + side * u * -2 + r.choice((-3, -1, 0, 1, 3)) + 1.6 * math.sin(dx * 1.3)
            for dy in range(int(top), int(bot) + 1): g.px(ex + dx, ey + dy)
        for i in range(2):
            x = ex - 5 + i * 9; 
            for k in range(r.randint(5, 17)): g.px(x + math.sin(k * .4), ey + 7 + k); k < 5 and g.px(x + 1 + math.sin(k * .4), ey + 7 + k)
        for k in range(11): g.px(ex - side * (5 - k), ey + 1 - k * .35, WH); 2 < k < 9 and g.px(ex - side * (5 - k), ey + 2 - k * .35, WH)
    g.puddle(SEAMX, 90, 38, 3, ry=5)


# ================================================================ 2. THE ROOM. you are not in the room with it. you are in it
def room(g):
    r = random.Random(3)
    for y in range(H):
        for x in range(W):
            # the only floor left is the inside of a mouth: a wide lip curve above, a flat jaw below
            u = (x - 100) / 86
            if abs(u) >= 1: g.px(x, y); continue
            up = 40 + 26 * u * u + 26 * abs(u) ** 9 - 5 * math.cos(u * 9) * (1 - u * u); lo = 121 - 22 * u ** 4 - 14 * abs(u) ** 12
            if y < up or y > lo: g.px(x, y)
    def tooth(x, y, n, w, lean, up, snap):                         # wide, blunt, worn; some snapped off
        for j in range(int(n)):
            t = j / n; ww = w * (1 - .25 * t) if snap else w * math.sqrt(max(0, 1 - max(0, (t - .55) / .46) ** 2)) * (1 - .12 * t)
            jag = r.uniform(-1.5, 1.5) if snap and j > n - 4 else 0
            for k in range(int(-ww + (jag > 0) * jag), int(ww + 1 + (jag < 0) * jag)): g.px(x + k + lean * j, y + (j if up else -j))
    x = 20; i = 0
    for w, n, ln, snap in ((5, 20, .1, 0), (8, 29, .05, 0), (4, 24, -.12, 0), (7, 13, 0, 1), (9, 36, .06, 0), (6, 30, -.1, 0), (10, 40, 0, 0), (5, 19, .15, 1), (8, 37, -.05, 0), (6, 27, .1, 0), (4, 31, -.16, 0), (9, 24, 0, 0), (5, 11, 0, 1), (7, 20, -.1, 0)):
        x += w; u = (x - 100) / 86; tooth(x, 34 + 26 * u * u, n * (1 - .2 * u * u) + 2, w - .6, ln, True, snap); x += w + (0, 2, 1, 5, 0, 1)[i % 6]; i += 1
    x = 28; i = 0
    for w, n, ln, snap in ((6, 9, 0, 0), (4, 14, .1, 0), (8, 11, 0, 0), (5, 18, -.1, 0), (7, 8, 0, 1), (9, 15, .05, 0), (4, 11, .2, 0), (8, 18, -.08, 0), (6, 7, 0, 1), (7, 15, .1, 0), (5, 11, 0, 0), (6, 13, -.1, 0)):
        x += w; u = (x - 100) / 86; tooth(x, 123 - 22 * u ** 4, n, w - .6, ln, False, snap); x += w + (1, 0, 3, 0, 2)[i % 5]; i += 1
    for k in range(24):                                            # high above, where the roof should be, one eye is nearly shut. there is only ever one
        y = 20 - 3.2 * math.sin(math.pi * k / 23); g.px(118 + k, y, WH); 5 < k < 18 and g.px(118 + k, y + 1, WH)


# ================================================================ 3. THE HANGING ONE. it is hanging by the seams in the roof, head down
def hanging(g):
    r = random.Random(6); cx, cy = 106, 58
    for i in range(15):                                            # what holds it: a rope of dark from each crack above, twisting into one neck
        x0 = cx - 46 + i * 6.8 + r.uniform(-3, 3); tx = cx + (i - 7) * 1.5; ty = 30
        for k in range(61):
            t = k / 60; x = x0 + (tx - x0) * (1 - (1 - t) ** 2.2) + math.sin(t * 7 + i) * .8; g.ell(x, t * ty, 2.6 * (1 - t) ** 3 + 1.3, 1.4)
        if i % 3 == 0:
            for k in range(r.randint(8, 24)): g.px(x0 + 5 + math.sin(k * .3), k); g.px(x0 + 6 + math.sin(k * .3), k)
    for y in range(24, 91):                                        # an upside-down head: thin jaw above, the great round skull below
        t = (y - 24) / 66; w = 9 + 21 * math.sin(math.pi * min(1, t * .74 + .02)) ** 1.3 if t < .68 else 30 * math.sqrt(max(0, 1 - ((t - .66) / .345) ** 2))
        a, b = (w + r.choice((0, 0, 1, 2.5)) + math.sin(y * .21 + q) * 2.2 for q in (0, 2)); a, b = a * .93, b * .93
        for x in range(int(cx - a), int(cx + b) + 1): g.px(x, y)
    for side in (-1, 1):                                           # hair falls past the jaw and over the face from both sides: there is no clean edge to it
        for i in range(17):
            y0 = 30 + i * 3.1; t = (y0 - 24) / 66; x0 = cx + side * (9 + 20 * math.sin(math.pi * min(1, t * .74 + .02)) ** 1.3); n = r.randint(16, 40)
            for k in range(n):
                x = x0 + side * (3.5 * math.sin(min(1.6, k * .11)) + math.sin(k * .3 + i) * .8); g.px(x, y0 + k); k < n * .6 and g.px(x - side, y0 + k)
    for i in range(27):                                            # its hair hangs to the floor and lies there
        x0 = cx - 27 + i * 2.1; y0 = 66 + 22 * math.sqrt(max(0, 1 - ((x0 - cx) / 29) ** 2)); n = int(112 + r.uniform(-9, 7) - y0) - int(abs(i - 13) * .9); sw = r.uniform(-.14, .14)
        for k in range(n):
            w = 1.5 if k < n * .45 else 1
            x = x0 + math.sin(k * .16 + i * .9) * 1.3 + sw * k
            for d in range(int(w + .5)): g.px(x + d, y0 + k)
        if y0 + n > 108:
            for k in range(r.randint(3, 10)): g.px(x0 + sw * n + (k if i > 13 else -k), y0 + n + k * .15)
    for d in range(-15, 16):                                       # grin above
        a = abs(d) / 15; y = 41 + 9 * a ** 2; g.px(cx + d, y, WH)
        n = 0 if a > .9 else (4, 0, 6, 3, 0, 5)[(d + 30) % 6]
        for j in range(1, n + 1): g.px(cx + d, y + j * (1 if j else 0), WH)
    for side in (-1, 1):                                           # eyes below it, slits, wide apart
        for k in range(9): g.px(cx + side * (8 + k), 68 + k * .5, WH); 1 < k < 7 and g.px(cx + side * (8 + k), 67 + k * .5, WH)


# ================================================================ 4. THE CROWD. every small shadow in the mine, stood together
def person(g, x, y, s, r):
    """one small shadow from the shoulders up: head, neck, slope of the shoulders. no two the same"""
    tilt = r.uniform(-1.8, 1.4) * s; hw, hh = r.uniform(2.3, 3.2) * s, r.uniform(2.9, 4) * s; g.ell(x + tilt, y, hw, hh)
    kind = r.randrange(5)                                          # a hat, long hair, a hood, or bare
    if kind == 0: g.ell(x + tilt, y - hh * .5, hw * 1.7, 1.3); g.ell(x + tilt, y - hh * .9, hw * .9, hh * .5)
    elif kind == 1: [g.ell(x + tilt + q * hw * .8, y + hh * .7, 1.3 * s, hh) for q in (-1, 1)]
    elif kind == 2: g.ell(x + tilt - hw * .3, y - hh * .5, hw * .8, hh * .9); g.ell(x + tilt * .6, y + 4 * s, 1.8 * s, 3.4 * s)
    g.ell(x, y + 7 * s, 5 * s, 3.4 * s)
    for k in range(int(9 * s)): 
        for d in range(int(-4.6 * s), int(4.6 * s) + 1): g.px(x + d, y + 7 * s + k)


def crowd(g):
    r = random.Random(12); cx = 102
    # together they have the outline of ONE thing: a head and shoulders, leaning over you
    top = lambda x: (16 + ((x - cx) / 27) ** 2 * 18) if abs(x - cx) < 35 else (50 + (abs(x - cx) - 35) * .5 + 7 * ((abs(x - cx) - 35) / 50) ** 2)
    x = 20
    while x < 186:                                                 # the edge of it is people: heads you can count
        s = r.uniform(1.25, 1.8); person(g, x, top(x) + r.uniform(-6, 3), s, r); x += (6.4 if abs(x - cx) < 36 else 9.2) * s
    for x in range(20, 186):
        for y in range(int(top(x) + 13), 96): g.px(x, y)
    x = 14
    while x < 192:                                                 # the front row stands a little apart: a crack of light between one person and the next
        s = r.uniform(1.3, 2.2); w = 3.9 * s; lean = r.uniform(-.12, .12); n = 20 + r.randint(-5, 4)
        for k in range(n):
            ww = w * (1.12 - .42 * k / n) if k < n - 2 else w * .5
            for d in range(int(-ww), int(ww) + 1): g.px(x + d + lean * k, 90 + k)
        x += r.uniform(3.4, 4.6) * s * 1.7
    # all their eyes are shut but three pairs, nowhere near each other, and all of them are looking at where you made the noise
    for x, y, n in ((cx - 9, 27, 1), (cx + 38, 62, 2), (cx - 30, 74, 1)):
        for d in (0, 5):
            for k in range(3): g.px(x + d + k, y + (k == 0), WH)
            if n > 1: g.px(x + d, y + 2, WH); g.px(x + d + 1, y + 1, WH)


IDEAS = {'seam': seam, 'room': room, 'hanging': hanging, 'crowd': crowd}
# flare: (x, y, rx, ry, where the lantern skull is); eyes that show in the flare view; one ripple on the floor where the sound came from
FLARE = {'seam': (136, 56, 40, 40, (150, 96)), 'room': (62, 82, 42, 40, (60, 96)), 'hanging': (122, 60, 46, 46, (150, 98)), 'crowd': (148, 56, 44, 42, (182, 112))}
SPOT = {'seam': (34, 122), 'room': (92, 112), 'hanging': (40, 122), 'crowd': (36, 127)}
RIPPLE = {'seam': (104, 92), 'room': (150, 84), 'hanging': (104, 116), 'crowd': (102, 110)}


def view(n, mode):
    g = G(W, H); IDEAS[n](g); body = {q for q, c in g.p.items() if c == SH}; wh = {q for q, c in g.p.items() if c == WH}
    im = Image.new('RGBA', (W, H), SH); px = im.load(); fx, fy, rx, ry, fl = FLARE[n]
    for y in range(H):
        for x in range(W):
            b = HALL[y][x]
            if mode == 'lit': k = b
            elif mode == 'flare':
                d = math.hypot((x - fx) / rx, (y - fy) / ry); lv = 1.25 - d + ((x + y) % 2) * .09; k = int(round(b * min(1.15, max(0, lv)))) if lv > 0 else -1
                k = min(5, k)
                if lv < .3 and k >= 0: k = 0 if (x + y) % 2 and (lv > .15 or x % 2) else -1
            else: k = -1
            if (x, y) in body or (x, y) in wh: k = -1
            if k >= 0: px[x, y] = ROCK[k]
    if mode == 'lit':
        for x, y in wh: px[x, y] = WH
    if mode == 'flare':                                            # an eye shows only if the light is right on it
        for x, y in wh:
            if math.hypot((x - fx) / rx, (y - fy) / ry) < .8: px[x, y] = WH
    if mode == 'dark':                                             # nothing but where a sound came from
        cx, cy = RIPPLE[n]
        for rr in (13, 24):
            for k in range(200):
                a = k * math.pi / 100; x, y = int(cx + rr * math.cos(a)), int(cy + rr * .34 * math.sin(a))
                if 0 <= x < W and 0 <= y < H and (k // 5) % 3: px[x, y] = ROCK[3 if rr < 20 else 2]
    bx, by = SPOT[n]
    for spr, x in ((BOY, bx - 10), (RANGER, bx + 8)):
        s = spr
        if mode != 'lit':                                          # the two of you, by what light there is
            s = spr.copy(); sp = s.load()
            for yy in range(s.height):
                for xx in range(s.width):
                    c = sp[xx, yy]
                    if c[3]:
                        d = math.hypot((x + xx - fx) / rx, (by - s.height + yy - fy) / ry); a = .34 if mode == 'dark' else max(.42, min(1, 1.35 - d))
                        sp[xx, yy] = tuple(int(c[i] * a + (5, 9, 14)[i] * (1 - a)) for i in range(3)) + (255,)
        im.alpha_composite(s, (x, by - s.height))
    if mode != 'dark': im.alpha_composite(LAN, (fl[0] - LAN.width // 2, fl[1] - LAN.height))
    return im


def tight(n):
    """the shadow alone, transparent, for the master sheet and the game"""
    g = G(W, H); IDEAS[n](g); return g.img()


if __name__ == '__main__':
    for n in IDEAS:
        if len(sys.argv) > 1 and n not in sys.argv[1:]: continue
        for m in ('dark', 'flare', 'lit'): view(n, m).save(f'{OUT}/great-shadow-{n}-{m}.png')
        tight(n).save(f'{OUT}/great-shadow-{n}.png')
