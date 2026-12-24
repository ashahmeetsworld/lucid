#!/usr/bin/env python3
"""THE THUNDERHEAD, lift 1. His pick for the first Smell mini-boss (24 Dec 4:00am, "for now").
What changed from the option on the board: it is weather now, not a cloud with a face stuck on. Pale towers on top, a black-green
storm belly, eyes burning inside the dark part, and a mouth with no lower jaw: what comes out of it is the rain.
Frames: idle0 idle1, tell0 (it draws up, the belly lights), tell1 (full, the floor lights where it will land), rain0 rain1, clean0 clean1.
Run: python3 thunderhead.py -> thunderhead-{frame}.png beside this file (or in $OUT)."""
import os, math, random
import smell as SM
M, R, P, S, T, hx = SM.M, SM.R, SM.P, SM.S, SM.T, SM.hx
G, OL3, OLC, BLU, FACE = SM.G, SM.OL3, SM.OLC, SM.BLU, SM.FACE
OUT = os.environ.get('OUT', SM.HERE)
ROTR = [hx('16241a'), hx('26371f'), hx('3d5230'), hx('5f7a3c'), hx('9fbf6a'), hx('cfe6a6')]
CLNR = [hx('2f5f96'), hx('4a80b4'), hx('6fa6c8'), hx('98c8e2'), hx('bfe6f5'), hx('f4fdff')]
FRAMES = ('idle0', 'idle1', 'tell0', 'tell1', 'rain0', 'rain1', 'empty0', 'empty1', 'clean0', 'clean1')
W, H, FLOOR = 124, 98, 90
CX = 62
# (x, y, rx, ry, step on the ramp): back towers first, storm belly last
BACK = [(49, 20, 12, 11, 3), (76, 17, 13, 11, 3), (63, 13, 13, 10, 4), (35, 27, 13, 10, 3), (90, 26, 13, 10, 3), (20, 33, 9, 5, 3), (104, 32, 9, 5, 3)]
MID = [(44, 29, 13, 10, 4), (63, 25, 16, 12, 4), (81, 28, 13, 10, 4), (30, 35, 12, 7, 3), (95, 34, 12, 7, 3)]
BELLY = [(36, 41, 13, 7, 2), (88, 41, 13, 7, 2), (50, 42, 15, 10, 2), (75, 42, 15, 10, 2), (62, 43, 18, 11, 2)]


def puff(s, x, y, rx, ry, k, ramp):
    """one billow, three flat tones off the ramp, lit from top-left"""
    for yy in range(int(y - ry - 1), int(y + ry + 2)):
        for xx in range(int(x - rx - 1), int(x + rx + 2)):
            a, b = (xx + .5 - x) / rx, (yy + .5 - y) / ry
            if a * a + b * b <= 1:
                lt = (a - .2) ** 2 + (b - .26) ** 2 > 1.12 and a + b < -.35
                dk = (a + .2) ** 2 + (b + .32) ** 2 > 1.02 and a + b > 0
                s.px(xx, yy, ramp[min(5, k + 1) if lt else max(0, k - 1) if dk else k])


