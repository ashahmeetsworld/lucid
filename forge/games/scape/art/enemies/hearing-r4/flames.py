#!/usr/bin/env python3
"""Scape D2 HEARING round 4: three great skull-flames (mini-boss, ~2x the boy).
Each is a different body made of the same fire as the picks: the bell, the choir, the buried one.
Run: python3 flames.py -> native PNGs beside this file (or in $OUT)."""
import os, sys, math, random, importlib.util
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
OUT = os.environ.get('OUT', HERE)
FR = ('idle0', 'idle1', 'tell')


def load(name, path):
    a = sys.argv[:]; sys.argv = [a[0], '/tmp/picks_v02_out']
    spec = importlib.util.spec_from_file_location(name, path)
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); sys.argv = a
    return m


P = load('picks', HERE + '../hearing-r1/picks_v02.py')
FL, HOT, hx = P.FL, P.FL_HOT, P.hx
K = hx('050b10')
N4 = ((1, 0), (-1, 0), (0, 1), (0, -1))


def tongue(on, x, y, h, w, lean=0.0, curl=0.0):
    """one tapering lick of fire standing on (x, y)"""
    for k in range(int(h) + 1):
        t = k / h; hw = max(0.5, w * (1 - t) ** 0.8)
        mx = x + lean * t + math.sin(t * 3.1) * curl
        for xx in range(int(mx - hw - 1), int(mx + hw + 2)):
            if abs(xx + .5 - mx) <= hw: on.add((xx, int(y - k)))


def burn(s, on, pal, lo, hi):
    """the picks' fire: pale at the tips, mint in the middle, green then teal where it is thick and low"""
    for x, y in on:
        q = (lo - y) / max(1, lo - hi) + (0.05 if (x + y) % 2 else -0.05)
        c = 'w' if q > .74 else 'l' if q > .5 else 'm' if q > .3 else 'g' if q > .1 else 't'
        if q <= .5 and any((x + a, y + b) not in on for a, b in N4): c = {'m': 'l', 'g': 'm', 't': 'g'}.get(c, c)
        s.px(x, y, pal[c])


def edge_line(sk, c):
    for x, y in [(x, y) for y in range(sk.h) for x in range(sk.w) if not sk.on(x, y) and any(sk.on(x + a, y + b) for a, b in N4)]:
        sk.p[x, y] = c


def embers(s, seed, n, x0, x1, y0, y1, pal):
    r = random.Random(seed)
    for _ in range(n):
        x, y = r.randint(x0, x1), r.randint(y0, y1)
        if not s.on(x, y): s.px(x, y, pal['l']); s.px(x, y + 1, pal['m'])


