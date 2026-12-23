#!/usr/bin/env python3
"""Scape D3 SMELL mini-bosses, round 5. Six options to pick from: the reek grown big x3, and three new ideas for mini-boss 2.
Hand = the liked smell set (smell-r3/draw.py, imported): same outline, flat tones, square eyes, chunky teeth, dithered gas.
Run: python3 smell.py -> native PNGs beside this file (or in $OUT)."""
import os, sys, math, random, importlib.util
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
OUT = os.environ.get('OUT', HERE)
_a = sys.argv[:]; sys.argv = [_a[0]]
_s = importlib.util.spec_from_file_location('sm3', HERE + '../smell-r3/draw.py'); M = importlib.util.module_from_spec(_s); _s.loader.exec_module(M)
sys.argv = _a
R, P, S, T, hx = M.R, M.P, M.S, M.T, M.hx
G, OL3, OLC, SP, CP, FACE, PALE, BLU, SICK, GOLD = M.G, M.OL3, M.OLC, M.SP, M.CP, M.FACE, M.PALE, M.BLU, M.SICK, P.GOLD
STN = [hx('3d4a4c'), hx('6f8486'), hx('a6bcc0')]             # shrine stone
FRAMES = ('idle0', 'idle1', 'tell', 'clean0')


# ---------------------------------------------------------------- hand
def lump(s, x, y, rx, ry, pal):
    """one billow: flat mid, a light cap top-left, a dark belly bottom-right"""
    for yy in range(int(y - ry - 1), int(y + ry + 2)):
        for xx in range(int(x - rx - 1), int(x + rx + 2)):
            a, b = (xx + .5 - x) / rx, (yy + .5 - y) / ry
            if a * a + b * b <= 1:
                lt = (a - .3) ** 2 + (b - .32) ** 2 > 1.12 and a + b < 0
                dk = (a + .22) ** 2 + (b + .28) ** 2 > 1.0 and a + b > 0
                s.px(xx, yy, pal[2] if lt else pal[0] if dk else pal[1])


def eye(s, x, y, n, tox=G['4'], look=0):
    """square eye, n wide, a toxic pupil in the middle"""
    s.rect(x, y, x + n - 1, y + n - 1, OL3)
    k = 1 if n < 5 else 2; o = (n - k) // 2
    s.rect(x + o + look, y + o, x + o + k - 1 + look, y + o + k - 1, tox)


