"""Taste's mini boss, third drawing, from a blank page (Ashah, 26 Dec, 11:01pm): "a little less woman and a little more spirit". The lure in siren_iso.py is LOCKED ("looks perfect exactly like that").
No body, no arms, no dress: the neon pool pours upwards in long ribbons round nothing, narrow in the middle like an hourglass, and a still face hangs inside.
python3 -B spirit_iso.py -> pins/spirit-{rest,attack}-{front,left,right,back}.png"""
import math, os
import numpy as np
from iso import Scene
from judge_iso import smooth
from mourner_iso import wrap
H = os.path.dirname(os.path.abspath(__file__)); TAU = 2 * math.pi
PAL = dict(k='07051a', n='120a2c', N='1d1142', d='2f1c66', m='4b2f96', b='7a55d6', p='ff3f8e', P='9c1f63', q='4a1247', W='ffe3f1', w='f1dcff', s='bfa2e0', S='8a6cb8')
VIEWS = dict(front=0, left=80, right=-80, back=180)
SHAPE = [(0, 22), (4, 18.5), (9, 14), (15, 11.4), (21, 10.4), (27, 9), (33, 6.2), (38, 4.8), (43, 5.8), (49, 8.6), (53, 8.6), (57, 5.4), (60, 3.4), (62, 4)]


