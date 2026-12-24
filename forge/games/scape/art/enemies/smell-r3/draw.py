#!/usr/bin/env python3
"""Scape D3 SMELL monsters, round 3.
Kept (his r2 picks, rotted look untouched): mourner, bloom, pufflings  -> + clean BLUE states.
New: reek (low fog bank, faces surface), trail (scent streamer, fast).  -> rotted + clean.
Hand = the picks' code (smell-r1/picks_v02.py) + r2 draw.py, imported, not copied.
Run: python3 draw.py [pass1|pass2|final]"""
import os, sys, math, random, importlib.util
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
PASS = sys.argv[1] if len(sys.argv) > 1 else 'final'
R2 = '/mnt/project-files/scape/art/enemies/smell-r2/'
spec = importlib.util.spec_from_file_location('r2', R2 + 'draw.py')
_argv = sys.argv[:]
R = importlib.util.module_from_spec(spec); spec.loader.exec_module(R)
sys.argv = _argv
P = R.P
S, hx, T = P.S, P.hx, P.T
SICK, CLEAN, FACE, G, OL3, PALE, BLU = P.SICK, P.CLEAN, P.FACE, P.G, P.OL3, P.PALE, P.BLU
BLK, OLC = R.BLK, R.OLC
SP, FP, CP = R.SP, R.FP, R.CP
GLOW = [BLU['g'], BLU['t'], BLU['d']]          # clean spectral glow, dithered


def glow(s, seed, depth=3):
    """soft spectral glow: a sparse dither of light that thins out with distance (no solid ring)"""
    r = random.Random(seed)
    body = {(x, y) for y in range(s.h) for x in range(s.w) if s.on(x, y)}
    dist, frontier = {}, set(body)
    for d in range(1, depth + 1):
        nxt = set()
        for x, y in frontier:
            for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                q = (x + a, y + b)
                if q not in body and q not in dist and s.ok(*q):
                    dist[q] = d; nxt.add(q)
        frontier = nxt
    for (x, y), d in dist.items():
        keep = (d == 1 and (x + y) % 2 == 0 and r.random() < .7) or (d == 2 and (x + y) % 4 == 0 and r.random() < .5) or \
               (d == 3 and r.random() < .08)
        if keep:
            s.p[x, y] = GLOW[min(d - 1, 2)]


def sparkle(s, seed, n, box):
    r = random.Random(seed)
    x0, y0, x1, y1 = box
    for i in range(n):
        x, y = r.randint(x0, x1), r.randint(y0, y1)
        if not s.on(x, y):
            s.px(x, y, BLU['w'] if i % 3 == 0 else BLU['l'])


def fade_bottom(s, y0, y1, seed):
    """non-material underside: pixels thin out in a dither from y0 to y1, gone below y1"""
    r = random.Random(seed)
    for y in range(y0, s.h):
        for x in range(s.w):
            if not s.on(x, y):
                continue
            if y > y1:
                s.p[x, y] = T
            else:
                t = (y - y0) / max(1, (y1 - y0))
                if ((x + y) % 2 and t > .25) or (r.random() < t * .55):
                    s.p[x, y] = T


# ================================================================ KEPT ROTTED (r2, as he liked them)
def mourner(f): return R.mourner(f)
def pufflings(f): return R.pufflings(f)


def bloom(f):
    """r2 bloom, one fix: its live (hostile) body was CLEAN blue, which breaks 'blue never means hostile'.
    Same drawing, petals moved to the mourner's pale mint cloth, outline to the rot outline."""
    s = R.bloom(f)
    mp = {CLEAN[0]: PALE[0], CLEAN[1]: PALE[1], CLEAN[2]: PALE[2], OLC: OL3}
    for y in range(s.h):
        for x in range(s.w):
            c = s.p[x, y]
            if c[3] and c in mp:
                s.p[x, y] = mp[c]
    return s


