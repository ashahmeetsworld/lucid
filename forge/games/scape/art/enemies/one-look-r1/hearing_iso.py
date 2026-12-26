"""Hearing's wheel, bell and hanging one in the one camera. The skulls and the white faces are the exact pixels Ashah kept.
python3 -B hearing_iso.py -> pins/{wheel,bell,hanging}-iso-{pose}.png"""
import math, os, sys
import numpy as np
from PIL import Image
from iso import Scene
from judge_iso import smooth
from mourner_iso import wrap
H = os.path.dirname(os.path.abspath(__file__)); X = lambda h: tuple(int(h[i:i + 2], 16) for i in (0, 2, 4)) + (255,)
src = open(H + '/../sheet-r1/sheet.py').read().split('def trim(i)')[0].split('sys.path.insert')[0]; keep = sys.argv; sys.argv = ['x', os.path.abspath(H + '/../../../../../..'), '/tmp', '0']
G_ = dict(__file__=H + '/../sheet-r1/sheet.py', __name__='sheet'); exec(src, G_); sys.argv = keep
D2 = {a: b for a, b, *_ in G_['D2']}; cut = lambda i: i.crop(i.getbbox())
BELL, HANG = [cut(i) for i in D2['great skull-flame: the bell']], [cut(i) for i in D2['THE HANGING ONE (boss), lifted']]; WHEEL = cut(Image.open(H + '/hearing-wheel.png').convert('RGBA'))


def only(im, box, cols):
    i = im.crop(box); p = i.load(); C = {X(c) for c in cols}
    for y in range(i.height):
        for x in range(i.width):
            if p[x, y] not in C: p[x, y] = (0, 0, 0, 0)
    return cut(i)


BONE = ('050b10', 'dfe9e6', '9fb3b0', 'defde3', '050a14', 'eef3df', '8fa79f')
SK = only(WHEEL, (29, 6, 40, 19), BONE); BIG = only(BELL[0], (21, 54, 42, 78), BONE); YELL = only(BELL[2], (11, 49, 32, 78), BONE)


