from engine import *
LIME = (184, 255, 58, 255)
def leg(sp, hip, knee, ankle, rt, rs, mat, shoe, toe=7, mat_shin=None, heel=2, sole_h=4, shoe_soft=1.2, flat_y=84):
    sp.cap(hip, knee, rt, rs + 0.6, mat)
    sp.cap(knee, ankle, rs + 0.4, rs - 0.3, mat_shin or mat)
    ax, ay = ankle
    sp.poly([(ax - heel - 1, ay - 1), (ax + 2, ay - 1.5), (ax + toe - 1, flat_y - sole_h + 1), (ax + toe, flat_y), (ax - heel - 1, flat_y)], shoe, shoe_soft)
def arm(sp, sh, el, hd, ru, rf, mu, mf, fist='skin', fr=2.6):
    sp.cap(sh, el, ru, ru - 0.3, mu)
    sp.cap(el, hd, rf, rf - 0.2, mf)
    sp.ell(hd, fr + 0.2, fr, fist)
def bolt(sp, pts, c=LIME):
    for a, b in zip(pts, pts[1:]): sp.ln(a, b, c)
def eye(sp, x, y, c=None, brow=True, w=2):
    for i in range(w): sp.px(x + i, y, c or ink())
    if brow:
        for i in range(w + 1): sp.px(x - 1 + i, y - 1, ink())
def pattern(sp, mat, fn, rgba, mix=1.0):
    import numpy as np
    for y in range(sp.owner.shape[0]):
        for x in range(sp.owner.shape[1]):
            o = sp.owner[y, x]
            if o >= 0 and sp.parts[o]['mat'] == mat and fn(x, y):
                c = sp.img.getpixel((x, y))
                sp.px(x, y, tuple(int(c[i] * (1 - mix) + rgba[i] * mix) for i in range(3)) + (255,))
def chain(sp, pts, lite=(255, 214, 102, 255), dark=(150, 96, 30, 255)):
    import math
    seq = []
    for (a, b) in zip(pts, pts[1:]):
        n = int(max(abs(b[0] - a[0]), abs(b[1] - a[1]))) or 1
        for i in range(n):
            seq.append((round(a[0] + (b[0] - a[0]) * i / n), round(a[1] + (b[1] - a[1]) * i / n)))
    for i, p in enumerate(seq): sp.px(p[0], p[1], lite if i % 2 == 0 else dark)
