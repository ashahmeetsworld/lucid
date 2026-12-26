"""Ego's archer, the old one Ashah kept, party-sized in the one camera. python3 -B archer_iso.py -> pins/archer-iso-{pose}-{view}.png"""
import math, os
import numpy as np
from iso import Scene
from judge_iso import smooth
from mourner_iso import wrap
H = os.path.dirname(os.path.abspath(__file__))
PAL = dict(k='07071a', n='12114a', d='2c2a86', m='4a46c4', b='726cec', t='a7a2ff', c='6cecf4', C='2f8fb8', w='f4fdff'); PX = lambda c: tuple(int(PAL[c][i:i + 2], 16) for i in (0, 2, 4)) + (255,)
VIEWS = dict(front=15, left=80, right=-70, back=195)


def archer(yaw=15, up=False):
    s = Scene(PAL, yaw=yaw, w=100, h=90, ox=50, oy=62, size=.92); Y = s.yaw
    def robe(a, z, x, y):
        b = wrap(a - Y); c = 'm' if b < -.35 else 'd'
        if any(abs(wrap(a - f)) < .09 for f in (.75, -.8, 2.3, -2.2)) and z < 17: c = 'n'
        if 18.2 < z < 19.6: c = 'n'
        if z < 7: return ('' if z < 2 else 'k') if (x + y) % 2 else c
        return c
    s.chain(smooth([(-3, -3, 25, 2.8), (-6, -10, 21, 3), (-9, -17, 17, 2.8), (-11, -24, 18, .8)]), tone='m', rim='b')                                 # the scarf
    s.rev([(9, 0), (8, 8), (6.6, 18), (6.6, 24), (5, 29)], robe, rim='b')
    def hood(a, z, x, y):
        if abs(a) < 1.02 * math.sqrt(max(0, 1 - ((z - 33.5) / 5.2) ** 2)): return 'k'
        return 'b' if z > 38 and wrap(a - Y) < .4 else 'm' if wrap(a - Y) < .1 else 'd'
    s.rev([(5, 26.5, .5), (7, 30, 1), (7.4, 35, .5), (6, 39.5, -.5), (3, 42, -1.5), (0, 43, -2)], hood, rim='b')
    grip = np.array((12., 14, 24)) if up else np.array((9., 13, 17)); lean = np.array((-.1, .15, 1.)) if up else np.array((.15, .3, .94)); lean /= np.linalg.norm(lean); out = np.array((.6, .8, 0)) if up else np.array((.45, .9, 0)); out /= np.linalg.norm(out)
    s.chain([(0, 6, 25, 2.8), tuple(grip) + (2.1,)], tone='m', rim='b')
    pull = np.array((1., -7, 25)); s.chain([(0, -6.5, 25, 2.8), (4, -11, 23 if up else 17, 2.4), tuple(pull if up else np.array((5, -9, 10))) + (2,)], tone='m', rim='b')
    im = s.img(); p = im.load()
    def line(a, b, c, dash=0):
        (x0, y0, _), (x1, y1, _) = s.proj(a), s.proj(b); n = int(max(abs(x1 - x0), abs(y1 - y0))) + 1
        for k in range(n + 1): p[int(x0 + (x1 - x0) * k / n), int(y0 + (y1 - y0) * k / n)] = PX(c)
    behind = math.cos(Y) < 0
    bow = [grip + lean * (14.5 * math.sin(t)) - out * (8 * (1 - math.cos(t))) for t in np.linspace(-1.25, 1.25, 11)]
    if not (behind and up):
        for a, b in ((bow[0], pull), (pull, bow[-1])) if up else ((bow[0], bow[-1]),): line(a, b, 'C')
        for a, b in zip(bow, bow[1:]): line(a, b, 't')
        if up:
            tip = grip + (grip - pull) / np.linalg.norm(grip - pull) * 6
            for o in (0, .9): line(pull + (0, 0, o), tip + (0, 0, o), 'w' if o else 'c')
        for q in (bow[0], bow[5], bow[-1]):
            x, y, _ = s.proj(q); x, y = int(x), int(y); p[x, y] = PX('w')
            for u, v in ((1, 0), (-1, 0), (0, 1), (0, -1)): p[x + u, y + v] = PX('c')
    if not behind:                                                                                                                       # a face made of stars, and one constellation down the robe
        for f, l, z, c in ((8, -2.6, 34.5, 'c'), (8, 1.4, 34.5, 'c'), (8.3, 2.6, 32, 't'), (8, -1, 31, 'c'), (8, .5, 37, 't')):
            x, y, _ = s.proj((f, l, z)); p[int(x), int(y)] = PX(c)
        for f, l, z in ((6.8, -3.4, 23), (6.8, 2.6, 23), (7.2, 0, 17), (8.2, -2.6, 10)):
            x, y, _ = s.proj((f, l, z)); p[int(x), int(y)] = PX('w')
    return im


if __name__ == '__main__':
    for pose in ('rest', 'attack'):
        for v, y in VIEWS.items(): i = archer(y, pose == 'attack'); i.save(f'{H}/pins/archer-iso-{pose}-{v}.png'); print(pose, v, i.crop(i.getbbox()).size)