def maw(s, x0, y0, x1, y1, tw=2, tl=3, seed=1, back=G['1']):
    """black mouth, chunky teeth from both jaws, toxic glow at the back"""
    r = random.Random(seed)
    s.rect(x0, y0, x1, y1, OL3)
    gap = y1 - y0 + 1
    if gap > 8: s.rect(x0 - 1, y0 + 2, x0 - 1, y1 - 2, OL3); s.rect(x1 + 1, y0 + 2, x1 + 1, y1 - 2, OL3); s.rect(x0 + 2, y1 + 1, x1 - 2, y1 + 1, OL3)
    if gap > 2 * tl + 1:
        s.rect(x0 + 2, y0 + tl, x1 - 2, y1 - tl + 1, back)
        s.rect(x0 + 4, y1 - tl - 1, x1 - 4, y1 - tl + 1, G['2'])
    for i, x in enumerate(range(x0 + 1, x1 - tw + 2, tw + 1)):
        a = tl - (r.random() < .3); b = tl - (r.random() < .4)
        top = min(a, max(1, gap // 2)); bot = min(b, max(1, gap // 2 - 1))
        s.rect(x, y0, x + tw - 1, y0 + top - 1, FACE[3]); s.px(x + tw - 1, y0 + top - 1, FACE[2])
        xb = x + (1 if gap > 2 * tl else 0)
        if xb + tw - 1 < x1: s.rect(xb, y1 - bot + 1, xb + tw - 1, y1, FACE[3])


def asleep(s, x, y, w, gap):
    for sx in (x - gap - w, x + gap + 1):
        for k in range(w): s.px(sx + k, y + (1 if 0 < k < w - 1 else 0), OLC)
    for k in range(-2, 3): s.px(x + k, y + 5 + (0 if abs(k) == 2 else 1), OLC)


def gas_base(s, y0, base, clean, b, cols=None):
    """the lower body thins to a see-through dither with toxic light seeping up"""
    pal = cols or (CP if clean else SP)
    for y in range(y0, s.h):
        for x in range(s.w):
            if not s.on(x, y): continue
            if not clean and s.get(x, y) in pal and y > base - 9 + math.sin(x * .55) * 2 and (x + y) % 2 == 0:
                s.p[x, y] = G['2'] if (x // 2 + y) % 3 else G['3']
            if (y > base - 6 and (x + y) % 2) or (y > base - 3 and (x % 2 or y % 2)): s.p[x, y] = T


def curls(s, xs, b, clean, n=5):
    r = random.Random(5 + b)
    for x in xs:
        ys = [y for y in range(s.h) if s.on(x, y)]
        if not ys: continue
        for k in range(1, n):
            s.px(x + (k // 2 % 2) * (1 if b else -1), ys[0] - k, (CP[2] if k < 3 else BLU['l']) if clean else (SICK[2] if k == 1 else G['3'] if k < 4 else G['2']))


def air(s, clean, b, box, seed):
    if clean: M.glow(s, seed + b, 3); M.sparkle(s, seed + 3 + b, 12, box)
    else: P.fumes(s, seed + b, 12, box)


# ================================================================ MB1 A: THE GULP. the whole heap is a mouth
def gulp(f):
    cl, t, b = f[:5] == 'clean', f == 'tell', f == 'idle1'
    s = S(88, 68); pal = CP if cl else SP; base = 60; cx = 43
    up = 9 if t else 0
    for x, y, rx, ry in ((9, 55, 7, 5), (77, 55, 7, 5), (17, 50, 10, 9), (69, 50, 10, 9), (cx, 53, 30, 9), (28, 44, 14, 13), (59, 44, 14, 13)):
        lump(s, x, y + (b and x % 2), rx, ry, pal)
    for x, y, rx, ry in ((29, 33, 12, 10), (57, 33, 12, 10), (34, 24, 11, 10), (51, 22, 12, 11), (cx, 33, 17, 12)):
        lump(s, x, y - up + (b and x % 2), rx, ry, pal)
    if t: s.rect(20, 32, 66, 47, pal[1])
    s.rect(24, 44, 62, 52, pal[1])
    s.outline(OLC if cl else OL3)
    gas_base(s, 50, base, cl, b)
    if cl: asleep(s, cx, 32, 6, 5)
    else:
        ey = 26 - up + b
        for x in (28, 51): eye(s, x, ey, 6)
        for k in range(6): s.px(28 + k, ey - 2 + k // 3, OL3); s.px(56 - k, ey - 2 + k // 3, OL3)
        maw(s, 20, 37 - (9 if t else 0), 66, 45 + (7 if t else 0), 3, 4 + t, 3)
        for x, y in ((8 if t else 11, 48), (71, 48)): eye(s, x, y, 3); eye(s, x + 5, y, 3)       # the small faces still in there
        if t:
            for side in (-1, 1):                                                     # the corners are only fume: strands still joining lid to floor
                for k in range(6):
                    x = cx + side * (23 - k * 1.3); n = (17, 13, 15, 8, 6, 3)[k]
                    for j in range(n):
                        c = pal[1] if k < 2 else pal[0] if k < 4 else G['2']
                        if k < 2 or (j + k) % 2 == 0: s.px(x, 32 + (j if k % 2 else 0) + (0 if k % 2 else 18 - j), c)
                        if k < 1: s.px(x + side, 32 + 18 - j, c)
            for k in range(26):                                                      # it breathes the room in
                side = -1 if k % 2 else 1; s.px(cx + side * (27 + (k * 7) % 15), 14 + (k * 11) % 34, G['3'] if k % 3 else G['4'])
    curls(s, (24, 36, 49, 61), b, cl, 6 + 2 * t)
    air(s, cl, b, (0, 0, 87, 24), 41)
    s.shadow(cx, 62, 37, 2, 55 if cl else 100)
    return s


# ================================================================ MB1 B: THE THUNDERHEAD. it has lifted off the floor
def thunder(f):
    """a storm cloud: flat on top, flat underneath, heavy brow, and a curtain of stench hanging where legs would be"""
    cl, t, b = f[:5] == 'clean', f == 'tell', f == 'idle1'
    s = S(92, 78); pal = CP if cl else SP; cx = 45; o = 1 if b else 0; dy = 4 + o - (2 if t else 0)
    for x, y, rx, ry in ((14, 21, 11, 9), (77, 20, 11, 9), (25, 14, 14, 10), (64, 13, 15, 10), (cx, 12, 17, 10),
                         (23, 26, 14, 10), (68, 26, 14, 10), (35, 27, 15, 10), (56, 27, 15, 10), (cx, 26, 20, 12)):
        lump(s, x, y + dy, rx, ry, pal)
    if t:                                                        # it sags: full to the brim
        for x, y, rx, ry in ((33, 32, 11, 9), (57, 32, 11, 9), (cx, 34, 14, 11)): lump(s, x, y + dy, rx, ry, pal)
    s.outline(OLC if cl else OL3)
    for y in range(34 + dy, s.h):                                # no line under it: the belly is already coming away
        for x in range(s.w):
            if s.get(x, y) == (OLC if cl else OL3) and not s.on(x, y + 1): s.p[x, y] = pal[0] if (x + y) % 2 else T
    # the curtain: rain that never quite lands, thick at the cloud, gone at the floor
    r = random.Random(3)
    for x in range(9, 82):
        top = max([y for y in range(s.h) if s.on(x, y)] or [30]) + 1
        ln = int((20 if not t else 7) * r.uniform(.4, 1) * (1 - abs(x - cx) / 80))
        for k in range(ln):
            if (x + top + k + o) % 2 == 0 or (k < 4 and x % 3): s.px(x, top + k, (pal[0] if k < 3 else BLU['g'] if k % 3 else BLU['l']) if cl else (pal[0] if k < 3 else G['2'] if k % 3 else G['1']))
    if cl: asleep(s, cx, 21 + dy, 5, 4)
    else:
        ey = 17 + dy
        for side in (-1, 1):
            x = cx + side * 11 - 3; eye(s, x, ey, 6)
            s.rect(x - 1, ey - 2, x + 6, ey - 2, pal[0]); s.rect(x, ey + 7, x + 5, ey + 7, pal[0])    # heavy lids, no temper: it is only full
        if t:
            maw(s, 34, 27 + dy, 56, 41 + dy, 2, 4, 2)
            for x in range(36, 55):
                for k in range(36):
                    if (x * 5 + k * 3) % 7 < 3 - k // 12: s.px(x + (x - 45) * k // 40, 34 + dy + k, G['4'] if k < 4 else G['3'] if (x + k) % 3 else G['2'])
            for k in range(26): s.px(20 + k * 2, 72 + (k % 2), G['3'] if 3 < k < 22 else G['2'])        # the floor lights up first
        else: maw(s, 32, 27 + dy, 58, 32 + dy, 2, 2, 5)
    curls(s, (22, 38, 53, 70), b, cl, 4)
    air(s, cl, b, (0, 2, 91, 50), 71)
    s.shadow(cx, 73, 34, 2.6, 55 if cl else 110)
    return s


# ================================================================ MB1 C: THE RING. it has already gone all the way round you
def ring(f, layer='all'):
    """a bank of fog closed into a circle, you in the middle. layer 'front' = the near side, drawn over whoever is standing inside"""
    cl, t, b = f[:5] == 'clean', f == 'tell', f == 'idle1'
    s = S(114, 66); pal = CP if cl else SP; cx, cy = 56, 44; o = 1 if b else 0
    rx, ry = (42, 12) if not t else (37, 10); L = []
    n = 18
    for i in range(n):
        a = 2 * math.pi * i / n + .17; d = (1 - math.sin(a)) / 2                      # 1 at the back, 0 at the front
        h = 5 + 11 * d ** 1.4 + (3 * d if t else 0) + ((i + o) % 2) * 1.2 + (2 if i % 3 == 0 else 0)
        L.append((cx + rx * math.cos(a), cy + ry * math.sin(a) - h * .55, 9.5 + 1.5 * d, h, math.sin(a)))
    L.sort(key=lambda q: q[4])
    for part in ('back', 'front'):
        q = S(s.w, s.h)
        for x, y, w, h, z in L:
            if (z > .25) == (part == 'front'): lump(q, x, y, w, h, pal)
        if part == 'back':
            up = 6 if t else 0
            lump(q, cx - 11, 22 - up, 12, 12, pal); lump(q, cx + 12, 21 - up, 12, 13, pal); lump(q, cx, 27 - up / 2, 17, 12, pal)
        if part == 'front':                                      # the near side is one low bank, not a row of lumps
            for x in range(cx - int(rx), cx + int(rx) + 1):
                y = cy + ry * math.sqrt(max(0, 1 - ((x - cx) / (rx + .5)) ** 2)); hh = 7 + 1.6 * math.sin(x * .23 + o) + .9 * math.sin(x * .51)
                for yy in range(int(y - hh), int(y + 4)): q.px(x, yy, pal[2] if yy < y - hh + 2 else pal[1])
        q.outline(OLC if cl else OL3)
        for y in range(s.h):                                     # its foot is only gas
            for x in range(s.w):
                if not q.on(x, y): continue
                a = ((x - cx) / (rx + 6)) ** 2; foot = cy + 2 + (ry + 1) * math.sqrt(max(0, 1 - a)) * (1 if part == 'front' else -1)
                if part == 'back' and abs(x - cx) > rx - 6: foot = cy + 4
                if y > foot - 6 and (x + y) % 2 == 0 and not cl and q.get(x, y) in pal: q.p[x, y] = G['2'] if (x // 2 + y) % 3 else G['3']
                if y > foot - 2 and (x + y) % 2: q.p[x, y] = T
                if y > foot + 1: q.p[x, y] = T
        if part == 'back':
            up = 6 if t else 0
            if cl: asleep(q, cx, 21, 5, 4)
            else:
                eye(q, cx - 13, 16 - up, 6); eye(q, cx + 8, 16 - up, 6)
                maw(q, cx - 14, 25 - up, cx + 14, 29 - up + (9 if t else 0), 3, 3 if t else 2, 3)
                for x, y in ((18, 32), (88, 31)):                # more of them down the sides
                    eye(q, x - 2, y, 4); eye(q, x + 5, y, 4)
                    maw(q, x - 2, y + 6, x + 8, y + 7 + (5 if t else 0), 1, 2 if t else 1, x)
        elif not cl:
            for x, y in ((31, 47), (54, 49), (76, 47)):
                eye(q, x - 1, y, 3); eye(q, x + 5, y, 3)
                if t: q.rect(x - 1, y + 4, x + 7, y + 7, OL3); [q.px(x + d, y + 4, FACE[3]) for d in (0, 2, 4, 6)]; [q.px(x + d, y + 7, FACE[3]) for d in (1, 3, 5)]
        if layer in ('all', part): s.paste(q, 0, 0)
    if layer == 'all':
        curls(s, (44, 56, 70), b, cl, 6); air(s, cl, b, (2, 0, 111, 24), 91)
        for x in (16, 56, 96): s.shadow(x, 58, 12, 1.6, 40)
    return s


# ================================================================ MB2 A: THE KEEPER. it wears the shrine
def keeper(f):
    cl, t, b = f[:5] == 'clean', f == 'tell', f == 'idle1'
    s = S(88, 94); cx = 43; o = 1 if b else 0; ol = OLC if cl else OL3
    pal = CP if cl else PALE
    lift = 11 if t else 0
    # the spirit under the dome: a pale veil going to nothing
    q = S(s.w, s.h)
    for y in range(46 - (4 if t else 0), 84):
        k = (y - 46) / 38; w = 17 + 2 * math.sin(k * 3.1) - 5 * k
        q.rect(int(cx - w), y, int(cx + w), y, pal[1])
    for x in range(20, 68):                                      # hem in tatters
        n = [0, 5, 2, 8, 3, 1, 6][(x + o) % 7]
        for y in range(83 - n, 85): q.px(x, y, T)
    R.form(q, pal[1], pal, dark=3, light=1)
    for x in (36, 45, 50): 
        for y in range(64, 81):
            if q.on(x, y): q.px(x, y, pal[0])
    if not cl:
        for x, y, r in ((37, 75, 4), (49, 72, 3), (44, 79, 4)): R.blot(q, x, y, r, x)
    q.outline(ol); s.paste(q, 0, 0)
    for y in range(78, s.h):
        for x in range(s.w):
            if s.on(x, y) and (x + y) % 2: s.p[x, y] = T
    # it wears the shrine: gilded dome, stone drum, a doorway with something in it. the gilding is going
    d = S(s.w, s.h); dy = 40 - lift + o; rx, ry = 20, 21; rib = hx('8a5a1c')
    wid = lambda y: rx * (max(0, 1 - ((dy - y) / ry) ** 2.4)) ** .5 if y <= dy else rx
    for y in range(dy - ry, dy + 1):
        w = int(wid(y))
        for x in range(cx - w, cx + w + 1):
            u = (x - cx) / max(1, w)
            d.px(x, y, GOLD[2] if -.7 < u < -.3 and y < dy - 3 else GOLD[0] if u > .55 else GOLD[1])
    for u in (-.75, -.27, .27, .75):
        for y in range(dy - ry + 2, dy + 1): d.px(int(round(cx + u * wid(y))), y, rib)
    for x in range(cx - 18, cx + 19):                            # one hoop round it
        y = dy - 9 + int(2.4 * (1 - ((x - cx) / 18) ** 2)); d.on(x, y) and d.px(x, y, rib)
    d.rect(cx - 21, dy + 1, cx + 21, dy + 2, GOLD[1]); d.rect(cx + 9, dy + 1, cx + 21, dy + 2, GOLD[0])
    d.rect(cx - 20, dy + 3, cx + 20, dy + 7, STN[1]); d.rect(cx - 20, dy + 3, cx - 14, dy + 7, STN[2]); d.rect(cx + 14, dy + 3, cx + 20, dy + 7, STN[0])
    for x in range(cx - 17, cx + 18, 6): d.rect(x, dy + 4, x + 1, dy + 7, OL3); d.px(x, dy + 3, STN[0])
    d.rect(cx - 1, dy - ry - 2, cx + 1, dy - ry, GOLD[1]); d.rect(cx - 2, dy - ry - 5, cx + 2, dy - ry - 3, GOLD[1]); d.rect(cx - 1, dy - ry - 5, cx - 1, dy - ry - 4, GOLD[2]); d.px(cx, dy - ry - 6, GOLD[2])
    if not cl:
        for i, (x0, y0, n) in enumerate(((cx + 10, dy - 13, 15), (cx + 14, dy - 8, 10), (cx - 13, dy - 7, 8), (cx + 4, dy - 18, 7))):   # rot runs down from cracks, it doesn't dot
            for k in range(n):
                w = 2 if k < n * .6 else 1
                for j in range(w): d.on(x0 + j + (k // 5) % 2, y0 + k) and d.px(x0 + j + (k // 5) % 2, y0 + k, (G['1'], G['2'])[(k + j) % 3 == 0] if k < n - 1 else G['3'])
    d.outline(ol)
    # the doorway
    dt, db = dy + 8, (59 if not t else 66)
    s.rect(cx - 19, dt, cx + 19, db, OLC if cl else hx('000000'))
    if cl:
        for sx in (cx - 9, cx + 4):
            for k in range(6): s.px(sx + k, dt + 5 + (1 if 0 < k < 5 else 0), BLU['l'])
    elif t:
        for sx in (cx - 12, cx + 6): s.rect(sx, dt + 2, sx + 6, dt + 7, G['1']); s.rect(sx + 1, dt + 3, sx + 5, dt + 6, G['3']); s.rect(sx + 2, dt + 4, sx + 4, dt + 5, G['4'])
        maw(s, cx - 13, dt + 11, cx + 13, dt + 27, 3, 5, 4)
    else:
        for sx in (cx - 8, cx + 4): s.rect(sx, dt + 4, sx + 4, dt + 6, G['2']); s.rect(sx + 1, dt + 4, sx + 3, dt + 5, G['4'])
    for side in (-1, 1):                                         # door columns, still standing; when the dome lifts they stay behind
        x0 = cx + side * 17 - 2; y0 = dt if not t else 50
        for y in range(y0, db + 1): s.rect(x0, y, x0 + 4, y, STN[1]); s.px(x0, y, STN[2]); s.px(x0 + 4, y, STN[0]); s.px(x0 - 1, y, ol); s.px(x0 + 5, y, ol)
        s.rect(x0 - 1, y0, x0 + 5, y0 + 1, STN[2])
        if t: s.rect(x0 - 1, y0 - 1, x0 + 5, y0 - 1, ol)
    s.rect(cx - 22, db, cx + 22, db + 2, STN[2]); s.rect(cx - 22, db + 2, cx + 22, db + 2, STN[0]); s.rect(cx - 22, db + 3, cx + 22, db + 3, ol); s.rect(cx - 23, db, cx - 23, db + 2, ol); s.rect(cx + 23, db, cx + 23, db + 2, ol)
    for x0, y0, n in ((cx - 13, db - 1, 8), (cx - 6, db - 1, 13), (cx + 3, db - 1, 7), (cx + 10, db - 1, 11)):         # the ghost spills over the doorstep
        for k in range(n):
            w = 4.5 * (1 - k / n) ** .7
            for q in range(int(-w), int(w) + 1): s.px(x0 + q + (k > n / 2) * (1 if o else 0), y0 + k, pal[2] if q < -w + 1.5 else pal[0] if q > w - 1.5 else pal[1])
    s.paste(d, 0, 0)
    if not cl: P.drips(s, [(cx - 14, db + 3, 5 + o), (cx + 11, db + 3, 7 - o), (cx + 18, db + 3, 3)])
    # two of its pillars, broken off, following it like fists
    for side in (-1, 1):
        px_ = cx + side * 34; py = (56 + side * 2 - side * o) if not t else (20 if side < 0 else 52)
        if cl: py = 58
        c = S(s.w, s.h)
        c.rect(px_ - 6, py, px_ + 6, py + 2, STN[2]); c.rect(px_ - 5, py + 3, px_ + 5, py + 3, STN[1])
        c.rect(px_ - 4, py + 4, px_ + 4, py + 19, STN[1]); c.rect(px_ - 4, py + 4, px_ - 3, py + 19, STN[2]); c.rect(px_ + 3, py + 4, px_ + 4, py + 19, STN[0])
        for y in range(py + 5, py + 19): c.px(px_ - 1, y, STN[0]); c.px(px_ + 1, y, STN[2])
        for i, x in enumerate(range(px_ - 4, px_ + 5)):          # snapped end
            for y in range(py + 20 - [1, 3, 0, 2, 4, 1, 0, 3, 2][i], py + 20): c.px(x, y, T)
        c.rect(px_ - 5, py - 1, px_ + 5, py - 1, GOLD[1] if side < 0 or cl else GOLD[0])
        if not cl: R.blot(c, px_ + 1, py + 13, 3, px_, cols=(G['1'], G['2'], G['0']))
        c.outline(ol); s.paste(c, 0, 0)
        s.shadow(px_, 88, 6, 1.3, 90)
        if t and side < 0:
            for k in range(8): s.px(px_ - 4 + (k * 3) % 9, py + 23 + k, G['3'] if k % 2 else G['2'])
    air(s, cl, b, (0, 0, 87, 30), 23)
    s.shadow(cx, 88, 17, 2, 55 if cl else 100)
    return s


# ================================================================ MB2 B: THE CENSER. a bent spirit swinging the shrine's incense
def pot(s, x, y, cl, opened):
    """the shrine's big gilded burner, pierced lid. it is the weapon, so it is the biggest thing about it"""
    ol = OLC if cl else OL3; c = S(s.w, s.h); lid = 8 if opened else 0
    c.ell(x, y + 4, 10.5, 8.5, GOLD[1]); c.rect(x - 11, y, x + 10, y + 2, GOLD[2]); c.rect(x + 5, y + 3, x + 8, y + 8, GOLD[0]); c.rect(x + 7, y, x + 10, y + 2, GOLD[1])
    c.rect(x - 4, y + 12, x + 3, y + 13, GOLD[0]); c.rect(x - 9, y + 4, x - 8, y + 6, GOLD[2])
    for k in (-6, -2, 2): c.rect(x + k, y + 5, x + k + 2, y + 7, ol); c.rect(x + k, y + 6, x + k + 1, y + 7, BLU['m'] if cl else G['3'])
    if not cl:
        for k in range(8): c.px(x + 6 + k % 2, y + 3 + k, G['1']); c.px(x - 9 + (k // 3), y + 3 + k, G['1'] if k < 6 else G['2'])
    c.outline(ol); s.paste(c, 0, 0)
    c = S(s.w, s.h)
    c.ell(x, y - lid, 9.5, 8, GOLD[1]); c.rect(x - 12, y - lid, x + 12, y + 12 - lid, T); c.rect(x + 5, y - 5 - lid, x + 8, y - 1 - lid, GOLD[0])
    c.rect(x - 7, y - 4 - lid, x - 5, y - 1 - lid, GOLD[2])
    for a, q in ((-2, -5), (2, -4), (0, -2), (4, -2), (-4, -2)): c.px(x + a, y + q - lid, ol)
    c.rect(x - 1, y - 11 - lid, x, y - 8 - lid, GOLD[2])
    c.outline(ol); s.paste(c, 0, 0)


def flame(s, x, y, n, seed, cl):
    c = (BLU['d'], BLU['g'], BLU['l'], BLU['w']) if cl else (G['1'], G['2'], G['3'], G['4'])
    for k in range(n):
        w = (1 - k / n) * n * .26 + .3; xx = x + math.sin(k * .5 + seed) * (k * .1)
        for i in range(int(-w - 1), int(w + 2)):
            a = abs(i) / (w + .01)
            if a <= 1.2: s.px(xx + i, y - k, c[3] if a < .3 and k < n * .55 else c[2] if a < .65 else c[1] if a < 1 else c[0])


def censer(f):
    cl, t, b = f[:5] == 'clean', f == 'tell', f == 'idle1'
    s = S(92, 82); ol = OLC if cl else OL3; pal = CP if cl else PALE; o = 1 if b else 0
    # a tall veil bent right over at the top, like someone smelling a flower
    if not t: spine = [(62, 74), (63, 60), (62, 45), (57, 31), (48, 22), (38, 20 + o)]; ws = [15, 13, 11, 10, 9, 8]
    else: spine = [(56, 74), (59, 60), (62, 46), (62, 32), (59, 21), (54, 14)]; ws = [16, 13, 12, 11, 10, 9]
    q = S(s.w, s.h); N = 60
    for i in range(N + 1):
        u = i / N * 5; k = min(4, int(u)); v = u - k
        x = spine[k][0] * (1 - v) + spine[k + 1][0] * v; y = spine[k][1] * (1 - v) + spine[k + 1][1] * v; w = ws[k] * (1 - v) + ws[k + 1] * v
        q.ell(x, y, w, min(w, 7.5), pal[1])
    hx_, hy = spine[-1]
    R.form(q, pal[1], pal, dark=3, light=2)
    for x0 in (-8, -2, 5):                                       # folds
        for y in range(44, 72):
            xx = spine[1][0] + x0 + int((y - 44) * .06 * x0); q.on(xx, y) and q.px(xx, y, pal[0])
    if not cl:
        for x, y, r in ((52, 66, 5), (66, 69, 6), (58, 54, 2), (72, 60, 3)): R.blot(q, x, y, r, x)
    for x in range(s.w):
        n = [1, 6, 3, 9, 2, 5, 0, 7][(x + o) % 8]
        for y in range(77 - n, s.h): q.px(x, y, T)
    q.outline(ol); s.paste(q, 0, 0)
    for y in range(70, s.h):
        for x in range(s.w):
            if s.on(x, y) and (x + y) % 2: s.p[x, y] = T
    # hood opening
    fx, fy = hx_ - 3, hy + 2
    h = S(s.w, s.h); h.ell(fx, fy, 8 + t, 8.5 + t, pal[1]); h.outline(ol)
    for y in range(s.h):
        for x in range(s.w):
            if h.on(x, y) and not (h.get(x, y) == ol and s.on(x, y) and x > fx - 3): s.px(x, y, pal[2] if h.get(x, y) == pal[1] and x + y < fx + fy - 4 else h.get(x, y))
    s.ell(fx + .5, fy + .5, 6 + t, 6.5 + t, OLC if cl else hx('000000'))
    if cl:
        for sx in (fx - 5, fx + 1):
            for k in range(4): s.px(sx + k, fy + (1 if 0 < k < 3 else 0), BLU['l'])
    else:
        n = 3
        for sx in (fx - 5, fx + 2): s.rect(sx, fy - 3, sx + n - 1, fy - 3 + n - 1, G['2']); s.px(sx + 1, fy - 2, G['4'])
        if t:
            for k in range(-4, 5): 
                if k % 2 == 0: s.rect(fx + k, fy + 2, fx + k, fy + 3, FACE[3])
            for k in range(-3, 4):
                if k % 2: s.rect(fx + k, fy + 6, fx + k, fy + 7, FACE[3])
    # sleeve and hand, then the chain
    q = S(s.w, s.h)
    if not t: hand = (31, 41 + o); q.line(52, 36, 41, 42, pal[1], 7); q.line(43, 41, *hand, pal[1], 5); cx_, cy_ = 18 + 3 * o, 60
    else: hand = (39, 16); q.line(58, 34, 47, 28, pal[1], 7); q.line(48, 28, *hand, pal[1], 5); cx_, cy_ = 16, 38
    R.form(q, pal[1], pal, dark=2, light=1); q.rect(hand[0] - 2, hand[1] - 1, hand[0] + 1, hand[1] + 2, FACE[3] if not cl else CP[2]); q.outline(ol)
    for x in range(46 if not t else 52, s.w):                   # the sleeve grows out of the veil: no line at the shoulder
        for y in range(s.h):
            if q.get(x, y) == ol and s.get(x, y) in pal: q.p[x, y] = pal[0] if y > 36 or x < 52 else pal[1]
    s.paste(q, 0, 0)
    ax, ay = hand; L = 26
    for i in range(1, L):
        u = i / L; sag = 0 if not t else math.sin(u * math.pi) * -12
        X, Y = int(ax + (cx_ - ax) * u), int(ay + (cy_ - 10 - ay) * u + sag); s.rect(X, Y, X + 1, Y + 1, GOLD[0]); i % 3 and s.px(X, Y, GOLD[2])
    if t: flame(s, cx_, cy_ - 8, 27, 4, cl)
    pot(s, cx_, cy_, cl, t)
    if t: flame(s, cx_, cy_, 9, 1, cl)
    # its smoke
    if not t:
        for k in range(17):
            x = cx_ - 1 + math.sin(k * .55 + o * 2) * (1 + k * .22); s.px(x, cy_ - 13 - k, (BLU['l'] if k % 3 else BLU['g']) if cl else (G['3'] if k % 3 else G['2']))
            if k > 5 and k % 2: s.px(x + 2, cy_ - 13 - k, BLU['g'] if cl else G['2'])
    else:
        for k in range(40):                                      # the ring it is about to draw
            a = math.pi * (.95 + k * .021); xx, yy = 50 + 41 * math.cos(a), 44 + 38 * math.sin(a)
            if k > 4 and k % 3 and yy > 2: s.px(xx, yy, G['3'] if k % 2 else G['2'])
        for k in range(8): s.px(5 + (k * 5) % 19, 45 + k * 3, G['3'] if k % 2 else G['2'])
    air(s, cl, b, (0, 30, 40, 78), 33)
    s.shadow(60, 77, 18, 2, 55 if cl else 100)
    not t and s.shadow(cx_, 76, 6, 1.4, 90)
    return s


# ================================================================ MB2 C: THE FONT. the washing pool stands up, wearing a lovely face
def font(f):
    cl, t, b = f[:5] == 'clean', f == 'tell', f == 'idle1'
    s = S(92, 80); ol = OLC if cl else OL3; o = 1 if b else 0
    W = [BLU['g'], BLU['m'], BLU['l'], BLU['d']] if cl else [G['1'], G['2'], G['3'], G['0']]
    # the pool
    for r_, c in ((34, ol), (33, W[3]), (29, W[0]), (22, W[1])): s.ell(50, 70, r_, r_ * .2, c)
    for k in range(7): s.rect(26 + k * 7, 68 + (k * 3 + o) % 5, 29 + k * 7, 68 + (k * 3 + o) % 5, W[2])
    # the water stands up: three ropes of it, winding round each other, daylight between them
    pts = [(58, 66), (67, 54), (68, 39), (60, 25), (46, 19), (33, 23 + o), (27, 32 + o)] if not t else [(56, 66), (71, 55), (75, 38), (66, 23), (50, 19), (38, 25), (30, 34)]
    N = 100; rope = []
    for i in range(N + 1):
        u = i / N * (len(pts) - 1); k = min(len(pts) - 2, int(u)); v = u - k
        p = [pts[max(0, min(len(pts) - 1, k + j))] for j in (-1, 0, 1, 2)]
        rope.append([.5 * (2 * p[1][a] + (p[2][a] - p[0][a]) * v + (2 * p[0][a] - 5 * p[1][a] + 4 * p[2][a] - p[3][a]) * v * v + (3 * p[1][a] - p[0][a] - 3 * p[2][a] + p[3][a]) * v ** 3) for a in (0, 1)])
    q = S(s.w, s.h); info = {}
    for i, (x, y) in enumerate(rope):                            # one sheet of water, and where along and across it each pixel sits
        a, c = rope[max(0, i - 1)], rope[min(N, i + 1)]; dx, dy = c[0] - a[0], c[1] - a[1]; m = math.hypot(dx, dy) or 1
        w = 9.5 - 4 * i / N + 7 * max(0, 1 - i / 14) + math.sin(i * .35 + o) * .6
        for k in range(int(-w * 3), int(w * 3) + 1):
            X, Y = int(x - dy / m * k / 3), int(y + dx / m * k / 3)
            if q.ok(X, Y): q.px(X, Y, W[1]); info[X, Y] = (i, k / 3 / w)
    for (X, Y), (i, u) in info.items():
        st = max(0, min(10, int((u + 1) * 5.5))); c = W[(1, 2, 1, 1, 0, 1, 2, 1, 0, 1, 3)[st]]       # it falls in long unbroken threads
        run = (i + st * 17 + 5 * o) % 41
        if st in (4, 8) and run < 24: c = T                                                      # and you can see the room between them
        if st in (2, 6) and run < 6: c = W[2]
        q.p[X, Y] = c
        if abs(u) > .88 and run % 13 < 5: q.p[X, Y] = T                                          # torn edges
    edge = S(s.w, s.h); edge.paste(q, 0, 0); edge.outline(ol)
    for y in range(s.h):
        for x in range(s.w):
            if edge.get(x, y) == ol and (x * 3 + y) % 7 < 5: s.px(x, y, ol)
    s.paste(q, 0, 0)
    for x, y, n in ((50, 28, 9), (57, 32, 13), (42, 29, 6), (62, 40, 7), (77, 46, 5)):          # it sheds: strings of drops off the underside
        for k in range(n):
            if k % 4 != 3: s.px(x, y + k + o, W[1] if k < n - 2 else W[2])
    for k in range(-20, 21):                                     # foot: it is the pool, no line between them
        for y in range(62, 80):
            if s.on(58 + k, y) and ((58 + k - 50) / 33.5) ** 2 + ((y - 69.5) / 6.6) ** 2 > 1 and y > 69: s.px(58 + k, y, T)
            elif s.get(58 + k, y) == ol and y > 64: s.px(58 + k, y, W[0] if (k + y) % 2 else W[1])
    for x, y in ((40, 65), (44, 63), (78, 64), (74, 61), (47, 66)): s.px(x, y - o, W[2]); s.px(x, y - o + 1, W[1])
    P.drips(s, [(46, 27, 6 - o), (56, 33, 4 + o), (39, 29, 3)], W[1], W[2])
    # the mask: porcelain, calm, a gold halo. at the tell it opens down the middle like a cabinet
    mx, my = (24, 40 + o) if not t else (27, 40)
    m = S(s.w, s.h); c0, c1 = (FACE[2], FACE[4]) if not cl else (CP[0], CP[2])
    s.ell(mx, my - 3, 16.5, 16.5, ol); s.ell(mx, my - 3, 15.5, 15.5, GOLD[1]); s.ell(mx, my - 3, 13.5, 13.5, ol)
    for k in range(12):
        a = k * math.pi / 6; s.rect(int(mx + math.cos(a) * 14.6), int(my - 3 + math.sin(a) * 14.6), int(mx + math.cos(a) * 14.6), int(my - 3 + math.sin(a) * 14.6), GOLD[2])
    s.ell(mx, my - 3, 12.5, 12.5, W[0] if not cl else W[3])
    for y in range(-12, 14):
        w = 9.6 * math.sqrt(max(0, 1 - (y / 13.5) ** 2)) if y < 0 else 9.6 * (1 - (y / 14) ** 2) ** .62
        m.rect(int(mx - w), my + y, int(mx + w) - 1, my + y, c1)
    R.form(m, c1, [c0, c1, c1], dark=2, light=0)
    m.px(mx - 1, my - 8, GOLD[1]); m.px(mx, my - 8, GOLD[1]); m.px(mx - 1, my - 7, GOLD[0]); m.px(mx, my - 7, GOLD[0])
    ec = OLC if cl else OL3
    for sx in (mx - 7, mx + 2):                                  # eyes lowered, long lashes, no stare
        for k in range(5): m.px(sx + k, my - 1 + (1 if 0 < k < 4 else 0), ec)
        m.px(sx + 1, my + 1, ec); m.px(sx + 3, my + 1, ec)
        for k in range(4): m.px(sx + k + (1 if sx < mx else 0), my - 5 - (1 if 0 < k < 3 else 0), GOLD[0])
    m.px(mx - 1, my + 3, c0); m.px(mx, my + 3, c0)
    lip = hx('b0453c') if not cl else OLC
    m.rect(mx - 2, my + 7, mx + 1, my + 7, lip); m.rect(mx - 1, my + 8, mx, my + 8, lip)
    if not cl:
        for y in range(my + 2, my + 8): m.px(mx - 5, y, G['2'])  # one green tear, the only sign something is off
        m.px(mx - 5, my + 8, G['3'])
    if not t: m.outline(ol); s.paste(m, 0, 0)
    else:
        s.ell(mx, my, 13, 15.5, ol); s.ell(mx, my, 12, 14.5, hx('000000')); s.ell(mx, my + 1, 5, 9, G['1']); s.ell(mx, my + 2, 3, 6, G['2'])
        for side in (-1, 1):
            h = S(s.w, s.h)
            for y in range(s.h):
                for x in range(s.w):
                    if m.on(x, y) and (x < mx) == (side < 0): h.px(x + side * 9, y + side * -1 + (abs(x - mx) // 5), m.get(x, y))
            h.outline(ol)
            for i, y in enumerate(range(my - 11, my + 12, 3)):   # its teeth are the two edges of the face
                ln = max(1, int((6, 4, 5)[i % 3] * math.sqrt(max(0, 1 - ((y - my) / 14) ** 2)))) 
                for k in range(ln): h.rect(mx + side * (8 - k) - (side > 0), y, mx + side * (8 - k) - (side > 0), y + (1 if k < ln - 2 else 0), FACE[3] if k else FACE[2])
            s.paste(h, 0, 0)
    air(s, cl, b, (0, 0, 91, 60), 63)
    return s


PIECES = {'reek-gulp': gulp, 'reek-thunderhead': thunder, 'reek-ring': ring, 'keeper': keeper, 'censer': censer, 'font': font}

if __name__ == '__main__':
    for n, fn in PIECES.items():
        if len(sys.argv) > 1 and n not in sys.argv[1:]: continue
        for f in FRAMES:
            im = fn(f).final(); bb = im.getbbox()
            if bb[0] == 0 or bb[2] == im.width: print('edge?', n, f, bb)
            im.save(f'{OUT}/{n}-{f}.png'.replace('//', '/'))
            if n == 'reek-ring': ring(f, 'front').final().save(f'{OUT}/{n}-front-{f}.png'.replace('//', '/'))
