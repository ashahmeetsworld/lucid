"""TASTE, one look for all of it (draft for Ashah, 26 Dec). The lit thing is a harmless lure. Its shadow is the monster: far too big, deep like water at night, and maybe all one thing.
python3 taste_shadow.py -> taste-shadow/*.png (rest, rise)"""
import os, math
import numpy as np
from scipy.ndimage import distance_transform_edt as edt
import taste_kit as T
from taste_kit import L, C, BAYER, K, PLUM, VIO, LIL, PK, PKD, PKK, PKL, GO, GOD, CY, CYD, GR, CR, glow
from PIL import Image
OUT = T.HERE + '/taste-shadow/'; os.makedirs(OUT, exist_ok=True)
N0, N1, N2, N3 = '#07050f', '#0e0a1c', '#1b1332', '#2c1f50'
H1 = lambda x, y: ((x * 374761393 + y * 668265263) ^ (x * y * 1274126177)) % 1000 / 1000
def deep(m, lure=None, cs=(PKK, PKD, PK), reach=70, stars=.012, gap=7, ph=0):
    """The one material. Black water with ripples running in from its edge; the lure's colour lies on the nearest ripples; slow lights far down."""
    a = np.array(m.im)[..., 3] > 0; d = edt(np.pad(a, 1))[1:-1, 1:-1]; gy, gx = np.gradient(edt(np.pad(a, 1)))
    gx, gy = gx[1:-1, 1:-1], gy[1:-1, 1:-1]; wide = min(22, max(5, d.max() * 1.1)); out = L(m.w, m.h)
    for y, x in zip(*np.nonzero(a)):
        x, y = int(x), int(y); v = d[y, x]; w = v + 1.1 * math.sin(x * .11 + y * .07 + ph) + .8 * math.sin(y * .17 - x * .05); near = 0; e = (BAYER[y % 4][x % 4] - 7.5) / 60; lit = (gx[y, x] * .75 + gy[y, x] * .65) * max(0, 1 - v / wide) + e; c = N3 if lit > .62 else '#1f1639' if lit > .36 else '#140e27' if lit > .12 else N0
        if lure: near = max(0, 1 - math.hypot(x - lure[0], y - lure[1]) / reach)
        if near:
            f = (gx[y, x] * (x - lure[0]) + gy[y, x] * (y - lure[1])) / (math.hypot(x - lure[0], y - lure[1]) + .1) * max(0, 1 - v / wide) * near + e
            c = cs[1] if f > .5 and v < 4 else cs[0] if f > .24 else c
        if v > 2 and w % gap < 1.05: c = VIO if c == N3 else N3 if v < 9 else N2
        if v > 2 and near and w % gap < 1.05 and near * 16 > BAYER[y % 4][x % 4] * .8: c = cs[1] if near > .55 else cs[0]
        if v <= 1.2: c = (cs[2] if near > .62 else cs[1]) if near > .3 else LIL if not a[max(0, y-1), x] or not a[y, max(0, x-1)] else N3
        if v > 4 and H1(x, y) < stars: c = (LIL, PKL, CR, '#7fd8dc', VIO)[int(H1(y, x) * 5)]
        out.px(x, y, c)
    return out
def eclipse(s, x, y, r, open_=1., c=GO, cd=GOD):            # its eye: a ring of light round nothing. the same one, wherever you meet it
    ry = max(1, r * open_); s.ell(x, y, r + 2, ry + 2, N0); glow_in(s, x, y, r + 7, cd); s.ell(x, y, r, ry, c); s.ell(x, y, r - 1.6, max(.2, ry - 1.6), K); s.ring(x, y, r, ry, CR, 200, 285)
    if open_ > .5 and r > 4: s.px(x, y, c)
def glow_in(s, x, y, r, c, k=.75):                          # a glow that lies on the shadow itself
    for j in range(-r, r + 1):
        for i in range(-r, r + 1):
            d = math.hypot(i, j) / r
            if d < 1 and s.on(int(x + i), int(y + j)) and BAYER[int(y + j) % 4][int(x + i) % 4] < (1 - d) * 16 * k: s.px(x + i, y + j, c)
