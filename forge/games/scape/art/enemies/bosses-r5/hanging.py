#!/usr/bin/env python3
"""THE HANGING ONE, lift 1. Ashah's pick for the Hearing boss (24 Dec 4:02am).
What changed from the option: it hangs by loose ropes of dark with light between them, so it has no neck and no body; it tilts as it
swings; its edges are hair, never a line; the grin is wide and needle-thin; and it has a moment where it stops dead, because it heard you.
Drawn into the seam hall (200 x 128, hearing.py). Colours of the shadow: #050509 and, rarely, #f2f4ff.
Run: python3 hanging.py -> hanging-{pose}-{flare|lit|dark}.png and hanging-{pose}.png (shadow alone)."""
import os, math, random
from PIL import Image
import hearing as HR
G, SH, WH, W, H, WALL, ROCK, HALL = HR.G, HR.SH, HR.WH, HR.W, HR.H, HR.WALL, HR.ROCK, HR.HALL
OUT = os.environ.get('OUT', HR.HERE)
AX, AY = 104, -34                                                  # what it swings from, above the roof
# pose: (tilt in radians, how far it has come down, mouth 0..1, eyes 0..1, hair: 0 trailing .. 1 lifted)
POSES = {'hang0': (.03, 0, 0, .35, 0), 'hang1': (-.03, 1, 0, .35, 0), 'swingL': (.30, -3, .1, .5, .25), 'swingR': (-.30, -3, .1, .5, .25),
         'heard': (0, 3, .5, 1, .0), 'bite': (.13, 14, 1.75, 1, .8)}
CX, TOP = 104, 23                                         # the head at rest: jaw at TOP, crown at BOT


