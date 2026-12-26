"""Smell's sitter, the redraw Ashah kept, built in the one camera at boss size. python3 -B sitter_iso.py -> pins/sitter-iso-{pose}.png"""
import math, os
from iso import Scene
from judge_iso import smooth
from mourner_iso import wrap
H = os.path.dirname(os.path.abspath(__file__))
PAL = dict(k='05090d', d='1a4a45', m='2f7d6b', g='6d9c86', e='d3efc4', b='a5782a', Y='c9ffa6', y='43ee74', G='17a052'); PX = lambda c: tuple(int(PAL[c][i:i + 2], 16) for i in (0, 2, 4)) + (255,)


def sitter(up=False, yaw=8):
    s = Scene(PAL, yaw=yaw, w=170, h=150, ox=85, oy=118, size=.84); Y = s.yaw; sd = lambda q: q[1] * math.cos(Y) - q[0] * math.sin(Y)
    half = lambda c: (lambda q, x, y: 'm' if sd(q) < c else 'd')
    if up:                                                                                   # four more arms, from behind
        for d in (-1, 1):
            t = 'm' if d < 0 else 'd'
            s.chain([(-9, d * 16, 40, 6), (-10, d * 40, 46, 5), (-6, d * 47, 72, 4)], tone=t, rim='g' if d < 0 else 'm'); s.chain([(-6, d * 47, 75, 3.6), (-6, d * 47.5, 81, 2.8)], tone='e')
            s.chain([(-5, d * 19, 30, 6), (-2, d * 43, 24, 5), (4, d * 54, 42, 4)], tone=t, rim='g' if d < 0 else 'm'); s.chain([(4, d * 54, 45, 3.6), (4, d * 54.5, 50, 2.8)], tone='e')
    s.chain(smooth([(2, -39, 8, 8), (12, -26, 9, 10), (19, -9, 7, 7.5), (20, 0, 6, 7), (19, 9, 7, 7.5), (12, 26, 9, 10), (2, 39, 8, 8)]), lambda q, x, y: 'k' if abs(abs(q[1] + (q[2] - 8) * .8) - 24) < 1 and q[2] > 5 else 'm' if sd(q) < -14 or q[2] > 14 and sd(q) < 8 else 'd', rim='g')
    def body(a, z, x, y):
        b = wrap(a - Y)
        if abs(abs(a) - .42) < .045 and z > 20: return 'k'
        return 'm' if b < -.55 or .05 < abs(a) < .4 and b < .1 and z > 22 else 'd'
    s.rev([(22, 8), (24, 20), (22, 34), (16, 45), (7, 50)], body, rim='g')
    for d in (-1, 1): s.chain(smooth([(3, d * 19, 41, 6.5), (9, d * 25, 27, 7), (22, d * 17, 19, 6), (27, d * 6, 19, 5)]), half(d * 21), rim='g' if d < 0 else None)
    s.chain([(29, -5, 20, 4.6), (30, 0, 20.5, 5), (29, 5, 20, 4.6)], lambda q, x, y: 'g' if q[2] < 18 else 'e')
    s.rev([(5, 48), (5, 55)], lambda a, z, x, y: 'g' if wrap(a - Y) < 0 else 'k')
    def bowl(a, z, x, y): return 'e' if z > 82.2 else 'g' if -1.0 < wrap(a - Y) < -.88 and z > 62 else 'm' if wrap(a - Y) < -.25 else 'd'
    s.rev([(6, 53), (12.5, 58), (17, 67), (19.5, 84)], bowl, k=56); s.rev([(19.4, 84), (16.8, 84)], lambda a, z, x, y: 'e' if wrap(a - Y) < .6 or abs(wrap(a - Y)) > 2 else 'm', k=56); s.glow.add(s.n); s.rev([(16.9, 83.8), (0, 82)], lambda a, z, x, y: 'k', k=40); s.glow.add(s.n)
    sticks = ((3, -7, 96), (-2, 0, 102), (3, 7, 94))
    for f, l, z in sticks: s.chain([(f, l, 82, .85), (f, l, z, .85)], tone='b')
    im = s.img(); p = im.load(); at = lambda f, l, z: tuple(int(v) for v in s.proj((f, l, z))[:2])
    def dab(x, y, rows):
        for j, r in enumerate(rows):
            for i, c in enumerate(r):
                if c != '.': p[x + i - len(r) // 2, y + j] = PX(c)
    for l in (-7.8, 7.8):                                                                    # shut, or wide open
        x, y = at(16, l, 71); dab(x, y - (4 if up else 1), ('..kkkk..', '.keeeek.', 'keekkeek', 'keyyyyek', 'keyyyyek', 'keekkeek', '.keeeek.', '..kkkk..') if up else ('k.....k', '.k...k.', '..kkk..', '.k.k.k.'))
    for f, l, z in sticks:
        x, y = at(f, l, z)
        if up: dab(x, y - 10, ('...G...', '...G...', '..Gy...', '..yyG..', '.GyyG..', '.GyYyG.', '.yYYyG.', '.yYYyG.', '..yYy..', '...b...'))
        else: dab(x, y - 1, ('.Y.', '.y.'))
    if up: x, y = at(24.5, 0, 35); dab(x, y - 6, ('...yyyyy...', '..y.....y..', '.y..GGG..y.', 'y..G...G..y', 'y.G..Y..G.y', 'y.G.YYY.G.y', 'y.G..Y..G.y', 'y..G...G..y', '.y..GGG..y.', '..y.....y..', '...yyyyy...'))
    for d in (-1, 1):                                                                        # the beads around it, which open into rings
        for l, z in ((29, 104), (42, 88), (50, 66), (50, 44)) if not up else ((28, 112), (45, 112), (62, 82), (64, 40)):
            x, y = 85 + int(d * l * .84), int(118 - z * .7); dab(x, y - 3, ('..kkkkk..', '.keeeeek.', 'keekkkeek', 'kekkykkek', 'kekyYykek', 'kekkykkek', 'keekkkeek', '.keeeeek.', '..kkkkk..') if up else ('.kkk.', 'kmkkk', 'mmkkk', 'kmkkk', '.kkk.'))
    return im


if __name__ == '__main__':
    for n in ('rest', 'attack'): i = sitter(n == 'attack'); i.save(f'{H}/pins/sitter-iso-{n}.png'); print(n, i.crop(i.getbbox()).size)