def curve(P, n=14):                                         # a smooth line through points, so nothing has an elbow unless it should
    P = [P[0]] + list(P) + [P[-1]]; o = []
    for a, b, c, d in zip(P, P[1:], P[2:], P[3:]):
        for i in range(n): t = i / n; o.append(tuple(.5 * (2*b[k] + (c[k]-a[k])*t + (2*a[k]-5*b[k]+4*c[k]-d[k])*t*t + (3*b[k]-a[k]-3*c[k]+d[k])*t**3) for k in (0, 1)))
    return o + [P[-1]]
def pool(s, cx, cy, rx, ry, c, cd, ph=0):                   # where the shadow lies on the ground
    m = L(s.w, s.h); m.ell(cx, cy, rx, ry, K)
    for y in range(s.h):
        for x in range(s.w):
            if m.on(x, y):
                d = math.hypot((x-cx)/rx, (y-cy)/ry); m.px(x, y, cd if (d * 5 + ph * .5) % 1 < .16 and (x + y) % 11 > 2 else N0)
    m.ring(cx, cy, rx, ry, c, 0, 360, 1, 5); s.add(m)
def neoncat(s, x, y, b=0):                                  # the lure: a small, sweet neon sign of a cat, sitting. it never does a thing
    z = L(s.w, s.h); body = curve([(x-6, y-15), (x-9, y-7), (x-9, y)], 6) + [(x+8, y)] + curve([(x+8, y), (x+9, y-7), (x+6, y-15)], 6); tail = curve([(x+9, y-1), (x+16, y-2), (x+18, y-9), (x+14, y-14)], 8)
    head = [(x-8, y-18), (x-8, y-29), (x-3, y-25), (x+3, y-25), (x+8, y-29), (x+8, y-18), (x+5, y-14), (x-5, y-14), (x-8, y-18)]
    f = L(s.w, s.h); f.poly(body, N1); f.poly(head, N1); s.add(f); z.line(body, PK); z.line(tail, PK); z.line([(x-2, y), (x-2, y-7)], PKD); z.line([(x+2, y), (x+2, y-7)], PKD); z.line(head, CY); [z.px(*p, CR) for p in head]; [z.px(*p, PKL) for p in body[::3] + tail[::4]]; z.halo(PKK, 4, .8); s.add(z)
    for d in (-1, 1): s.rect(x + d*4 - 1, y-21 + b, 2, 2 - b, GO)
    s.px(x, y-18, PKL); s.px(x-1, y-17, CY); s.px(x+1, y-17, CY)
