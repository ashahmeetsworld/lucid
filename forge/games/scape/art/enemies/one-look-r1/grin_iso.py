"""Smell's grin, the look Ashah kept, rebuilt party-sized in the one camera. python3 -B grin_iso.py -> pins/grin-iso-{pose}-{view}.png"""
import math, os
from iso import Scene
from mourner_iso import PAL, VIEWS, wrap
H = os.path.dirname(os.path.abspath(__file__))


REST = ("..yy.....yy..", "..yY.....Yy..", ".............", "y...........y", "yYyyyyyyyyyYy", ".YwkwkwkwkwY.", ".ykYkYkYkYky.", ".yYkYkYkYkYy.", "..yyyyyyyyy..")
OPEN = ("..Yw.....wY..", "..yw.....wy..", ".............", "y...........y", "yYyyyyyyyyyYy", "yYwkwkwkwkwYy", ".yYkYkYkYkYy.", ".ykgkkkkkgky.", ".ygkkkkkkkgy.", ".ykYkYkYkYky.", ".yYwkwkwkwYy.", "..yyyyyyyyy..")


def grin(yaw=12, up=False):
    s = Scene(PAL, yaw=yaw, w=70, h=70, ox=35, oy=54, size=1); Y = s.yaw
    def skin(a, z, x, y):
        b = wrap(a - Y)
        if z < 7: return '' if (x + y) % 2 or z < 1.5 else 'g'                          # it stands on smoke
        return 'd' if b < -.3 else 'N' if b < .6 else 'n'
    s.rev([(6, 0), (6.6, 6), (7.8, 9), (8.4, 14), (8.4, 22), (7.8, 27), (5.4, 30), (0, 31)], skin, rim='m', k=48)
    im = s.img(); p = im.load(); x0, y0, _ = s.proj((0, 0, 31)); x0, y0 = int(x0), int(y0)
    for dx, h in ((-5, 3), (-4, 5), (-3, 3), (-2, 6), (-1, 4), (0, 7 + 2 * up), (1, 5), (2, 3), (3, 6 + up), (4, 4), (5, 2)):         # the flame it wears
        for k in range(h):
            q = y0 + 3 + abs(dx) // 3 - k
            p[x0 + dx, q] = PAL_('G' if k == h - 1 or abs(dx) == 5 else 'Y' if k < 2 and abs(dx) < 3 else 'y')
    if math.cos(Y) > .1:                                                                # the face, placed by hand so every tooth stays clean, sliding round as it turns
        F = OPEN if up else REST; mid = 34.5 - 6.2 * math.sin(Y)
        for j, row in enumerate(F):
            for i, c in enumerate(row):
                x, yy = round(mid + (i - 6) * (.55 + .45 * math.cos(Y))), y0 + 8 + j
                if c != '.' and p[x, yy][3] and p[x - 1, yy][3] and p[x + 1, yy][3]: p[x, yy] = PAL_(c)
    return im


PAL_ = lambda c: tuple(int(PAL[c][i:i + 2], 16) for i in (0, 2, 4)) + (255,)

if __name__ == '__main__':
    for pose in ('rest', 'attack'):
        for v, y in VIEWS.items(): i = grin(y, pose == 'attack'); i.save(f'{H}/pins/grin-iso-{pose}-{v}.png'); print(pose, v, i.crop(i.getbbox()).size)