def spirit(yaw=0, up=False):
    s = Scene(PAL, yaw=yaw, w=200, h=170, ox=100, oy=134, size=1); Y = s.yaw; rad = lambda z: float(np.interp(z, *zip(*SHAPE)))
    def pool(q, x, y):
        e = math.hypot(q[0], q[1]); a = math.atan2(q[1], q[0]); return 'p' if e > 24.6 else 'P' if any(abs(e - 26 * k) < .8 and math.sin(a * 2 + k * 9) > .1 for k in (.4, .66, .86)) else 'k'
    s.part(); A = np.linspace(0, TAU, 49); C = [(26 * math.cos(a), 26 * math.sin(a), 0) for a in A]
    for a, b in zip(C, C[1:]): s.tri([(0, 0, 0), a, b], 'k', pool)
    swell = lambda z: 1 + ((.3 * math.exp(-((z - 50) / 9) ** 2) + .16 * math.exp(-(z / 14) ** 2)) if up else 0)
    sway = lambda z: (.8 * math.sin(z / 12), 3.6 * math.sin(z / 62 * TAU * .8 + .5) - 1)
    tw = .075 if up else .062; n = 3; open_ = .5 if up else .3; ph = 2.6
    def ribbon(a, z, x, y):
        t = ((a + ph - z * tw * (1.3 - z / 200)) * n / TAU) % 1; w = (1 - open_ * (.5 + .5 * math.sin(min(z, 60) / 62 * math.pi))) / 2 * min(1, .25 + z / 13); e = w - abs(t - .5)
        if e < 0: return ''
        r = rad(z); px = e * TAU / n * r; inside = math.cos(wrap(a - Y)) < -.04; c = wrap(a - Y); u = (t - .5) / max(w, .01)
        if inside: return 'q' if px < 1.4 or u < -.3 else 'n'
        if px < 1.15: return 'p' if u < 0 or z < 14 else 'P'
        if z < 9: return 'P' if u < .2 else 'q'
        if abs(u + .28) < .09 and z > 16: return 'b' if c < .2 else 'm'
        return 'm' if u < -.28 and c < .5 else 'd' if u < .35 else 'N'
    zs = np.arange(0, 63, 3); s.rev([(rad(z) * swell(z), z, *sway(z)) for z in zs], ribbon, k=96)
    # a face with nobody behind it, floating where a head would be
    f0, l0 = sway(62); f0 += 1.5; l0 -= .5; b0 = 3 if up else 1
    def face(a, z, x, y):
        if abs(a) > 1.45: return ''
        if math.cos(wrap(a - Y)) < 0: return 'n'
        return 'w' if wrap(a - Y) < .35 else 's' if wrap(a - Y) < 1 else 'S'
    s.rev([(.5, 60 + b0, f0 + 2.2, l0), (3.6, 62.6 + b0, f0 + 2, l0), (5.8, 66.4 + b0, f0 + 1.4, l0), (7.2, 71 + b0, f0 + .6, l0), (6.8, 76 + b0, f0 - .4, l0), (4, 80 + b0, f0 - 1.4, l0), (0, 81.4 + b0, f0 - 2, l0)], face, k=48)
    # hair like ink let go in water: one big wave over the face and away, never hanging
    tone = lambda u: 'm' if u < .16 else 'd' if u < .5 else 'N' if u < .93 else 'P'
    hair = lambda pts, w=1.: s.chain(smooth([(f + f0, l0 + l * (1.25 if up else 1), z + b0 + (.28 * max(0, l) if up else 0), r * w) for f, l, z, r in pts], 6), tone=tone, rim='p')
    hair([(4, -1.5, 79, 2.6), (2, 3, 82.4, 4), (-2, 9, 82, 4.8), (-4, 15, 77.6, 4.4), (-6, 20.5, 71, 3.6), (-7, 25, 66, 2.5), (-7, 30, 65, 1.4), (-7, 34, 68, .5)])
    hair([(3.6, 0, 80, 2.8), (5, -5, 77.6, 3.2), (3, -8.8, 71, 3.2), (0, -10, 62, 2.9), (-1, -12.6, 54, 2.2), (-1, -17, 49, 1.3), (-1, -21, 49.6, .5)])
    hair([(-5, -5, 72, 4.4), (-6, 2, 77, 5.4), (-7, 9, 74, 5.4), (-8, 13.6, 66, 4.8), (-9, 16, 57, 4), (-9, 20, 49, 3), (-8, 26, 45, 1.8), (-8, 31, 46, .6)])
    hair([(-6, -3, 70, 4.4), (-8, 4, 68, 5), (-9, 8.4, 59, 4.4), (-10, 9, 49, 3.4), (-10, 12, 40, 2.4), (-10, 17, 35, 1.2), (-9, 20, 35, .5)])
    hair([(3, 3, 80, 2.4), (4, 7, 76, 2.8), (2.6, 9, 69, 2.6), (.6, 9.4, 61, 2), (0, 12, 55, 1.2), (0, 15, 53, .5)])
    if up:                                                          # the pool reaches up for you as well
        for d, h in ((-1, 0), (1, -5)):
            s.chain(smooth([(8, d * 15, 0, 3.6), (12, d * 24, 6, 3.4), (13, d * 29, 16, 3), (12, d * 29, 27 + h, 2.4), (11, d * 24, 34 + h, 1.6), (11, d * 20, 34 + h, .6)], 6), tone=lambda u: 'P' if u < .22 else 'd' if u < .6 else 'N' if u < .9 else 'P', rim='p')
    im = s.img(); p = im.load(); C_ = lambda c: s.P[c] + (255,)
    for d in (-1, 1):                                               # closed eyes, long lashes. it isn't looking at anyone
        a = d * .48
        if math.cos(wrap(a - Y)) > .35:
            x, y, _ = s.proj((f0 + .6 + 7.2 * math.cos(a), l0 + 7.2 * math.sin(a), 71 + b0)); x, y = round(x), round(y)
            for i, j in ((-1, 0), (0, 1), (1, 0), (2 * d, -1)): p[x + i, y + j] = C_('k')
    if math.cos(Y) > .1:                                            # a small mouth, open when she sings
        x, y, _ = s.proj((f0 + 7.4, l0, 65 + b0)); x, y = round(x), round(y); p[x, y] = p[x + 1, y] = C_('p')
        if up:
            for i in (-1, 0, 1, 2):
                for j in (-1, 0, 1, 2): p[x + i, y + j] = C_('k' if i in (0, 1) and j in (0, 1) else 'p') if (i in (0, 1) or j in (0, 1)) else p[x + i, y + j]
    for u, v, c in ((-24, -26, 'p'), (-19, -44, 'P'), (22, -34, 'p'), (17, -52, 'P'), (-27, -14, 'P'), (27, -18, 'p'), (-14, -34, 'p')):       # neon falling upwards
        if not p[100 + u, 134 + v][3]: p[100 + u, 134 + v] = C_(c)
    return im


def build(): return {(q, v): spirit(y, q == 'attack') for q in ('rest', 'attack') for v, y in VIEWS.items()}


if __name__ == '__main__':
    for (q, v), i in build().items(): i.save(f'{H}/pins/spirit-{q}-{v}.png'); print(q, v, i.crop(i.getbbox()).size)