def thunderhead(f):
    kind, b = f[:-1], int(f[-1]); cl = kind == 'clean'; ramp = CLNR if cl else ROTR; ol = OLC if cl else OL3
    s = S(W, H)
    up = {'idle': b, 'clean': b, 'tell': -3 - 2 * b, 'rain': 2 + b, 'empty': 13 + b}[kind] + 10
    sq = {'idle': 0, 'clean': 0, 'tell': -.05 - .03 * b, 'rain': .05, 'empty': -.16}[kind]            # it bunches up before it lets go
    for grp, g in ((BACK, 0), (MID, 1), (BELLY, 2)):
        for i, (x, y, rx, ry, k) in enumerate(grp):
            if grp is BELLY: k = 3 if cl or kind == 'empty' else 1 if kind == 'tell' and b else k
            if kind == 'empty': ry *= .72; y = 34 + (y - 34) * .7           # spent: half the size, hanging low, nothing in it
            fill = {'tell': .22 + .3 * b, 'rain': .12}.get(kind, 0) if g == 2 else 0      # filling: the belly swells and sags
            y += fill * 9; rx *= 1 + fill * .25
            wob = ((i + b + g) % 2) * .8
            puff(s, CX + (x - CX) * (1 + sq), y + up + wob * (g != 1), rx, ry * (1 + fill), k, ramp)
    top = {x: min([y for y in range(H) if s.on(x, y)] or [H]) for x in range(W)}
    s.outline(ol)
    for y in range(H):                                             # it is gas: low down and out at the tips the line gives up
        for x in range(W):
            if s.p[x, y] == ol and (y > 38 + up or abs(x - CX) > 40) and (x * 3 + y * 5) % 7 < 4: s.p[x, y] = T if y > 40 + up else ramp[2]
    # the underside comes apart: no line under it, only gas
    r = random.Random(7)
    under = {}
    for x in range(W):
        ys = [y for y in range(H) if s.on(x, y)]
        if ys: under[x] = max(ys)
    for x, y in under.items():
        s.p[x, y] = T if (x + b) % 2 else ramp[1]
        for q in range(1, 3):
            if s.get(x, y - q) == ol: s.p[x, y - q] = ramp[1]
        if (x + y) % 2: s.px(x, y - 1, T)
        ln = r.randint(5, 15) if kind != 'rain' else r.randint(1, 3)                    # torn skirts of vapour
        if abs(x - CX) < 44:
            for q in range(ln):
                if (x + y + q) % 2 == 0: s.px(x, y + q, (ramp[2] if q < 3 else G['1'] if q < 8 or x % 3 else G['2']) if not cl else (ramp[2] if q < 3 else BLU['g']))
    # bits of it have broken off and hang nearby
    for x, y, q in ((13, 24, 2.6), (110, 21, 3), (104, 13, 1.8), (17, 46, 2)):
        c = S(W, H); puff(c, x + (b if x > CX else -b), y + up - 4, q * 1.9, q * .8, 3, ramp)
        for yy in range(H):                                        # scraps of vapour, not stones: no outline, half see-through
            for xx in range(W):
                if c.on(xx, yy) and (xx + yy) % 2 and abs(xx - x) > q * .6: c.p[xx, yy] = T
        s.paste(c, 0, 0)
    ey = 33 + up
    if cl:
        for sx in (CX - 15, CX + 8):
            for k in range(7): s.px(sx + k, ey + 2 + (1 if 0 < k < 6 else 0), ol)
        for k in range(-3, 4): s.px(CX + k, ey + 9 + (0 if abs(k) == 3 else 1), ol)
        M.glow(s, 70 + b, 3); M.sparkle(s, 73 + b, 16, (3, 4, W - 4, 72))
        for i in range(9): s.px(26 + i * 9, 68 + (i * 7 + b * 3) % 17, BLU['l'] if i % 2 else BLU['m'])       # clean rain, a few drops
        s.shadow(CX, FLOOR, 34, 2.8, 55)
        return s
    # the belly holds light: it shows through in the seams between the billows, brighter as it fills
    lit = {'idle': 0, 'empty': 0, 'tell': 1 + b, 'rain': 1}[kind]
    if lit:
        for side, x0, y0 in ((-1, 37, 30), (1, 90, 33))[:lit]:
            x, y = x0, y0 + up
            for q, (dx, dy) in enumerate(((-2, 4), (4, 1), (-1, 5), (-3, 2), (1, 4))):      # forked, hard corners, well clear of the face
                for t in range(max(abs(dx), dy) + 1):
                    X, Y = int(x - side * dx * t / max(abs(dx), dy)), int(y + dy * t / max(abs(dx), dy))
                    if s.on(X, Y): s.px(X, Y, G['4'] if lit == 2 else G['3']); s.on(X + 1, Y) and s.get(X + 1, Y) not in (G['3'], G['4']) and s.px(X + 1, Y, G['2'])
                x, y = x - side * dx, y + dy
    # eyes: burning in the dark part. square, like all of his
    for side in (-1, 1):
        x = CX + side * 13 - 4; n = 8
        s.rect(x - 1, ey - 1, x + n, ey + n - 1, ROTR[0]); s.rect(x, ey, x + n - 1, ey + n - 2, OL3)
        wide = kind not in ('idle', 'empty')
        s.rect(x + 2, ey + (1 if wide else 2), x + 5, ey + 5, G['2']); s.rect(x + 3, ey + (2 if wide else 3), x + 4, ey + 4, G['4'])
        lid = ROTR[3]
        if kind == 'empty': s.rect(x, ey, x + n - 1, ey + 3, ROTR[3]); s.rect(x, ey + 4, x + n - 1, ey + 4, OL3)
        for k in range(-1, n + 1):                                 # heavy lids: the cloud itself hangs over them
            d = n - 1 - k if side > 0 else k
            for q in range(-3, (1 if not wide else -1) + (d > 5)): s.px(x + k, ey + q + (1 if d > 4 else 0) - (1 if d < 2 else 0), ROTR[4] if q == -3 else lid)
    # the mouth: a top row of teeth and nothing under it
    my = ey + 10; hw = {'idle': 13, 'empty': 8, 'tell': 15 + 2 * b, 'rain': 20}[kind]; dp = {'idle': 5, 'empty': 2, 'tell': 7 + 3 * b, 'rain': 9}[kind]
    for x in range(-hw, hw + 1):
        a = 1 - (abs(x) / (hw + 1)) ** 3
        for q in range(int(dp * a) + 1): s.px(CX + x, my + q + int(2.4 * (x / hw) ** 2), OL3)
        for q in range(max(1, int(dp * a)) - (dp - 4), int(dp * a) + 1):
            if q > 2 and abs(x) < hw - 2: s.px(CX + x, my + q, G['1'] if (x + q) % 2 or kind == 'idle' else G['2'])
    for i, x in enumerate(range(-hw + 2, hw - 2, 4)):
        n = (4, 3, 5, 3, 4, 2)[i % 6] if wide else (3, 2, 3, 2, 3, 2)[i % 6]; y0 = my + int(2.4 * (min(abs(x), abs(x + 2)) / hw) ** 2)
        s.rect(CX + x, y0, CX + x + 2, y0 + n - 1, FACE[3]); s.rect(CX + x + 2, y0, CX + x + 2, y0 + n - 1, FACE[2]); s.px(CX + x + (i % 2) * 2, y0 + n - 1, OL3)
    # the ones it has swallowed, still up in the towers. asleep until it fills; then they are all shouting
    for x, y in ((46, 19), (78, 15), (98, 27), (25, 31)):
        o = up + (0 if not wide else -1)
        if kind == 'empty': o += 5
        s.rect(x - 2, y + o - 2, x + 7, y + o - 2, ROTR[3])
        if wide: s.rect(x, y + o + 4, x + 5, y + o + 6 + (kind == 'tell'), OL3); [s.px(x + q, y + o + 4, FACE[3]) for q in (0, 2, 4)]
        for d in (0, 5):
            s.rect(x + d - 1, y + o, x + d + 1, y + o + (1 if not wide else 2), OL3); wide and s.px(x + d, y + o + 1, G['4'])
    # rain
    base = my + dp
    if kind == 'empty':
        for i in range(3): s.px(CX - 5 + i * 5, base + 4 + (i * 9 + b * 5) % 14, G['2'])
    if kind == 'idle':
        for i in range(7):                                         # it leaks
            x = CX - 11 + i * 4; y = base + (i * 11 + b * 6) % 24; s.px(x, y, G['3']); s.px(x, y + 1, G['2'])
    if kind == 'tell':
        for i in range(11 + 6 * b):
            x = CX - 14 + (i * 7) % 29; s.px(x, base + (i * 5) % (5 + 3 * b), G['4'] if i % 3 == 0 else G['3'])
    if kind == 'rain':
        r = random.Random(31 + b)
        for x in range(CX - hw - 3, CX + hw + 4):
            e = abs(x - CX) / (hw + 3); y = base - 3 - int(5 * e)
            while y < FLOOR - 1:
                n = r.randint(3, 9) if e < .7 else r.randint(1, 4); c = G['4'] if e < .25 and r.random() < .5 else G['3'] if r.random() < .55 else G['2']
                for q in range(n):
                    if y + q < FLOOR: s.px(x, y + q, c)
                y += n + (r.randint(1, 3) if e < .5 else r.randint(3, 8))
        for i in range(30):                                        # it hits
            a = r.uniform(math.pi, 2 * math.pi); q = r.uniform(.8, 1.35); s.px(CX + math.cos(a) * 27 * q, FLOOR + math.sin(a) * 8 * q, G['3'] if i % 3 else G['4'])
        for x in range(-28, 29):
            h = 2 * math.sqrt(1 - (x / 29) ** 2)
            for q in range(int(-h), int(h) + 1): s.px(CX + x, FLOOR + q, G['3'] if (x + q + b) % 4 == 0 else G['2'] if abs(x) < 20 else G['1'])
    # where it will land: the floor says so first
    if kind == 'tell':
        for k in range(120):
            a = k * math.pi / 60
            for q, c in ((1, G['3'] if b else G['2']),) + (((.72, G['2']),) if b else ()):
                if (k // 3) % 2 == 0 or b and q == 1: s.px(CX + 29 * q * math.cos(a), FLOOR + 3.4 * q * math.sin(a), c)
    P.fumes(s, 81 + b, 12, (3, 5, W - 4, 64))
    for x in (52, 66, 78):                                         # still a reek: vapour curling off the top
        if x in top:
            for k in range(1, 6): s.px(x + (k // 2 % 2) * (1 if b else -1), top[x] - k, G['3'] if k < 4 else G['2'])
    s.shadow(CX, FLOOR, 36, 3, 120)
    return s


if __name__ == '__main__':
    for f in FRAMES: thunderhead(f).final().save(f'{OUT}/thunderhead-{f}.png'.replace('//', '/'))