def wheel(yaw=28, up=False):
    """a wheel standing up and rolling, so it needs a real side: yaw 0 is face on, 90 is edge on"""
    s = Scene(dict(k='050a14', d='0b3a44', N='0f4c56', m='35c9a0', w='d8ffe2'), yaw=yaw, w=110, h=110, ox=55, oy=88, size=1.0); cz, n = 35, 7; spin = .35 * up
    def blade(q, x, y):
        a, r = math.atan2(q[2] - cz, q[1]) + spin, math.hypot(q[1], q[2] - cz)                # each blade is a sickle: fat by its skull, trailing out to a point past the next one
        for k in range(n):
            t = ((a - 2 * math.pi * k / n) % (2 * math.pi)) / (2 * math.pi / n) / 1.55
            if t < 1:
                out = 24 + 11 * t; th = 11 * (1 - t) ** .75 + .6
                if out - th < r < out: return 'k' if r > out - .9 or r < out - th + .9 else 'w' if out - 2.4 > r > out - 3.8 and .15 < t < .8 else 'm' if r > out - max(3.4, th * .5) else 'N'
        return ''
    A = np.linspace(0, 2 * math.pi, 49)
    for f in (-2, -.6, 1.6):                                                             # its thickness, back to front
        s.part()
        for a, b in zip(A, A[1:]): s.tri([(f, 0, cz), (f, 36 * math.cos(a), cz + 36 * math.sin(a)), (f, 36 * math.cos(b), cz + 36 * math.sin(b))], 'd', blade if f > 1 else lambda q, x, y: 'd' if blade(q, x, y) else '')
    im = s.img(); p = im.load(); c = math.cos(s.yaw)
    for t in range(0, 360, 6):                                                                # the ringing in the middle
        for r, col in ((8, 'm'), (4.5, 'w')) + (((12, 'w'),) if up else ()):
            if (t // 30) % 3 and abs(c) > .3: x, y, _ = s.proj((2.5, r * math.cos(math.radians(t)), cz + r * math.sin(math.radians(t)))); p[int(x), int(y)] = X(s_ := dict(m='35c9a0', w='d8ffe2')[col])
    x, y, _ = s.proj((2.5, 0, cz)); [p.__setitem__((int(x) + i, int(y) + j), X('d8ffe2')) for i in (0, 1) for j in (0, 1)]
    for k in sorted(range(n), key=lambda k: -math.sin(2 * math.pi * k / n)):
        a = 2 * math.pi * (k + .15) / n - spin; x, y, _ = s.proj((3, 21 * math.cos(a), cz + 21 * math.sin(a))); im.alpha_composite(SK, (int(x) - SK.width // 2, int(y) - SK.height // 2))
    return im


def bell(yaw=10, up=False):
    s = Scene(dict(k='050b10', g='0db9b6', y='47f4c2', Y='94f7d5', e='c1f7dd', w='defde3'), yaw=yaw, w=110, h=130, ox=55, oy=108, size=.86); Y = s.yaw; tip = -7 if up else 0
    sway = lambda z: tip * (z - 40) / 25
    def metal(a, z, x, y):
        b = wrap(a - Y); v = z + 2.5 * (b < -.3) - 3 * (b > .7)
        if abs(z - 53) < .8: return 'y'
        t = 'g' if z < 37 else 'y' if v < 41 else 'Y' if v < 48 else 'e' if v < 60 else 'w'; nx = dict(g='y', y='Y', Y='e', e='w', w='w')[t]
        return nx if (x + y) % 2 and (v % 7) > 4 else t
    s.rev([(21, 34, 0, sway(34)), (19, 38, 0, sway(38)), (14.5, 44, 0, sway(44)), (13, 56, 0, sway(56)), (11, 63, 0, sway(63)), (6, 68, 0, sway(68)), (0, 70, 0, sway(70))], metal, k=48)
    im = s.img(); p = im.load(); base = im.copy().load()
    for y in range(110):                                                                      # the outline burns instead of being black
        for x in range(110):
            if base[x, y] == X('050b10'): p[x, y] = X('47f4c2')
    lx, ly, _ = s.proj((0, sway(72), 70)); lx, ly = int(lx), int(ly)
    for t in range(0, 360, 12):
        for r in (3, 4): p[int(lx + r * math.cos(math.radians(t))), int(ly - 3 + r * math.sin(math.radians(t)))] = X('defde3')
    b0 = im.copy().load(); rng = np.random.RandomState(4 + up)
    for x in range(1, 109):                                                                    # flames licking off its shoulders and rim
        ys = [y for y in range(130) if b0[x, y][3]]
        if ys and (x * 7 + up) % 5 in (0, 3):
            h = 3 + rng.randint(0, 6) + 6 * (abs(x - lx) < 2)
            for j in range(h): p[x, max(0, ys[0] - j)] = X('defde3' if j < h - 2 else '94f7d5')
            if h > 4 and x < 108: p[x + 1, ys[0] - 1] = p[x + 1, ys[0] - 2] = X('c1f7dd')
    face = YELL if up else BIG; x, y, _ = s.proj((3, 3 if up else 0, 16)); sk = face.copy()
    if math.cos(Y) < -.2:                                                                      # from behind it's only bone
        q = sk.load()
        for j in range(4, sk.height - 1):
            for i in range(2, sk.width - 2):
                if q[i, j][3] and q[i, j] in (X('050b10'), X('defde3')) and all(q[i + u, j + v][3] for u, v in ((1, 0), (-1, 0), (0, 1), (0, -1))): q[i, j] = X('dfe9e6')
    im.alpha_composite(sk, (int(x) - sk.width // 2, int(y) - sk.height // 2 + 1)); b0 = im.copy().load()
    for y in range(1, 129):
        for x in range(1, 109):
            if not b0[x, y][3] and (x + y) % 2 and any(b0[x + u, y + v][3] for u, v in ((1, 0), (-1, 0), (0, 1), (0, -1))): p[x, y] = X('0db9b6')
    if up:
        for t in range(-60, 61, 5):                                                            # ringing
            for r in (33, 38):
                for d in (-1, 1):
                    if (t // 5) % 4 and 0 <= (x := int(55 + d * r * math.cos(math.radians(t)))) < 110: p[x, int(66 + r * .8 * math.sin(math.radians(t)))] = X('94f7d5')
    return im


def hanging(yaw=0, up=False):
    s = Scene(dict(k='050509'), yaw=yaw, w=130, h=130, ox=65, oy=108, size=.86); Y = s.yaw; rng = np.random.RandomState(7); blk = lambda *_: 'k'; dz = -5 if up else 0
    s.rev([(13, 34 + dz), (21, 40 + dz), (25, 50 + dz), (23, 60 + dz)] + ([(21, 72 + dz), (18, 80 + dz), (10, 87 + dz)] if up else [(16, 68), (12, 76), (9, 82)]), blk)
    for a in np.arange(0, 6.28, .21):                                                          # hair, hanging towards the floor
        r = 23 - 6 * rng.rand(); z = 26 - 14 * rng.rand() + dz; s.chain([(r * math.cos(a), r * math.sin(a), 46 + dz, 1.6), (r * math.cos(a), r * math.sin(a), z, .5)], tone='k')
    for i, a in enumerate(np.arange(0, 6.28, .57)):                                            # and what holds it up, going into the dark over the room
        c, d = math.cos(a), math.sin(a); r = 20 + 16 * rng.rand(); top = 106 + 5 * rng.rand()
        s.chain(smooth([(7 * c, 7 * d, 76 + dz, 2.8), (8 * c, 9 * d, 88, 2), (9 * c, r * .55 * d, 98, 1.5), (9 * c, r * d, top, .8)]), lambda q, x, y: '' if q[2] > 101 and (x + y) % 2 else 'k', tone='k')
    im = Image.new('RGBA', (130, 130)); p = im.load()                                          # the shadow under it: how you know where it is
    for y in range(130):
        for x in range(130):
            e = ((x - 65) / 25) ** 2 + ((y - 108) / 14.2) ** 2
            if e < .62 or e < 1 and (x + y) % 2: p[x, y] = (5, 5, 9, 150)
    im.alpha_composite(s.img())
    if math.cos(Y) > .2:
        F = HANG[2 if up else 0]; w = only(F, (0, 0) + F.size, ('f2f4ff',)); w = w.resize((max(1, round(w.width * .92 * (.35 + .65 * math.cos(Y)))), w.height), 0); x, y, _ = s.proj((20, 0, 62 + dz)); body = s.img().load(); q = w.load(); x, y = int(65 - 13 * math.sin(Y) - w.width / 2), int(y - w.height / 2 - (7 if up else 3)); p = im.load()
        for j in range(w.height):
            for i in range(w.width):
                if q[i, j][3] and all(body[x + i + k, y + j][3] for k in (-2, 0, 2)): p[x + i, y + j] = q[i, j]
    return im


if __name__ == '__main__':
    V = dict(wheel=dict(front=28, left=62, right=-62, back=152), bell=dict(front=10, back=190), hanging=dict(front=0, left=35, right=-35, back=180))
    for n, f in (('wheel', wheel), ('bell', bell), ('hanging', hanging)):
        for pose in ('rest', 'attack'):
            for v, y in V[n].items(): i = f(y, pose == 'attack'); i.save(f'{H}/pins/{n}-iso-{pose}-{v}.png'); print(n, pose, v, i.crop(i.getbbox()).size)