# ---------------------------------------------------------------- 1. the sweet
def sweet(rise, b=0):
    W, H = 170, 178; s = L(W, H); cx, gy = 84, 160; lx, ly = cx - 6, 126 if rise else 134
    if not rise:
        pool(s, cx, gy, 32, 8, PK, PKD, b); m = L(W, H)      # it's a puddle. it has the wrong shadow in it: fingers
        for q in (-20, -12, -4, 4, 12, 20): m.limb([(cx+q*1.15, gy+5-abs(q)*.12), (cx+q*.6, gy-3)], 1.5, .6, PKK)
        s.add(m); s.rect(cx-9, gy, 7, 1, GOD); s.rect(cx-8, gy+1, 5, 1, GO); glow(s, lx, ly, 20, GOD, .65); T.sweet(s, lx, ly, 0, 6); s.star(lx+9, ly-9, GO, 2); return s
    pool(s, cx+18, gy, 56, 10, PK, PKD); m = L(W, H)        # one arm, far too long, comes up out of the puddle behind the sweet and hangs its hand over it like a willow
    m.limb(curve([(cx+40, gy+2), (cx+56, 118), (cx+58, 74), (cx+44, 38), (cx+22, 26)]), 17, 9, K)
    F = (([(-26, 40), (-44, 60), (-44, 92), (-34, 124)], 5.6), ([(-15, 46), (-28, 74), (-28, 112), (-19, 146)], 5.8), ([(1, 48), (-1, 72), (2, 90), (-3, 100)], 5.6), ([(14, 44), (23, 74), (22, 112), (12, 146)], 5.8), ([(24, 34), (38, 52), (37, 80), (27, 104)], 6.6))
    s.add(deep(m, (lx, ly-26), (PKK, GOD, GO), 76).fade(gy-14, gy+6))
    for P, w in (F[0], F[4], F[2], F[1], F[3]):
        P = [(cx-6+x, y) for x, y in P]; f = L(W, H); f.limb(curve(P), w, .6, K); f.ell(*P[1], w+.6, w+1, K); f.ell(*P[2], w*.62+.8, w*.62+1.2, K); s.add(deep(f, (lx, ly), (PKK, GOD, GO), 62, .015, 5).outline(N0))
    p = L(W, H); p.poly(curve([(cx-36, 40), (cx-28, 24), (cx-8, 17), (cx+16, 19), (cx+26, 30), (cx+20, 44), (cx+4, 52), (cx-20, 52), (cx-36, 40)], 8), K); s.add(deep(p, (lx, ly), (PKK, GOD, GO), 100, .02))
    eclipse(s, cx-7, 35, 10, .8); glow(s, lx, ly, 22, GOD, .7); T.sweet(s, lx, ly, 0, 6); s.star(lx+9, ly-9, GO, 2); return s