# ================================================================ CLEAN STATES of the kept three
def mourner_clean(f):
    """the veil with the rot gone: blue, lifted off the floor, hem dissolving into light"""
    s = S(30, 48)
    b = f == 'clean1'
    cx, yo = 15, -1 + b
    r = random.Random(6)
    for y in range(4, 40):
        hw = 3.8 + (y - 4) * 0.15 + (0.6 if y > 30 else 0)
        sway = round(math.sin((y + 2 * b) * 0.18) * 0.8)
        for x in range(int(cx - hw + sway), int(cx + hw + sway) + 1):
            s.px(x, y + yo, CLEAN[1])
    s.ell(cx, 8 + yo, 5, 5.5, CLEAN[1])
    for k in range(4):
        s.px(cx + 1 + k // 2, 2 - k + yo + 1, CLEAN[1])
    for x in range(cx - 9, cx + 11):
        cut = r.choice((0, 1, 2, 3, 4))
        for y in range(40 - cut, 41):
            if s.on(x, y + yo): s.px(x, y + yo, T)
    R.form(s, CLEAN[1], CP, dark=2, light=1)
    for x, y0, ln in ((cx - 3, 16, 20), (cx + 2, 14, 24), (cx + 5, 22, 14)):
        for k in range(ln):
            s.px(x + (k // 9), y0 + k + yo, CLEAN[0])
    # sleeves folded in front, hands hidden: at peace
    for side in (-1, 1):
        sx = cx + side * 5
        for y in range(14, 25):
            s.px(sx + side * (y > 18) - side * (y > 22), y + yo, CLEAN[2] if side < 0 else CLEAN[0])
    s.rect(cx - 2, 24 + yo, cx + 2, 25 + yo, CLEAN[2])
    # face: the void softens to deep blue, two calm eyes
    s.ell(cx, 9 + yo, 2.8, 3.4, OLC)
    s.px(cx - 2, 9 + yo, BLU['l']); s.px(cx + 1, 9 + yo, BLU['l'])
    s.outline(OLC)
    fade_bottom(s, 31 + yo, 41 + yo, 3)
    glow(s, 11 + b, 4)
    sparkle(s, 5 + b, 7, (2, 30, 27, 45))
    s.shadow(cx, 45.5, 5, 1, 45)
    return s


def bloom_clean(f):
    """the bud as it was: a little blue spirit-light. No stem, no roots: the stalk was rot.
    It floats; its tail curls away into nothing; the leaves are loose ribbons of light."""
    s = S(22, 28)
    b = f == 'clean1'
    cx, hy = 11, 7 + b
    s.ell(cx, hy, 5, 5.5, CLEAN[1])
    for k in range(3): s.px(cx, hy - 6 - k, CLEAN[2]); s.px(cx - 1 + k, hy - 6, CLEAN[1])
    # tail curling down, thinning (grinning pick's tail logic)
    for i, y in enumerate(range(hy + 4, hy + 15)):
        x = cx + round(math.sin(y * 0.42 + b * 0.9) * 1.6)
        w = 2 if i < 5 else 1
        for dx in range(w):
            s.px(x + dx, y, CLEAN[1] if dx == 0 else CLEAN[0])
    R.form(s, CLEAN[1], CP, dark=1, light=1)
    s.line(cx - 4, hy - 2, cx - 1, hy - 5, CLEAN[0]); s.line(cx + 4, hy - 2, cx + 1, hy - 5, CLEAN[0])
    for i in range(3):
        s.px(cx - 4 + i, hy + (i == 1) * -1 + 1, OLC); s.px(cx + 2 + i, hy + (i == 1) * -1 + 1, OLC)
    s.px(cx - 1, hy + 3, OLC); s.px(cx, hy + 4, OLC); s.px(cx + 1, hy + 3, OLC)
    s.px(cx - 4, hy + 3, hx('f4b6c8')); s.px(cx + 4, hy + 3, hx('f4b6c8'))
    s.outline(OLC)
    fade_bottom(s, hy + 10, hy + 17, 4)
    # loose leaf-ribbons drifting off, detached from the body
    for side, y in ((-1, hy + 9 - b), (1, hy + 6 + b)):
        for k in range(4):
            s.px(cx + side * (4 + k), y - (k > 1) - (k > 2), CLEAN[2] if k < 2 else BLU['l'])
    glow(s, 21 + b, 3)
    sparkle(s, 8 + b, 5, (1, 14, 20, 26))
    s.shadow(cx, 26.5, 3, .8, 45)
    return s


def pufflings_clean(f):
    """the colony as it was: a cluster of small blue spirit-lights, no stalks, never touching the floor"""
    s = S(36, 28)
    b = f == 'clean1'
    puffs = [(6, 13, 4.0), (17, 8, 5.4), (29, 12, 3.6), (12, 19, 2.4)]
    for i, (x, y, rr) in enumerate(puffs):
        y += (1 if (i + b) % 2 else 0)
        s.ell(x, y, rr, rr * 0.95, CLEAN[1])
        for k in range(4):                                     # wisp tail where the stalk was
            s.px(x + round(math.sin(k + i + b) * .8), y + rr + k, CLEAN[1] if k < 2 else CLEAN[0])
    R.form(s, CLEAN[1], CP, dark=1, light=1)
    s.outline(OLC)
    for i, (x, y, rr) in enumerate(puffs):
        fy = int(y + (1 if (i + b) % 2 else 0) + rr * 0.1)
        x = int(x)
        if rr >= 5:
            s.rect(x - 3, fy - 1, x - 2, fy, OLC); s.rect(x + 1, fy - 1, x + 2, fy, OLC)
            s.px(x - 3, fy - 1, BLU['l']); s.px(x + 1, fy - 1, BLU['l'])
            s.px(x - 1, fy + 2, OLC); s.px(x, fy + 2, OLC); s.px(x - 2, fy + 1, OLC); s.px(x + 1, fy + 1, OLC)
        elif rr >= 3.4:
            s.rect(x - 2, fy - 1, x - 2, fy, OLC); s.rect(x + 1, fy - 1, x + 1, fy, OLC)
            s.px(x - 1, fy + 2, OLC); s.px(x, fy + 2, OLC)
        else:
            s.px(x - 1, fy, OLC); s.px(x + 1, fy, OLC)
    # tails thin out
    for y in range(s.h):
        for x in range(s.w):
            c = s.p[x, y]
            if c[3] and c == OLC and not any(s.get(x + a, y + q) in (CLEAN[1], CLEAN[2]) for a, q in ((1, 0), (-1, 0), (0, -1))):
                s.p[x, y] = T
    glow(s, 31 + b, 3)
    sparkle(s, 9 + b, 8, (0, 0, 35, 26))
    s.shadow(17, 26.5, 12, 1, 40)
    return s


# ================================================================ NEW 1: REEK, a low heap of fog, faces surfacing in it
REEK_LUMPS = [(6, 3.5, 3), (12, 6, 5.5), (18, 7.5, 8.5), (27, 7.5, 8.5), (33, 6, 5.5), (39, 3.5, 3)]


def reek(f):
    clean = f.startswith('clean')
    tell, b = f == 'tell', f in ('idle1', 'clean1')
    s = S(46, 34)
    base = 28
    pal = CP if clean else SP
    lumps = []
    for i, (x, rx, ry) in enumerate(REEK_LUMPS):
        if tell:                                   # it draws in on itself and swells upward: breathing in
            x = 22.5 + (x - 22.5) * 0.8
            ry *= 1.3
        ry += (1 if (i + b) % 2 else 0)
        lumps.append((x, ry))
        s.ell(x, base - ry * 0.75, rx, ry, pal[1])
    s.ell(22.5, base - 3, 17 if not tell else 14, 4, pal[1])
    R.form(s, pal[1], pal, dark=2, light=1)
    if not clean:                                  # toxic glow seeping up through the gas
        for y in range(s.h):
            for x in range(s.w):
                if s.get(x, y) in SP and y > base - 7 + math.sin(x * .8) * 1.5 and (x + y) % 2 == 0:
                    s.px(x, y, G['2'] if (x // 2 + y) % 3 else G['3'])
    s.outline(OLC if clean else OL3)
    # it is gas: the lower body thins to a see-through dither, the floor shows through it
    for y in range(base - 5, s.h):
        for x in range(s.w):
            if s.on(x, y) and ((x + y) % 2 == 1 if y < base - 2 else (x % 2 or y % 2)):
                s.p[x, y] = T
    # it rises as vapour: curls lifting off the top of each lump
    r = random.Random(9 + b)
    for x, ry in lumps[1:-1]:
        top = min(y for y in range(s.h) if s.on(int(x), y))
        xx = int(x) + r.choice((-1, 1))
        for k in range(1, 4 + tell * 2):
            if k == 3 and not tell: continue
            s.px(xx + (k % 2) * (1 if b else -1), top - k, pal[2] if clean else (G['3'] if k > 1 else SICK[2]))
    # skirt: no edge where it meets the floor, it creeps out in wisps
    fade_bottom(s, base - 1, base + 2, 7 + b)
    for side in (-1, 1):
        ex = 22.5 + side * 18
        for k in range(1, 6 if not tell else 2):
            if r.random() < .7:
                s.px(ex + side * k, base + 1 - (k % 3 == 0), pal[1] if k < 3 else pal[0])
    # faces: hollows in the fog in the grinning pick's construction. centre one surfaced, the side two sinking
    fx = [22, 11, 34]
    fy = [base - 12 - (2 if tell else 0), base - 6, base - 5]
    sunk = [False, True, True] if not (tell or clean) else [False, False, False]
    for k, (x, ey) in enumerate(zip(fx, fy)):
        ey += b if k == 0 else 0
        if clean:
            if k: ey -= 2
            s.px(x - 3, ey, OLC); s.px(x - 2, ey, OLC); s.px(x + 2, ey, OLC); s.px(x + 3, ey, OLC)
            s.px(x - 1, ey + 3, OLC); s.px(x, ey + 3, OLC); s.px(x + 1, ey + 3, OLC)
            continue
        if sunk[k]:                                # only the eyes, half under the fog
            s.rect(x - 3, ey, x - 2, ey + 1, OL3); s.rect(x + 2, ey, x + 3, ey + 1, OL3)
            s.px(x - 3, ey + 1, G['4']); s.px(x + 3, ey + 1, G['4'])
            continue
        big = k == 0
        s.rect(x - 4, ey - 1, x - 2, ey + 1, OL3); s.rect(x + 2, ey - 1, x + 4, ey + 1, OL3)
        s.px(x - 3, ey, G['4']); s.px(x + 3, ey, G['4'])
        mo = (4 if big else 2) if tell else 0
        my = ey + 3
        hw = 4 if big else 3
        s.rect(x - hw, my, x + hw, my + 2 + mo, OL3)
        for xx in range(x - hw + 1, x + hw):
            if xx % 2 == 0: s.px(xx, my, FACE[3])
            else: s.px(xx, my + 2 + mo, FACE[3])
        if mo:
            s.rect(x - hw + 2, my + 1, x + hw - 2, my + 1 + mo, G['1'])
    if tell:
        for k in range(16):                        # it inhales the stench: fumes streaming in from both sides
            side = -1 if k % 2 else 1
            xx = 22 + side * (16 + (k * 5) % 7)
            yy = 8 + (k * 7) % 18
            s.px(xx, yy, G['3']); s.px(xx - side, yy, G['2'])
    elif not clean:
        P.fumes(s, 41 + b, 7, (0, 0, s.w - 1, 12))
    else:
        glow(s, 51 + b, 3)
        sparkle(s, 12 + b, 9, (0, 0, 45, 30))
    s.shadow(22.5, base + 3, 19 if not tell else 15, 1.6, 55 if clean else 100)
    return s


# ================================================================ NEW 2: TRAIL, a scent spirit: a mask dragging a broken plume of stench
def trail(f):
    """a ghost head nose-down on your scent; behind it the smell it has gathered, as separate puffs of
    gas that shrink and rise away. Nothing connects the puffs: it is smoke, not a body."""
    clean = f.startswith('clean')
    tell, b = f == 'tell', f in ('idle1', 'clean1')
    s = S(46, 34)
    pal = CP if clean else SP
    if tell:                                       # it inhales its whole plume: the puffs whirl in around the head
        hx_, hy_ = 22, 16
        puffs = [(hx_ + math.cos(a) * 12, hy_ + math.sin(a) * 9, 2.6 - .25 * i)
                 for i, a in enumerate([math.pi * (0.15 + 0.29 * k) for k in range(7)])]
    else:
        puffs = []
        for i in range(1, 7):
            x = 15 + 4.8 * i
            y = 18 - i * 2.4 + math.sin(i * 1.3 + (1.2 if b else 0)) * 1.5
            puffs.append((x, y, 3.0 - .4 * i))
        hx_, hy_ = 10, 19 + b
    for x, y, rr in puffs:
        if rr > .6:
            s.ell(x, y, rr, rr * .85, pal[1])
    s.ell(hx_, hy_, 6.5 + tell, 6.5 + tell, pal[1])
    if not tell:                                   # the back of the head frays into the plume
        for k in range(3):
            s.px(hx_ + 7 + k, hy_ - 1 - k, pal[1]); s.px(hx_ + 7 + k, hy_ - k, pal[0])
    R.form(s, pal[1], pal, dark=1, light=1)
    if not clean:
        R.blot(s, hx_ + 3, hy_ - 5, 1, 7, only=SP)
        for x, y, rr in puffs[:3]:
            R.blot(s, int(x), int(y), 1, int(x), only=SP)
    s.outline(OLC if clean else OL3)
    x, y = hx_ - 1, hy_
    if clean:
        s.rect(x - 4, y - 2, x - 3, y - 2, OLC); s.rect(x + 1, y - 2, x + 2, y - 2, OLC)
        s.px(x - 2, y + 2, OLC); s.px(x - 1, y + 3, OLC); s.px(x, y + 3, OLC); s.px(x + 1, y + 2, OLC)
    else:
        eh = 1 if tell else 2
        s.rect(x - 5, y - 3, x - 3, y - 3 + eh, OL3); s.rect(x + 1, y - 3, x + 3, y - 3 + eh, OL3)
        s.px(x - 4, y - 2, G['4']); s.px(x + 2, y - 2, G['4'])
        s.px(x - 2, y, OL3); s.px(x, y, OL3)                                          # two nostril slits: it smells you
        mo = 3 if tell else 0
        s.rect(x - 4, y + 2, x + 3, y + 3 + mo, OL3)
        for xx in range(x - 3, x + 3):
            if xx % 2 == 0: s.px(xx, y + 2, FACE[3])
            else: s.px(xx, y + 3 + mo, FACE[3])
        if mo:
            s.rect(x - 2, y + 3, x + 1, y + 4, G['1'])
        if not tell:                                                                 # sniff: your scent pulled in
            for k, (dx, dy) in enumerate(((-9, 3), (-11, 4), (-10, 1), (-13, 3))):
                s.px(x + dx - b, y + dy, G['2'] if k % 2 else G['3'])
    if clean:
        glow(s, 61 + b, 3)
        sparkle(s, 15 + b, 10, (12, 0, 45, 26))
    elif tell:
        P.fumes(s, 13, 10, (0, 0, s.w - 1, 30))
    else:
        P.drips(s, [(hx_ - 2, hy_ + 7, 2), (int(puffs[0][0]), int(puffs[0][1] + 4), 2)])
    s.shadow(hx_ + 1, 31, 6 + 2 * tell, 1.1, 55 if clean else 90)
    return s


MON = [
    ('mourner', 'grunt+ (1.6x the boy)', mourner, mourner_clean,
     'slow; leaves a rot trail that powers the others; arms up = the trail floods'),
    ('bloom', 'small (under the boy)', bloom, bloom_clean,
     'looks harmless; step close and it snaps open; hit it while it\'s open'),
    ('pufflings', 'small x4 (a colony)', pufflings, pufflings_clean,
     'hit it and it splits into 3 little runners; clear them before they regroup'),
    ('reek', 'mini-boss (2.5x wide, low)', reek, reek,
     'a fog you can\'t cut; strike the face that surfaces before it sinks; all faces up = it breathes in, then rolls the stench across the floor'),
    ('trail', 'grunt (head ~ the boy, plume behind)', trail, trail,
     'hunts you by smell, fast and weaving; hit the drifting tail and it loses you; plume sucked in round its head = it lunges'),
]
ROT = ('idle0', 'idle1', 'tell')
CLN = ('clean0', 'clean1')


def build():
    out = {}
    for n, _, fr, fc, _ in MON:
        out[n] = {}
        for st in ROT + CLN:
            im = (fr if st in ROT else fc)(st).final()
            im = im.crop(im.getbbox())
            im.save(HERE + f'{n}-{st}.png'); out[n][st] = im
    return out


# ================================================================ in-dungeon floors (native px, shown at 6x)
STONE = [hx('1b1f24'), hx('262b31'), hx('2e343b'), hx('383f47')]


def floor(w, h, mode, seed):
    r = random.Random(seed)
    im = Image.new('RGBA', (w, h)); p = im.load()
    for y in range(h):
        row = y // 8
        off = (row % 2) * 6
        for x in range(w):
            fx, fy = (x + off) % 12, y % 8
            c = STONE[1] if (row * 7 + (x + off) // 12 * 3) % 5 else STONE[2]
            if fy == 0 or fx == 0: c = STONE[0]
            elif fy == 1 or fx == 1: c = STONE[3] if (x + y) % 3 else c
            p[x, y] = c
    for k in range(10):                                   # cracks
        x, y = r.randint(0, w - 1), r.randint(0, h - 1)
        for i in range(r.randint(2, 5)):
            if 0 <= x < w and 0 <= y < h: p[x, y] = STONE[0]
            x += r.choice((-1, 0, 1)); y += 1
    def mix(c, t, a):
        return tuple(int(c[i] * (1 - a) + t[i] * a) for i in range(3)) + (255,)
    if mode == 'stench':
        for y in range(h):
            for x in range(w):
                p[x, y] = mix(p[x, y], (24, 70, 40), .38)
        for k in range(5):                                # toxic pools
            cx, cy, rx, ry = r.randint(0, w), r.randint(h // 2, h - 2), r.randint(5, 10), r.randint(1, 2)
            for y in range(cy - ry - 1, cy + ry + 2):
                for x in range(cx - rx - 1, cx + rx + 2):
                    if 0 <= x < w and 0 <= y < h:
                        d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2
                        if d <= 1 and not (d > .6 and (x + y) % 2):
                            p[x, y] = G['0'] if d > .45 else (G['1'] if (x * 3 + y) % 7 else G['2'])
        for k in range(int(w * h * .012)):                # fumes in the air
            x, y = r.randint(0, w - 1), r.randint(0, h - 1)
            p[x, y] = mix(p[x, y], G['3'][:3], .55)
    else:
        for y in range(h):
            for x in range(w):
                p[x, y] = mix(p[x, y], (30, 50, 90), .28)
        for k in range(4):                                # blue scorch: where the repulsion burned the rot off
            cx, cy, rr = r.randint(0, w), r.randint(3, h - 3), r.randint(4, 8)
            for y in range(cy - rr, cy + rr + 1):
                for x in range(cx - 2 * rr, cx + 2 * rr + 1):
                    if 0 <= x < w and 0 <= y < h:
                        d = math.hypot((x - cx) / 2, y - cy) / rr
                        if .72 < d <= 1 and (x + y) % 2 == 0:
                            p[x, y] = hx('16243a')
                        elif .55 < d <= .72 and (x * 3 + y) % 5 == 0:
                            p[x, y] = BLU['t']
                        elif d <= .55:
                            p[x, y] = mix(p[x, y], (20, 34, 60), .5)
        for k in range(int(w * h * .006)):
            x, y = r.randint(0, w - 1), r.randint(0, h - 1)
            p[x, y] = BLU['g'] if k % 3 else BLU['l']
    # vignette: the dungeon is dark at the edges
    for y in range(h):
        for x in range(w):
            d = math.hypot((x - w / 2) / (w / 2), (y - h / 2) / (h / 2))
            a = max(0, min(.55, (d - .55) * .9))
            p[x, y] = mix(p[x, y], (6, 8, 10), a)
    return im


# ================================================================ sheet
M = '/mnt/project-files/scape/art/enemies/master/'
L = lambda p: Image.open(p).convert('RGBA')
BOY, RANGER = L(M + 'boy-native.png'), L(M + 'ranger-full-colour-native.png')
F = lambda s: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', s)
F2 = lambda s: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', s)
D3BG = (22, 40, 30, 255); CLBG = (20, 30, 48, 255); INK = (16, 16, 26, 255)


def up(im, s): return im.resize((im.width * s, im.height * s), Image.NEAREST)


def scene(mon, mode, seed):
    """native floor with boy + Ranger + creature, then 6x"""
    w = max(60, 16 + 23 + mon.width + 18); h = max(40, mon.height + 12)
    fl = floor(w, h, mode, seed)
    gy = h - 5
    fl.alpha_composite(BOY, (3, gy - BOY.height)); fl.alpha_composite(RANGER, (20, gy - RANGER.height + 1))
    fl.alpha_composite(mon, (w - mon.width - 4, gy - mon.height + 2))
    return up(fl, 6)


def row(n, tier, frames, how, seed):
    SC = 4
    fr = [up(frames[k], SC) for k in ROT + CLN]
    fh = max(f.height for f in fr)
    ga = scene(frames['idle0'], 'stench', seed); gb = scene(frames['clean0'], 'clean', seed + 1)
    left_w = sum(f.width for f in fr) + 22 * len(fr) + 40
    ty = max(fh + 60, ga.height + 30)
    H = ty + 60
    W = left_w + ga.width + gb.width + 40
    t = Image.new('RGBA', (W, H), INK); d = ImageDraw.Draw(t)
    rot_w = sum(f.width + 22 for f in fr[:3]) + 10
    d.rectangle((0, 0, rot_w + 10, fh + 50), fill=D3BG)
    d.rectangle((rot_w + 10, 0, left_w - 10, fh + 50), fill=CLBG)
    x = 16
    for k, f in zip(ROT + CLN, fr):
        if k == 'clean0': x += 20
        t.paste(f, (x, fh + 20 - f.height), f)
        d.text((x, fh + 26), k, font=F2(13), fill=(175, 195, 185))
        x += f.width + 22
    d.text((16, ty), f'{n}   {tier}', font=F(22), fill=(240, 240, 250))
    d.text((16, ty + 28), how, font=F2(16), fill=(205, 205, 220))
    t.paste(ga, (left_w, 0)); t.paste(gb, (left_w + ga.width + 12, 0))
    d.text((left_w + 6, ga.height + 6), 'in the stench, 6x', font=F2(14), fill=(160, 200, 170))
    d.text((left_w + ga.width + 18, ga.height + 6), 'cleared, 6x', font=F2(14), fill=(160, 185, 220))
    return t


def sheet(o):
    rows = [row(n, tier, o[n], how, 10 + i * 7) for i, (n, tier, _, _, how) in enumerate(MON)]
    W = max(r.width for r in rows) + 24
    head = 92
    H = head + sum(r.height + 18 for r in rows)
    out = Image.new('RGBA', (W, H), INK); d = ImageDraw.Draw(out)
    ttl = 'SCAPE  D3 SMELL  round 3' + ({'pass1': '   pass 1', 'pass2': '   pass 2', 'pass3': '   pass 3'}.get(PASS, ''))
    d.text((12, 10), ttl, font=F(30), fill=(253, 233, 184))
    d.text((12, 52), 'Each row: rotted (idle0, idle1, tell) on green, clean blue state on blue, then in the dungeon at 6x beside the boy and the Ranger. Frames at 4x.',
           font=F2(17), fill=(200, 200, 215))
    y = head
    for r in rows:
        out.paste(r, (12, y)); y += r.height + 18
    name = {'pass1': 'round-3-pass1.png', 'pass2': 'round-3-pass2.png', 'pass3': 'round-3-pass3.png'}.get(PASS, 'round-3.png')
    out.convert('RGB').save(HERE + name)
    return out


if __name__ == '__main__':
    o = build(); im = sheet(o)
    print(im.size, {n: o[n]['idle0'].size for n in o})