def pose(name):
    tilt, dn, mo, ey, lift = POSES[name]; st = 14 if name == 'bite' else 0; BOT = 93 + st        # the whole head comes long when it bites
    r = random.Random(17); g = G(W, H); ca, sa = math.cos(tilt), math.sin(tilt)
    def X(x, y):                                                   # rest space -> the room
        x, y = x - AX, y + dn - AY; return AX + x * ca - y * sa, AY + x * sa + y * ca
    # ropes of dark from the cracks in the roof. they stay put at the top and drag at the bottom; you can see between them
    for i in range(9):
        x0 = CX - 58 + i * 14.5 + r.uniform(-5, 5); tx, ty = X(CX + (i - 4) * 3.4, TOP + 11); bow = r.uniform(-5, 5)
        for k in range(91):
            t = k / 90; e = 1 - (1 - t) ** 2; x = x0 + (tx - x0) * e + math.sin(t * math.pi) * bow; y = -2 + (ty + 2) * t
            w = 2.4 * (1 - t) ** 2.5 + .75 + .5 * t; g.ell(x, y, w, w)
        for q in range(r.randint(0, 2)):                           # ends that hold nothing
            xx = x0 + r.uniform(-6, 6)
            for k in range(r.randint(6, 20)): g.px(xx + math.sin(k * .4 + i), k)
    # the head, upside down: long jaw, hollow cheeks, wide crown. drawn as spans in rest space
    def half(y):
        t = (y - TOP) / (BOT - TOP); j = 14 + 13 * min(1, max(0, (t - .1) / .5)) ** 1.4 - 2.6 * math.exp(-((t - .4) / .1) ** 2)
        return j * math.sqrt(max(0, 1 - max(0, (t - .62) / .39) ** 2)) * min(1, .55 + t * 5) + min(5, mo * 5) * math.exp(-((t - .3) / .2) ** 2)
    for q in range(TOP * 2, BOT * 2 + 1):
        y = q / 2; h = half(y)
        for k in range(int(-h * 2), int(h * 2) + 1): g.px(*X(CX + k / 2, y))
    # hair: from the crown to the floor, and off both sides of the face, so there is no outline anywhere
    def strand(x, y, n, out, w0):
        x, y = X(x, y); stop = 119 + r.uniform(-9, 5) + (st and 5); vx = out * .5 + sa * -1.2; ph = r.uniform(0, 6)
        for k in range(n):
            u = k / n; vx += (-vx) * .05; x += vx * (1 - u) + math.sin(k * .17 + ph) * .22 + lift * out * (1 - u) * .55; y += 1 - lift * .55 * (1 - u) * abs(out)
            if y > stop: break
            for d in range(2 if u < w0 else 1): g.px(x + d, y)
    for i in range(33):
        a = -1 + 2 * i / 32; y = TOP + (BOT - TOP) * (.62 + .36 * math.sqrt(max(0, 1 - a * a))); strand(CX + a * half(min(BOT - 6, y)) * .98, y - 2, int(r.uniform(16, 44)), a, .45)
    for side in (-1, 1):
        for i in range(22):
            y = TOP + 3 + i * 1.9; strand(CX + side * (half(y) - 1), y, int(r.uniform(9, 34)), side * .5, .35)
    for q in [q for q in g.p if q[1] > 100]:                       # near the floor it is only half there
        if name != 'bite' and r.random() < (q[1] - 104) / 60: del g.p[q]
    # the grin: needles. at rest a wide thin line with the points hooked past the cheeks; when it hears you the line opens
    L = 16
    def white(x, y):
        X_, Y_ = X(x, y); g.px(X_, Y_, WH)
    my = TOP + 17
    lip = lambda a: my - 5 * mo + 9 * a * a                        # the lip nearest the roof: the arch of the picked drawing
    gap = lambda a: 19 * mo * math.sqrt(max(0, 1 - a * a))
    def tooth(d, y, n, way):                                       # two wide, one at the point. never outlined
        x0, y0 = X(CX + d, y); x1, y1 = X(CX + d + .4, y + way * n); g.line(x0, y0, x0 + (x1 - x0) * .6, y0 + (y1 - y0) * .6, WH, 2); g.line(x0, y0, x1, y1, WH, 1)
    if mo > 1:                                                     # the bite: one long hole, needles all the way round it
        for i in range(26):
            a = 2 * math.pi * i / 26 + r.uniform(-.09, .09); n = (8, 5, 13, 6, 3, 11, 5, 9)[i % 8] * (.3 + .8 * abs(math.sin(a)) ** 1.5)
            if i in (4, 11, 14, 22): continue                      # some are gone
            c_, s_ = math.cos(a), math.sin(a)
            x0, y0 = X(CX + 15.5 * c_, TOP + 26 + 18 * s_); x1, y1 = X(CX + (15.5 - n * .8) * c_, TOP + 26 + (18 - n) * s_)
            g.line(x0, y0, x0 + (x1 - x0) * .6, y0 + (y1 - y0) * .6, WH, 2); g.line(x0, y0, x1, y1, WH, 1)
        L = 0
    for q in range(-L * 3, L * 3 + 1): L and white(CX + q / 3, lip(q / 3 / L))
    for i, d in enumerate(range(-L + 2, L, 3) if L else ()):
        a = d / L; n = (3, 5, 4, 6, 3, 6, 5, 4, 6, 3, 4)[i % 11] * (1 - .45 * a * a); tooth(d, lip(a) + 1, n * (1 - .3 * (0 < mo < .9) + .35 * (mo > .9)), 1)
        if mo > .2 and abs(a) < .9: tooth(d + 1.5, lip(a) + gap(a), (4, 3, 5, 3, 6, 4, 3, 5, 4, 3, 4)[i % 11] * (.5 if mo < .9 else 1.25) * (1 - .4 * a * a), -1)
    # the eyes: one is always wider than the other. closed to a hair until it hears you
    for side in (-1, 1):
        n = 11 if side > 0 else 9; e = ey * (1.25 if side > 0 else .8)
        for k in range(n * 2):
            u = k / 2 / n; x = CX + side * (6 + k / 2); y = TOP + 44 + st + 3.6 * u + (side < 0) * 1.2
            h = 2.7 * e * math.sin(math.pi * min(1, u * .9 + .08))
            for v in range(int(-h * 2), int(h * 2) + 1): white(x, y + v / 2)
        if ey > .8:                                                # a pin of black in each, looking straight at you
            x, y = X(CX + side * (11 if side > 0 else 10), TOP + 46 + st + (side < 0)); 
            for d in ((0, 0), (0, 1), (0, -1)): g.px(x + d[0], y + d[1], SH)
    return g


FL = {'hang0': (140, 74, 44, 44, (158, 100)), 'swingL': (58, 66, 34, 38, (46, 98)), 'swingR': (150, 54, 40, 46, (170, 98)), 'heard': (114, 58, 44, 46, (150, 98)), 'bite': (98, 66, 62, 58, (150, 104))}
SPOT = {'swingL': (150, 122), 'heard': (36, 122), 'bite': (34, 124), 'swingR': (36, 122), 'hang0': (36, 122)}