# ---------------------------------------------------------------- 2. the cat
def cat(rise, b=0):
    W, H = 210, 212; s = L(W, H); gy = 196; x = 40
    if not rise:
        pool(s, x+16, gy, 30, 6, PKD, PKK, b); m = L(W, H); [m.limb([(x+6+i*8, gy), (x+12+i*10, gy+4)], 1, .5, PKK) for i in range(6)]; s.add(m); neoncat(s, x, gy, b); return s
    pool(s, x+58, gy, 88, 11, PK, PKD); lu = (x, gy-14); cs = (PKK, PKD, PK)
    B = curve([(x+26, 62), (x+48, 40), (x+78, 44), (x+104, 34), (x+124, 48)])                                                   # the same cat, stood up on legs like stilts, looking down at you
    legs = (([(x+68, 48), (x+80, 88), (x+66, 136), (x+72, gy-3)], 2), ([(x+100, 48), (x+94, 88), (x+104, 136), (x+94, gy-3)], 2), ([(x+34, 46), (x+44, 92), (x+30, 140), (x+42, gy)], 0), ([(x+54, 46), (x+60, 98), (x+48, 146), (x+58, gy+5)], 0), ([(x+112, 46), (x+124, 94), (x+108, 142), (x+116, gy+5)], 0), ([(x+124, 44), (x+146, 92), (x+128, 138), (x+138, gy)], 0))
    for P, k in legs:                                        # haunch, knee, ankle, and a paw set down very carefully
        f = L(W, H); Q = curve(P); n = len(Q); [f.ell(px, py, max(1.8, (12 if not k else 8) * (1 - i / n * 2.6) + 1), max(1.8, (13 if not k else 8) * (1 - i / n * 2.6) + 1), K) for i, (px, py) in enumerate(Q)]; [f.ell(px, py, 2.6, 4, K) for px, py in P[2:3]]; f.limb(Q[n//3:], 3.4, 1.7, K); px, py = P[-1]; f.ell(px-2, py, 4.6, 2.2, K); s.add(deep(f, lu, cs, 110, .012, 6).outline(N0) if not k else deep(f, None, stars=.01))
    t = L(W, H); t.limb(curve([(x+124, 48), (x+148, 40), (x+152, 18), (x+136, 8), (x+124, 16), (x+130, 24)]), 7, 1.6, K); t.limb([(x+110, 46), (x+126, 48)], 12, 8, K); s.add(deep(t, None, stars=.01))
    m = L(W, H); m.limb(B, 14, 13, K); m.limb(curve([(x+30, 46), (x+16, 46), (x+2, 60), (x-6, 80)]), 13, 6, K); m.poly(curve([(x+6, 54), (x+26, 32), (x+52, 23), (x+84, 25), (x+112, 26), (x+134, 38), (x+134, 58), (x+100, 60), (x+60, 60), (x+24, 64), (x+6, 54)], 8), K)
    hx, hy = x-8, 98; s.add(deep(m, lu, cs, 118, .014)); m = L(W, H); m.poly([(hx-17, hy-2), (hx-24, hy-36), (hx-8, hy-15), (hx+9, hy-15), (hx+27, hy-34), (hx+19, hy-2), (hx+12, hy+12), (hx+3, hy+23), (hx-1, hy+23), (hx-10, hy+12)], K); s.add(deep(m, lu, cs, 118, .014).outline(N0))
    eclipse(s, hx-7, hy, 5, .9); eclipse(s, hx+9, hy, 5, .9); eclipse(s, x+66, 44, 7, .35, PKL, PKD); eclipse(s, x+98, 44, 5, .3, PKL, PKD); neoncat(s, x, gy); return s
# ---------------------------------------------------------------- 3. the machine
def machine(rise, b=0):
    v = T.vend('idle1' if b else 'idle0'); W, H = 270, 262; s = L(W, H); ox, oy = 50, 132; cx = ox + 85; fl = oy + 114
    if not rise:
        s.add(v, ox, oy); return s
    lu = (cx, oy+50); cs = ('#12304c', CYD, CY); pool(s, cx, fl+4, 92, 11, CYD, '#12304c'); m = L(W, H)         # a hood as tall as the street. where the face should be, a doorway
    m.poly(curve([(cx-54, fl+4), (cx-50, 180), (cx-46, 120), (cx-36, 70), (cx-22, 28), (cx+2, 6), (cx+24, 28), (cx+38, 70), (cx+47, 120), (cx+52, 180), (cx+56, fl+4)], 10), K)
    for i, (P, c, cd) in enumerate((([(cx-22, 104), (cx-70, 62), (cx-98, 86), (cx-102, 126)], GR, '#2c6a3a'), ([(cx-26, 142), (cx-70, 116), (cx-82, 148), (cx-76, 186)], PK, PKD), ([(cx-14, 76), (cx-50, 26), (cx-84, 28), (cx-116, 62)], '#ff8a3a', '#9c4320'), ([(cx+22, 104), (cx+72, 60), (cx+102, 84), (cx+104, 128)], GO, GOD), ([(cx+26, 142), (cx+72, 118), (cx+86, 150), (cx+78, 190)], CY, CYD), ([(cx+14, 76), (cx+54, 24), (cx+88, 30), (cx+118, 66)], PKL, '#c04a86'))):
        x, y = P[-1]; f = L(W, H); f.limb(curve(P), 7, 2.2, K); f.ell(x, y, 5.4, 4.6, K); s.add(deep(f, (x, y+10), (N3, cd, c), 34, .012, 5)); glow(s, x, y+17, 14, cd, .85); T.bottle(s, x, y+19, c)
        for q in (-1, 1): h = L(W, H); h.limb(curve([(x+q*3, y), (x+q*9, y+7), (x+q*7, y+15), (x+q*3, y+19)], 6), 2.4, .8, K); s.add(deep(h, (x, y+16), (N3, cd, c), 26, 0, 9))
        T.bottle(s, x, y+18, c)
    s.add(deep(m, lu, cs, 128, .014, 8).fade(fl-26, fl+12))
    f = L(W, H); f.poly([(cx-15, 100), (cx-15, 58), (cx-12, 46), (cx-6, 37), (cx+1, 32), (cx+8, 37), (cx+14, 46), (cx+17, 58), (cx+17, 100)], K); a = np.array(f.im)[..., 3] > 0; d = edt(a)
    for y, x in zip(*np.nonzero(a)): q = d[y, x] + (BAYER[y % 4][x % 4] - 8) / 14; s.px(int(x), int(y), (GOD, '#5c2b34', PKK, '#2a0c2a', N1, K)[max(0, min(5, int(q / 1.7)))])
    eclipse(s, cx+1, 66, 8, 1.)
    s.add(v, ox, oy); return s
# ---------------------------------------------------------------- 4. the dealer, not an enemy
def dealer(rise, b=0):
    d_ = T.dealer('idle1' if b else 'idle0').im; W, H = 250, 200; s = L(W, H); cx = 125; gy = 188; pool(s, cx, gy-2, 74 if rise else 30, 9 if rise else 6, VIO, N3, b)
    if rise:
        lu = (cx, gy-44); cs = ('#3a1840', PKD, '#ff8a3a'); m = L(W, H)            # his shadow keeps his hat, and holds out his four hands
        m.poly(curve([(cx-62, gy), (cx-54, 146), (cx-46, 104), (cx-43, 80), (cx-26, 67), (cx, 56), (cx+26, 67), (cx+43, 80), (cx+46, 104), (cx+54, 146), (cx+62, gy)], 10), K); [m.poly([(cx+q-7, gy-4), (cx+q+7, gy-4), (cx+q, gy+(6 if q % 3 else 2))], K) for q in range(-55, 60, 11)]; m.ell(cx, 52, 21, 18, K);
        for i, (P, k) in enumerate(((([(20, 84), (60, 50), (86, 60), (100, 34)]), 0), (([(24, 104), (66, 98), (90, 122), (108, 100)]), 1))):
            for e in (-1, 1):
                Q = [(cx+e*x, y) for x, y in P]; x, y = Q[-1]; f = L(W, H); f.limb(curve(Q), 7, 2.4, K); [f.limb(curve([(x+q*.6, y), (x+q*1.3, y-7), (x+q, y-13)], 5), 1.5, .6, K) for q in (-6, -2, 2, 6)]; s.add(deep(f, (x, y-10), (N3, GOD, GO), 30, .015, 5))
                p = (0, 2)[k] if e < 0 else (5, 1)[k]; g = L(W, H); g.ell(x, y-14, 6, 6, CR); g.ell(x + (-7, -4, 0, 0, 4, 7)[p], y-14, 6 if p not in (2, 3) else 0, 6 if p not in (2, 3) else 0, '#3a2a52'); q = L(W, H); q.ell(x, y-14, 6, 6, K); g.clip(q); s.add(g); glow(s, x, y-14, 12, GOD, .7)       # a moon in every hand, each at a different age
        s.add(deep(m, None, stars=.022, gap=9).fade(gy-20, gy+8)); [s.add(deep(q, lu, ('#3a1840', PKD, '#ff8a3a'), 120, .01, 40).outline(N0)) for e in (-1, 1) for q in [L(W, H)] if q.poly([(cx+e*3, 104), (cx+e*7, 66), (cx+e*22, 70), (cx+e*31, 88), (cx+e*22, 92), (cx+e*26, 99)], K) is None]; [s.px(cx, y, GOD) or s.px(cx+1, y, GO) for y in (112, 122, 132)]
        h = L(W, H); h.poly([(cx-22, 42), (cx-18, 14), (cx-6, 18), (cx+8, 12), (cx+19, 15), (cx+22, 42)], K); h.rect(cx-22, 30, 45, 1, K); h.ell(cx, 42, 46, 7, K); s.add(deep(h, None, stars=.02, gap=6)); s.rect(cx-20, 35, 41, 2, PKD); s.ring(cx, 42, 46, 7, GOD, 5, 175); eclipse(s, cx-8, 57, 4, .9); eclipse(s, cx+8, 57, 4, .9)
    s.add(d_, cx - 33, gy - d_.height); return s
if __name__ == '__main__':
    for n, fn in (('sweet', sweet), ('cat', cat), ('machine', machine), ('dealer', dealer)): fn(False).im.save(f'{OUT}{n}-rest.png'); fn(True).im.save(f'{OUT}{n}-rise.png')