# ================================================================ 1) THE BELL
def bell(f):
    """a bell cast out of fire, hung from nothing, with a skull for its clapper. Idle: it sways and makes no sound.
    Tell: the skull swings out to the lip, jaw open. Then it rings."""
    s = P.S(76, 90); t = f == 'tell'; pal = HOT if t else FL
    sw = {'idle0': -2, 'idle1': 2, 'tell': 3}[f]; seed = FR.index(f)
    cx, top, lip = 38, 27, 58
    on = set(); hole = set()
    def prof(u):                                                  # round shoulder, straight waist, a lip that kicks out
        return 12.5 * math.sqrt(min(1, 1 - (1 - min(1, (u + .04) * 3.4)) ** 2)) + 2 * u + 9 * max(0, (u - .62) / .38) ** 2
    for y in range(top, lip + 1):
        u = (y - top) / (lip - top); m = cx + sw * (u - .3); w = prof(u)
        for x in range(s.w):
            if abs(x + .5 - m) <= w: on.add((x, y))
    lm = cx + sw * .7
    for y in range(lip - 5, lip + 7):                             # the mouth, seen from under it: a dark oval inside a burning rim
        for x in range(s.w):
            d = ((x + .5 - lm) / 23.5) ** 2 + ((y + .5 - lip) / 6) ** 2
            if d <= 1: on.add((x, y))
            if ((x + .5 - lm) / 20) ** 2 + ((y + .5 - lip - .5) / 3.9) ** 2 <= 1: hole.add((x, y))
    # headstock: a loop of fire it hangs by, and the crown burning off its shoulders
    hc = cx - sw * .3
    for y in range(top - 9, top + 1):
        for x in range(s.w):
            d = math.hypot((x + .5 - hc) / 5.2, (y + .5 - top + 3.5) / 5)
            if .55 < d <= 1.0: on.add((x, y))
    r = random.Random(20 + seed)
    for i, dx in enumerate((-9, -6.5, 6.5, 9, 0)):
        tongue(on, hc + dx, top + (4 if abs(dx) > 7 else 1) - (9 if dx == 0 else 0), r.randint(7, 11) + 1 * t, 1.6, dx * .25 + r.uniform(-1, 1), r.uniform(-1, 1))
    for side in (-1, 1):                                          # licks off the flanks, sweeping up
        for y, h in ((37, 7), (48, 9), (56, 7)):
            u = (y - top) / (lip - top)
            tongue(on, cx + sw * (u - .3) + side * (prof(u) - 1), y, h + r.randint(-1, 2), 1.7, side * 3.5, side * .8)
    m = cx + sw * .7
    for i in range(-10, 11, 3):                                   # the lip drips fire
        for k in range(r.randint(1, 4)): q = lip + int(5.5 * math.sqrt(max(0, 1 - (i * 2 / 23) ** 2))); on.add((int(m + i * 2), q + k)); on.add((int(m + i * 2) + 1, q + k - 1))
    burn(s, on, pal, lip + 7, top - 8)
    for x, y in hole:                                             # inside: a dark band, then black, like the picks' ring
        e = min(abs(x - a) + abs(y - b) if (a, b) not in hole else 9 for a in range(x - 2, x + 3) for b in range(y - 2, y + 3))
        s.px(x, y, pal['t'] if e <= 1 else hx('0b2f33') if e == 2 and y < lip else K)
    for y0 in (top + 10, top + 12, lip - 8):                      # cast lines, bowed round the body
        for x in range(s.w):
            u = (y0 - top) / (lip - top); mm = cx + sw * (u - .3); d = (x + .5 - mm) / prof(u)
            y = y0 + int(round(2 * math.sqrt(max(0, 1 - d * d))))
            if abs(d) < 1 and (x, y) in on and (x, y) not in hole: s.px(x, y, pal['g' if y0 != top + 12 else 'w'])
    # the clapper: a cord of fire and the skull
    if t:                                                         # the whole bell is thrown over by the swing
        o = P.S(s.w, s.h)
        for x in range(s.w):
            for y in range(s.h):
                if s.on(x, y): o.px(x, y + round((x - cx) * .16), s.p[x, y])
        s = o
    h = P.hungry_skull(pal, jaw=5 if t else 1)                    # the same hungry skull, a size up: wider brow, deeper sockets
    xs = [0, 1, 2, 2, 3, 4, 4, 5, 6, 7, 8, 9, 10, 10, 11, 12, 12, 13, 14]; ys = sorted(list(range(h.h)) + [2, 5, 8, 9])
    sk = P.S(len(xs) + 2, len(ys) + 2)
    for j, y in enumerate(ys):
        for i, x in enumerate(xs):
            if not h.on(x, y): continue
            dup = (i and xs[i - 1] == x) or (j and ys[j - 1] == y)
            sk.px(i + 1, j + 1, K if dup and h.p[x, y] == pal['e'] else h.p[x, y])   # keep the pupils one hard point
    edge_line(sk, K)
    kx = cx + (-15 if t else -sw * 1.5); ky = 53 if t else 59
    for k in range(ky - 52):                                      # it hangs on a short stem from up inside the mouth
        for d in (-1, 0, 1): s.px(kx + d, 55 + k, pal['g' if d else 'l'])
    s.paste(sk, int(kx) - 10, ky)
    P.halo(s, 5 + seed, [pal['t'], pal['d'], hx('124a49')], depth=4)
    if t:                                                         # the ring leaving it: broken arcs
        for R, c in ((32, 'l'), (36, 'g')):
            for a in range(0, 360, 2):
                if (a // 8) % 3 == 0 or abs(math.sin(math.radians(a))) > .75: continue
                x, y = cx + math.cos(math.radians(a)) * R, 54 + math.sin(math.radians(a)) * R * .8
                if s.get(int(x), int(y)) == P.T or s.get(int(x), int(y)) in (pal['d'], hx('124a49')): s.px(x, y, pal[c])
    embers(s, 90 + seed, 5, 24, 52, 4, 16, pal)
    s.shadow(cx, 87, 17, 2, 90)
    return s


# ================================================================ 2) THE CHOIR
def face(s, x, y, mouth, pal):
    """a little singer: 7 wide, square sockets, mouth shut (0), humming (1), wide open (3)"""
    f = P.S(9, 12)
    f.ell(4.5, 4, 3.5, 3.4, pal['S']); f.rect(2, 5, 6, 7 + max(0, mouth - 1), pal['S'])
    f.rect(2, 3, 3, 4, K); f.rect(5, 3, 6, 4, K)
    f.px(6, 6, pal['s']); f.px(7, 5, pal['s'])
    if mouth == 0: f.px(3, 6, K); f.px(5, 6, K)
    else: f.rect(3, 6, 5, 5 + mouth, K)
    edge_line(f, pal['d'])
    s.paste(f, int(x) - 4, int(y))


def choir(f):
    """one great skull with its eyes shut, and everyone it has burned standing up out of its fire, singing on its breath.
    Idle: they take turns. Tell: the great eyes open and every mouth opens at once."""
    s = P.S(92, 86); t = f == 'tell'; pal = HOT if t else FL; seed = FR.index(f)
    cx, by = 46, 80
    cols = [(-32, 53, -4), (-22, 37, -3), (-11, 26, -1), (0, 17, 0), (11, 25, 1), (22, 39, 3), (32, 52, 4)]
    on = set(); r = random.Random(7 + seed)
    for y in range(50, by + 1):                                   # the bank of fire they stand in
        u = (y - 50) / (by - 50); w = 33 * math.sin(min(1, .25 + u * .9) * 1.57) * (1 - max(0, u - .72) * 1.5)
        for x in range(s.w):
            if abs(x + .5 - cx) <= w: on.add((x, y))
    sway = {0: .6, 1: -.6, 2: 0}[seed]; heads = []
    for i, (dx, hy, lean) in enumerate(cols):
        hy += (1 if (i + seed) % 2 else 0) - (1 if t else 0)
        hxp = cx + dx + sway * (i % 2 * 2 - 1)
        for y in range(hy + 4, 66):                               # a neck of fire down to the bank
            u = (y - hy - 4) / max(1, 62 - hy); x0 = hxp + (cx + dx * .72 - hxp) * u
            w = 3.0 + 1.6 * u + (.5 if (y + i) % 5 == 0 else 0)
            for x in range(int(x0 - w), int(x0 + w) + 1): on.add((x, y))
        for y in range(hy - 2, hy + 8):                           # a flame round each head
            for x in range(int(hxp - 6), int(hxp + 7)):
                if math.hypot((x + .5 - hxp) / 5.4, (y - hy - 3) / 6) <= 1: on.add((x, y))
        for d, h, w in ((-2.6, 6, 1.3), (.3, 8 + r.randint(-1, 1), 1.6), (2.8, 5, 1.2)):
            tongue(on, hxp + d, hy + 1, h, w, lean * .5 + r.uniform(-1, 1))
        heads.append((hxp, hy))
    burn(s, on, pal, by + 2, 4)
    for i in range(6):                                            # dark seams between the necks keep them separate people
        a, b = heads[i], heads[i + 1]; x = cx + (cols[i][0] + cols[i + 1][0]) * .37
        for y in range(max(a[1], b[1]) + 9, 67):
            for d in (0, 1):
                if (int(x) + d, y) not in on: continue
                if y < 57: s.p[int(x) + d, y] = P.T
                elif 1 <= i <= 4 and (d == 0 or y < 62): s.px(x + d, y, pal['d' if y < 62 else 't'])
    song = [0, 2, 0, 1, 2, 0, 1] if seed == 0 else [1, 0, 2, 0, 0, 2, 0]
    for i, (x, y) in enumerate(heads): face(s, x, y, 4 if t else song[i], pal)
    # the great skull
    k = P.S(34, 40); S0, S1 = pal['S'], pal['s']
    k.ell(17, 12, 13, 11.5, S0); k.rect(5, 14, 28, 19, S0); k.rect(8, 20, 25, 23, S0); 
    jaw = 26 + (6 if t else 0)
    k.rect(9, 24, 24, jaw + 1, K); k.rect(9, jaw, 24, jaw + 2, S0)
    for y in range(k.h):
        for x in range(k.w):
            if k.get(x, y) == S0 and (x > 25 or (x > 23 and y > 13) or (y in (18, 19) and x < 8)): k.p[x, y] = S1
    for side in (0, 1):
        x0 = 8 if side == 0 else 19
        if t:
            for x in range(x0, x0 + 7):                           # brows come down to the nose; one hard point of light in each
                inn = (x - x0) if side == 0 else (x0 + 6 - x)
                k.rect(x, 10 + (inn + 1) // 2, x, 18, K)
            k.rect(x0 + 2, 15, x0 + 3 + side, 16, pal['e']); k.px(x0 + (4 if side == 0 else 2), 16, pal['m'])
        else:                                                     # lids down: a heavy curved line with light leaking under
            k.rect(x0, 13, x0 + 6, 16, S1); k.rect(x0, 15, x0 + 6, 16, K); k.px(x0, 14, K); k.px(x0 + 6, 14, K)
            k.rect(x0 + 1, 17, x0 + 5, 17, pal['g']); 
    k.rect(16, 18, 17, 20, K); k.px(15, 20, K); k.px(18, 20, K)
    for x in range(9, 25, 3):                                     # chunky teeth, both rows
        k.rect(x, 22, x + 1, 24, S0 if x < 20 else S1); k.px(x + 2, 22, K); k.px(x + 2, 23, K)
        k.rect(x, jaw - 1, x + 1, jaw, S0 if x < 20 else S1)
    for q in ((14, 1), (14, 2), (13, 3), (14, 4), (14, 5), (13, 6), (22, 2), (23, 3), (23, 4), (24, 5)): k.px(*q, K)
    edge_line(k, pal['k']); s.paste(k, cx - 17, 53 - 7 * t)
    for i in range(11):                                           # fire laps up over its jaw
        x = cx - 25 + i * 5; h = r.randint(3, 7) + (0 if 3 < i < 8 else 3); o = set()
        tongue(o, x, by, h, 2.0, r.uniform(-1, 1)); burn(s, o, pal, by + 2, by - 16)
    P.halo(s, 15 + seed, [pal['t'], pal['d'], hx('124a49')], depth=4)
    embers(s, 60 + seed, 6, 24, 68, 2, 14, pal)
    s.shadow(cx, 82, 27, 2.2, 90)
    return s


# ================================================================ 3) THE BURIED ONE
def buried(f):
    """too big for the room: only the top of its skull has come up through the floor, and the mine's fire comes out of its eyes.
    Idle: banked, looking sideways. Tell: it heaves up to the teeth and both sockets erupt."""
    s = P.S(84, 80); t = f == 'tell'; pal = HOT if t else FL; seed = FR.index(f)
    cx, floor = 42, 72; up = {'idle0': 0, 'idle1': 1, 'tell': 9}[f]; r = random.Random(3 + seed)
    k = P.S(84, 80); S0, S1, S2 = pal['S'], pal['s'], FL['d']; oy = 48 - up
    k.ell(cx, oy, 24, 17, S0)                                      # the dome, wide and low
    k.rect(cx - 21, oy + 2, cx + 20, oy + 14, S0); k.ell(cx - 16, oy + 13, 7.5, 5, S0); k.ell(cx + 16, oy + 13, 7.5, 5, S0)   # temples, cheekbones
    k.rect(cx - 15, oy + 13, cx + 14, oy + 30, S0)                 # upper jaw
    for y in range(k.h):
        for x in range(k.w):
            if k.on(x, y) and (x > cx + 15 + (y < oy - 6) * -3 or y > oy + 14 and abs(x - cx) > 12): k.p[x, y] = S1
            elif k.on(x, y) and x > cx + 12 + (y < oy - 6) * -3 and (x + y) % 2: k.p[x, y] = S1
    for x, y in ((-24, -3), (-23, -4), (-23, -3), (-24, -2), (-15, -14), (-14, -14), (-14, -15), (-13, -15), (6, -17), (7, -17), (7, -16), (8, -16), (8, -17), (19, -10), (18, -11), (19, -11), (20, -9), (23, 1), (23, 2)):
        if k.ok(cx + x, oy + y): k.p[cx + x, oy + y] = P.T             # chips out of the dome
    for side in (-1, 1):                                           # sockets: big, square-cornered, brows dragging down to the nose
        for y in range(oy - 2, oy + 12):
            for x in range(cx - 20, cx + 20):
                dx = (x + .5 - cx) * side
                brow = oy - 1 + max(0, (11 - dx)) * .5
                if 3.5 < dx < 17 and brow <= y <= oy + 11 - (dx > 15) - (dx < 5): k.px(x, y, K)
    for y in range(oy + 9, oy + 15):                               # nose
        w = (y - oy - 8) * .5
        for x in range(cx - 3, cx + 3):
            if abs(x + .5 - cx) <= w: k.px(x, y, K)
    k.rect(cx - 15, oy + 21, cx + 14, oy + 32, K)
    for i, x in enumerate(range(cx - 15, cx + 12, 5)):             # six slab teeth, uneven, one broken
        n = (7, 8, 6, 8, 4, 7)[i]; c = S0 if x < cx + 5 else S1
        k.rect(x, oy + 19, x + 3, oy + 19 + n, c); k.rect(x + 1, oy + 20 + n, x + 2, oy + 20 + n, c); k.rect(x + 4, oy + 19, x + 4, oy + 21, K)
        k.rect(x + 3, oy + 20, x + 3, oy + 18 + n, S1)
    for pts in ([(-3, -17), (-4, -16), (-4, -15), (-3, -14), (-5, -13), (-6, -12), (-6, -11), (-5, -10), (-7, -9), (-8, -8), (-9, -7)],
                [(-6, -12), (-7, -13), (-8, -13), (-9, -14)], [(9, -14), (10, -13), (10, -12), (12, -11), (12, -10)], [(-20, 3), (-19, 4), (-19, 5), (-18, 6)]):
        for x, y in pts: k.px(cx + x, oy + y, K)
    edge_line(k, pal['k'])
    fire = set()                                                   # crown: a low ragged mane along the back of the dome
    for i in range(13):
        a = math.pi * (1.06 + .88 * i / 12); x, y = cx + math.cos(a) * 23, oy + math.sin(a) * 15 + 3
        h = (12 + 15 * math.sin(math.pi * i / 12)) * r.uniform(.55, 1.1)
        tongue(fire, x, y, h, 2.6, math.cos(a) * 4 + r.uniform(-1, 1), r.uniform(-1, 1))
    burn(s, fire, pal, oy + 8, oy - 36)
    s.paste(k, 0, 0)
    for side in (-1, 1):                                           # fire in the sockets
        ex = cx + side * 10; o = set()
        if not t:
            gx = ex + (-2 if seed == 0 else 2)
            s.rect(gx - 2, oy + 6, gx + 1, oy + 9, pal['g']); s.rect(gx - 1, oy + 7, gx, oy + 8, pal['e'])
            for dx in (-2, 1): s.px(gx + dx, oy + 5 - (dx == 1), pal['t'])
            for d in (-5, -3, 3, 5): s.px(ex + d, oy + 11, pal['t'])
        else:
            s.rect(ex - 5, oy + 5, ex + 4, oy + 10, pal['d']); s.rect(ex - 4, oy + 6, ex + 3, oy + 10, pal['t'])
            for d, h, w in ((-3, 15, 1.4), (0, 34, 2.4), (3, 19, 1.4)): tongue(o, ex + side * d, oy + 9, h, w, side * 3, side * 1.5)
            for x, y in {(x + a, y + b) for x, y in o for a, b in N4} - o:      # cut the jet out of the bone
                if y < oy + 6 and k.on(x, y): s.px(x, y, FL['d'])
            burn(s, o, HOT, oy + 12, oy - 34); s.rect(ex - 2, oy + 6, ex + 1, oy + 9, hx('ffffff'))
    for y in range(floor, s.h):                                    # the floor closes over it
        for x in range(s.w): s.p[x, y] = P.T
    for x in range(cx - 33, cx + 34):                              # the floor it broke through: heaved rock, no straight line anywhere
        e = abs(x - cx) / 33; low = int(4.5 * math.sqrt(max(0, 1 - e * e)) + r.choice((-1, 0, 0, 1)))
        h = r.choice((0, 0, 1, 2, 3)) if e < .9 else 0
        for y in range(floor - h, floor + max(1, low)):
            if y > floor and r.random() < .18: continue
            s.px(x, y, pal['t'] if y == floor - h and x % 3 == 0 else hx('16303a') if y == floor - h or (x * 3 + y * 5) % 7 == 0 else hx('0d1a20'))
    for x, y, w in ((cx - 27, floor - 2, 5), (cx + 21, floor - 1, 6), (cx - 11, floor + 2, 4), (cx + 6, floor + 2, 5)):       # slabs tipped up
        for j in range(3): s.rect(x + j, y - j, x + w - j // 2, y - j, hx('16303a' if j < 2 else '2a4a52'))
    o = set()
    for i in range(12):
        x = cx - 28 + i * 5 + r.randint(-2, 2); h = r.randint(1, 6) + (abs(i - 5.5) > 4) * 4 + 3 * t
        tongue(o, x, floor + r.randint(-1, 2), h, 1.5, r.uniform(-1, 1))
    burn(s, o, pal, floor + 1, floor - 14)
    P.halo(s, 25 + seed, [pal['t'], pal['d'], hx('124a49')], depth=3, box=lambda x, y: y < floor + 3)
    embers(s, 33 + seed, 6, 22, 62, oy - 38 if t else 14, oy - 26 if t else 26, pal)
    return s


GREAT = [('bell', bell), ('choir', choir), ('buried', buried)]


def sheet(ims, path, z=6, bg=(9, 11, 18, 255)):
    ims = [i.crop(i.getbbox()) for i in ims]; H = max(i.height for i in ims)
    o = Image.new('RGBA', (sum(i.width + 4 for i in ims) + 4, H + 8), bg); x = 4
    for i in ims: o.alpha_composite(i, (x, H + 4 - i.height)); x += i.width + 4
    o.resize((o.width * z, o.height * z), 0).save(path)


if __name__ == '__main__':
    boy = Image.open(HERE + '../master/boy-native.png').convert('RGBA')
    old = Image.open(HERE + '../d2-d3-v0.2/d2-great-skull-flame-idle0.png').convert('RGBA')
    want = sys.argv[1:] or [n for n, _ in GREAT]
    for n, fn in GREAT:
        if n not in want: continue
        ims = [fn(f).final() for f in FR]
        for f, im in zip(FR, ims): im.save(OUT + f'great-{n}-{f}.png'); print(n, f, im.getbbox())
        sheet([boy, old] + ims, f'/tmp/{n}.png', 4)