def frame(name, mode, g=None, fl=None, spot=None):
    """the same three views as the options board"""
    g = g or pose(name); key = '_' + name
    HR.IDEAS[key] = lambda c, g=g: c.p.update(g.p); HR.FLARE[key] = fl or FL[name]; HR.SPOT[key] = spot or SPOT.get(name, (36, 122)); HR.RIPPLE[key] = (int(AX - math.sin(POSES[name][0]) * 130), 114) if name in POSES else (100, 100)
    return HR.view(key, mode)


# ================================================================ phase 2: it lets go, and comes down over you
def inside(close, eye):
    """the option called THE ROOM, now plainly the same thing: same needle teeth, same hair, one same eye. close 0..1"""
    r = random.Random(5); g = G(W, H); cx = 100
    up = lambda u: 34 + 20 * close + 24 * u * u + 30 * abs(u) ** 9; lo = lambda u: 122 - 6 * close - 20 * u ** 4 - 16 * abs(u) ** 12
    for y in range(H):
        for x in range(W):
            u = (x - cx) / 90
            if abs(u) >= 1 or y < up(u) or y > lo(u): g.px(x, y)
    x = 14; i = 0
    while x < 188:                                                 # needles, long and close, like its grin seen from behind
        w = r.uniform(3.2, 6.4); n = r.choice((14, 22, 30, 38, 26, 34)) * (.8 + .25 * close); u = (x + w - cx) / 90; ln = r.uniform(-.09, .09)
        if abs(u) < 1:
            for j in range(int(n)):
                ww = w * (1 - (j / n) ** 1.6) + .3
                for k in range(int(-ww), int(ww) + 1): g.px(x + w + k + ln * j, up(u) - 2 + j)
        x += w * 2 + r.choice((-1, 0, 1, 3)); i += 1
    x = 20
    while x < 184:
        w = r.uniform(3, 5.6); n = r.choice((8, 12, 17, 22, 14)) * (.8 + .3 * close); u = (x + w - cx) / 90; ln = r.uniform(-.1, .1)
        if abs(u) < 1:
            for j in range(int(n)):
                ww = w * (1 - (j / n) ** 1.6) + .3
                for k in range(int(-ww), int(ww) + 1): g.px(x + w + k + ln * j, lo(u) + 2 - j)
        x += w * 2 + r.choice((-1, 0, 2, 4))
    for i in range(22):                                            # hair coming down through the gaps
        x = r.uniform(12, 188); u = (x - cx) / 90; y = up(u) if abs(u) < 1 else 50
        for k in range(r.randint(8, 46)): g.px(x + math.sin(k * .15 + i) * 1.4, y + k)
    n = 38
    for k in range(n * 2):                                         # its eye, from the inside, right above you. the same lopsided slit, much closer
        u = k / 2 / n; h = .5 + 5.2 * eye * math.sin(math.pi * u ** .8); x = cx - n / 2 + k / 2; y = 18 + 5 * (u - .4) - 2.5 * math.sin(math.pi * u)
        for v in range(int(-h), int(h * .8) + 1): g.px(x, y + v, WH)
    if eye > .5:
        g.ell(cx - 1, 18.5, 1.8, 2.3)                              # a pin, looking down
        for x, n in ((cx - 9, 40), (cx + 7, 46)):         # hair hangs across it
            for k in range(n): g.px(x + math.sin(k * .2 + x) * 1.2, 4 + k)
    return g


if __name__ == '__main__':
    for n in POSES:
        pose(n).img().save(f'{OUT}/hanging-{n}.png')
        for m in ('flare', 'lit'):
            if n in FL: frame(n, m).save(f'{OUT}/hanging-{n}-{m}.png')
    for n, c, e, fl in (('in0', 0, 0, (64, 84, 50, 42, (58, 100))), ('in1', 1, 0, (128, 88, 50, 42, (138, 104))), ('end', .35, 1, (100, 52, 66, 66, (126, 106)))):
        g = inside(c, e); g.img().save(f'{OUT}/hanging-{n}.png')
        for m in ('flare', 'lit'): frame(n, m, g, fl, (92, 114)).save(f'{OUT}/hanging-{n}-{m}.png')
