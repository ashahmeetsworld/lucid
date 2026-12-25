"""Taste drawing kit: shading, neon, the vending machine front and the dealer, used by taste_shadow.py. The toothy grins in here were a try that was DROPPED (26 Dec, Ashah wants cosmic horror, not cartoon faces). Do not run it: it would write over taste/."""
import os, sys, math
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE + '/../deities-r1')
from kit import *
OUT = HERE + '/taste/'; os.makedirs(OUT, exist_ok=True); FR = ('idle0', 'idle1', 'tell'); OLD = HERE + '/../../../dungeon/act2/art/taste/'
K, INK, IN2, PLUM, VIO, LIL = '#0a0714', '#120e1e', '#1f1930', '#33244c', '#523a7c', '#8a66c0'
PK, PKD, PKK, PKL = '#ff2f86', '#a81c60', '#541238', '#ff9cc8'; GO, GOD, CY, CYD, GR, CR = '#ffc650', '#b0702c', '#48e0e8', '#1e6a8c', '#86ee5c', '#fff0d4'
def tube(s, pts, c, cd, on=True, dead=()):                  # a bend of neon: hot core, coloured glass, a stain of light round it
    for i, (a, b) in enumerate(zip(pts, pts[1:])): s.line([a, b], cd if (not on or i in dead) else c)
    if on: [s.px(x, y, CR) for i, (x, y) in enumerate(pts) if i not in dead]
def glow(s, x, y, r, c, k=.8):                              # light in the air round a lit thing
    for j in range(-r, r+1):
        for i in range(-r, r+1):
            d = math.hypot(i, j) / r
            if d < 1 and not s.on(int(x+i), int(y+j)) and BAYER[int(y+j) % 4][int(x+i) % 4] < (1-d) * 16 * k: s.px(x+i, y+j, c)
def bottle(s, x, y, c, lit=True):
    s.rect(x-2, y-6, 5, 8, K); s.rect(x-1, y-5, 3, 6, c); s.rect(x, y-8, 1, 3, c); s.rect(x-1, y-3, 3, 1, CR); s.px(x-1, y-5, CR)
def hand(s, x, y, d, c=IN2, e=PLUM):
    m = L(s.w, s.h); m.ell(x, y, 3, 3, c); [m.limb([(x+q, y), (x+q*1.7, y-5), (x+q*1.3, y-9)], 1.2, .6, c) for q in (-3, 0, 3)]; m.rim(e, d, -1); m.outline(K); s.add(m)
B0, B1, B2, B3, B4 = '#140d24', '#21173a', '#322452', '#493472', '#6c50a2'      # the hungry dark: five steps, so a body turns in the light
HOT = (PKD, PK, PKL, CR, CR); SEED = lambda x, y: (x * 7 + y * 13) % 5
def turn(m, dx=-1, dy=-1, w=(2, 5, 10), far=2, ramp=(B4, B3, B2, B1, B0)):            # give a flat shape its round: lit towards (dx, dy), gone on the far side
    on = [[m.on(x, y) for x in range(m.w)] for y in range(m.h)]; f = lambda x, y: 0 <= x < m.w and 0 <= y < m.h and on[y][x]; out = {}
    for y in range(m.h):
        for x in range(m.w):
            if not on[y][x]: continue
            n = next((k for k in range(1, w[2]+3) if not f(x+dx*k, y+dy*k)), 99); q = next((k for k in range(1, far+1) if not f(x-dx*k, y-dy*k)), 99); e = (BAYER[y % 4][x % 4] - 8) / 8
            out[x, y] = ramp[4] if q <= far else ramp[0] if n <= 1 else ramp[1] if n + e < w[0] + 1 else ramp[2] if n + e * 1.5 < w[1] else ramp[3] if n + e * 2 < w[2] else ramp[4]
    for (x, y), c in out.items(): m.px(x, y, c)
    return m
def light(m, lx, ly, r, cs):                                # a lamp's colour landing on a dark body, strongest on what's nearest
    for y in range(m.h):
        for x in range(m.w):
            if m.on(x, y):
                d = math.hypot(x-lx, y-ly) / r; v = (1-d) * len(cs) + (BAYER[y % 4][x % 4] - 8) / 16
                if d < 1 and v >= 1: m.px(x, y, cs[min(len(cs), int(v)) - 1])
    return m
def burn(s, m, ramp=HOT):                                   # fill a mask with light: white in the middle, deep at the edge
    cur = {(x, y) for y in range(m.h) for x in range(m.w) if m.on(x, y)}; d = 0
    while cur:
        nx = {(x, y) for x, y in cur if all(q in cur for q in ((x-1, y), (x+1, y), (x, y-1), (x, y+1)))}
        for x, y in cur - nx: s.px(x, y, ramp[min(len(ramp)-1, d)])
        cur = nx; d += 1
    return s
def eye(s, x, y, d, w=8, h=5, c=GO, core=CR):               # a slanted eye with nothing kind in it
    s.poly([(x, y+h-1), (x+d*w, y-1), (x+d*(w-1), y+h-1), (x+d*w//2, y+h+1)], K); s.poly([(x+d*2, y+h-2), (x+d*(w-1), y+1), (x+d*(w-2), y+h-2), (x+d*w//2, y+h-1)], c); s.rect(x+d*(w-3)-(d < 0), y+h-3, 2, 2, core)
def sweet(s, x, y, b, r=5):
    for d in (-1, 1): s.poly([(x+d*(r-1), y), (x+d*(r+5), y-4), (x+d*(r+4), y), (x+d*(r+5), y+4)], K); s.poly([(x+d*r, y), (x+d*(r+4), y-3), (x+d*(r+3), y), (x+d*(r+4), y+3)], GO); s.px(x+d*(r+3), y-2, CR); s.px(x+d*(r+2), y+1, GOD)
    s.ell(x, y, r, r, K); s.ell(x, y, r-1, r-1, GO); s.ell(x+1, y+1, r-2, r-2, '#e8963a'); s.ell(x-.5, y-.5, r-2, r-2, GO); s.ell(x-1, y-1, r-4 if r > 4 else 1, 1, CR); s.px(x-2, y-2, '#ffffff')
def claw(w, h, P, r0, r1, side=-1, nail=CR):                # one finger: shaded, knuckled, with a nail that has caught the light
    f = L(w, h); f.limb(P, r0, r1, B1); [f.ell(x, y, r0*.98+.5, r0*.9+.3, B1) for x, y in P[1:-1]]; turn(f, side, -1, (1, 3, 5), 1)
    for x, y in P[1:-1]: f.line([(x-1, y+1), (x+1, y+1)], B0)
    (ax, ay), (bx, by) = P[-2:]; n = math.hypot(bx-ax, by-ay) or 1; ux, uy = (bx-ax)/n, (by-ay)/n
    f.poly([(bx-uy*1.6, by+ux*1.6), (bx+uy*1.6, by-ux*1.6), (bx+ux*6, by+uy*6)], PKL); f.line([(bx, by), (bx+ux*5, by+uy*5)], nail); return f
def lurk(f):                                                # something sweet is floating over a puddle. the puddle is a hand, and the hand is hungry
    W, H = 92, 88; s = L(W, H); b = int(f == 'idle1'); t = f == 'tell'; cx, cy = 46, 77; g = L(W, H)
    g.ell(cx, cy, 33, 8, PKK); g.ell(cx, cy, 31, 7, B0); g.ell(cx, cy+1, 27, 5, K); g.ring(cx, cy, 33, 8, PK); g.ring(cx, cy, 32, 7, PKD, 20, 160); g.ring(cx, cy, 33, 8, PKL, 195, 262); g.ring(cx, cy, 37, 10, PKD, 10*b, 360+10*b, 1, 3); s.add(g)
    if not t:
        lx, ly = cx, 50 + b * 2
        for i in range(6): q = 15 - i * 3 + (i + b) % 2 * 2; q > 0 and s.rect(cx-q//2, cy-3+i, q, 1, (GOD, GO, CR, GO, GOD, GOD)[i])
        for q, k, h in ((-26, 1, 9), (-17, -1, 13), (19, 1, 12), (27, -1, 8)):                   # four fingertips, if you're looking
            m = claw(W, H, [(cx+q, cy+4), (cx+q*.99, cy-h*.45), (cx+q*.9, cy-h+(b if k > 0 else 0))], 3.2, 1.8, -1 if q < 0 else 1); light(m, lx, ly+8, 34, (B2, B3, GOD)); m.outline(K); m.fade(cy, cy+5); s.add(m)
        [s.rect(cx+q, cy+2, 4, 1, PK) or s.px(cx+q+1, cy+2, PKL) for q in (-10, 7)]
        for i, (x, y) in enumerate(((-9, -13), (10, -9), (-14, 2), (13, 4), (3, -17))): (i+b) % 2 and s.px(lx+x, ly+y, GO)
        glow(s, lx, ly, 19, GOD, .62); sweet(s, lx, ly, b, 6); s.star(lx+8, ly-9, GO, 2-b, '#ffffff'); return s
    lx, ly = cx, 44                                          # it opens under the sweet, and the whole palm is a mouth
    a = L(W, H); a.poly([(cx-13, 84), (cx-15, 70), (cx-22, 60), (cx-22, 46), (cx-15, 37), (cx-5, 34), (cx+8, 34), (cx+17, 39), (cx+22, 48), (cx+20, 61), (cx+14, 70), (cx+13, 84)], B1)
    for P, r, sd in (([(cx-14, 44), (cx-23, 27), (cx-22, 16), (cx-14, 10)], 4.4, -1), ([(cx-5, 38), (cx-9, 19), (cx-7, 8), (cx-2, 4)], 4.6, -1), ([(cx+6, 38), (cx+9, 19), (cx+10, 9), (cx+6, 4)], 4.6, 1), ([(cx+15, 43), (cx+25, 28), (cx+26, 18), (cx+19, 11)], 4.2, 1), ([(cx-17, 60), (cx-32, 51), (cx-37, 39), (cx-31, 31)], 4.8, -1)):
        q = claw(W, H, P, r, 2, sd); light(q, lx, ly, 31, (B3, GOD)); q.outline(K); s.add(q)
    turn(a, -1, -1, (2, 5, 12), 2); light(a, lx, ly+4, 27, (B3, PKK, PKD)); a.rim(PKD, 1, 0); a.outline(K); a.fade(73, 87)
    s.add(a); m = L(W, H); m.poly([(cx-17, 45), (cx-10, 50), (cx, 52), (cx+10, 50), (cx+17, 45), (cx+14, 58), (cx+7, 65), (cx-7, 65), (cx-14, 58)], PK); k = L(W, H).add(m); k.outline(K, True); s.add(k); burn(s, m, (PKL, PK, PKD, PKK, '#2a0820', K))
    for x, y, h in ((-13, 48, 4), (-8, 50, 5), (-3, 51, 6), (3, 51, 6), (8, 50, 5), (13, 48, 4)): s.poly([(cx+x-2, y), (cx+x+2, y), (cx+x, y+h)], CR)
    for x, y, h in ((-9, 62, 4), (-4, 64, 5), (2, 64, 5), (8, 62, 4)): s.poly([(cx+x-2, y), (cx+x+2, y), (cx+x, y-h)], PKL)
    s.line([(cx-5, 68), (cx-3, 74)], B0); s.line([(cx+6, 68), (cx+4, 73)], B0); [eye(s, cx+d*3, 38, d, 10, 5) for d in (-1, 1)]
    glow(s, cx, 23, 13, GOD, .7); sweet(s, cx, 23, 0, 5); s.star(cx+8, 15, GO, 1); s.ring(cx, cy, 33, 8, PK, 15, 165); s.ring(cx, cy, 33, 8, PKL, 60, 95); [s.star(x, y, PK, 0, PKL) for x, y in ((14, 70), (78, 69), (9, 63), (83, 60))]; return s
def cathead(hx, hy, W, H, mad=False):
    n = L(W, H); e = 3 if mad else 0
    n.poly([(hx-11, hy-3), (hx-11-e, hy-15+e), (hx-9-e, hy-17+e), (hx-3, hy-9), (hx+4, hy-9), (hx+10+e, hy-17+e), (hx+12+e, hy-15+e), (hx+12, hy-3), (hx+13, hy+2), (hx+8, hy+9), (hx+3, hy+(13 if mad else 11)), (hx-3, hy+(13 if mad else 11)), (hx-8, hy+9), (hx-12, hy+2)], B1); turn(n, -1, -1, (1, 4, 8), 2)
    for d in (-1, 1): n.poly([(hx+d*6, hy-9), (hx+d*(9+e), hy-14+e), (hx+d*10, hy-6)], PKK)
    return n
def cat(f):                                                 # the neon was never the cat. the cat is what the neon is keeping in
    W, H = 158, 84; s = L(W, H); b = int(f == 'idle1'); t = f == 'tell'; o = b; hx, hy = 72, 26+o
    B = [(22, 40+o), (32, 37+o), (45, 39+o), (56, 35+o)]; legs = [[(24, 42+o), (18, 57), (22, 66), (20, 77)], [(47+6, 40+o), (55, 58), (54, 77)]]; back = [[(30, 42+o), (28, 57), (33, 67), (32, 76)], [(60, 40+o), (63, 57), (63, 76)]]; T = [(20, 38+o), (11, 34+o), (6, 24+o), (8, 13+o), (16, 9+o), (21, 13+o)]
    NT = [(20, 32+o)] + T[1:]; NB = [(16, 34+o), (25, 29+o), (34, 28+o), (45, 31+o), (55, 26+o), (61, 23+o)]; NL = [[(16, 40+o), (13, 56), (17, 66), (15, 78)], [(50, 46+o), (51, 60), (50, 78)]]; NU = [(28, 47+o), (38, 48+o), (47, 46+o)]
    NH = [(hx-12, hy-2), (hx-11, hy-16), (hx-3, hy-9), (hx+4, hy-9), (hx+11, hy-16), (hx+13, hy-2), (hx+13, hy+3), (hx+8, hy+9), (hx+3, hy+12), (hx-3, hy+12), (hx-8, hy+9), (hx-12, hy+3), (hx-12, hy-2)]
    def neon(on):
        for P, c, cd in ((NT, PK, PKD), (NB, PK, PKD), (NL[0], PK, PKD), (NL[1], PK, PKD), (NU, PK, PKD), (NH, CY, CYD)):
            z = L(W, H); z.line(P, c if on else (PK if c == PK else '#2f9ab8'), 1); on and z.line([(x+1, y) for x, y in P], PKL if c == PK else CR, 1); on and z.outline(cd); z.halo(PKK if c == PK else CYD, 4 if on else 2, .75 if on else .5); s.add(z)
            if on: [s.rect(x, y, 2, 2, CR) for x, y in P[::2]]
        s.rect(T[-1][0]-1, T[-1][1], 4, 5, GOD); s.rect(T[-1][0]-1, T[-1][1], 4, 1, GO); s.star(T[-1][0]+1, T[-1][1]+8, GO, 1+b, CR)
    if not t:
        n = L(W, H)
        for P in back: q = L(W, H); q.limb(P, 4.6, 2.2, B0); q.ell(P[-1][0]+1, P[-1][1], 3.4, 2, B0); n.add(q)
        q = L(W, H); q.limb(T, 3, 1.6, B1); q.limb(B, 9, 8.6, B1); q.limb([B[-1], (hx-3, hy+4)], 8, 7, B1); [q.limb(P, 6, 2.4, B1) or q.ell(P[-1][0]+1, P[-1][1], 3.8, 2.2, B1) for P in legs]; turn(q, -1, -1, (1, 4, 9), 2); q.outline(K); n.add(q); n.outline(K); n.fade(70, 86, b); n.add(cathead(hx, hy, W, H).outline(K)); s.add(n); neon(f == 'idle1' or True)
        for d in (-1, 1): s.rect(hx+d*6-2, hy-1, 5, 4, GO); s.rect(hx+d*6-2, hy-1, 5, 1, CR); s.rect(hx+d*6, hy-1, 1, 4, K)
        s.poly([(hx-1, hy+4), (hx+2, hy+4), (hx, hy+6)], PKL); s.line([(hx-4, hy+8), (hx-2, hy+7), (hx, hy+6), (hx+3, hy+7), (hx+5, hy+8)], CY)
        for d in (-1, 1): s.line([(hx+d*10, hy+4), (hx+d*17, hy+3)], CYD); s.line([(hx+d*10, hy+6), (hx+d*16, hy+8)], CYD)
        return s
    neon(False)                                              # it has slipped out, and its lights are still standing there
    for P in ([(62, 19), (67, 23), (64, 27), (70, 32)], [(47, 31), (51, 37), (48, 41), (54, 47)]): s.line(P, GO); s.px(*P[1], CR)
    [s.star(x, y, GO, r, CR) for x, y, r in ((62, 17, 2), (33, 27, 1), (15, 57, 1), (51, 58, 2))]
    hx, hy = 127, 28; n = L(W, H); far = L(W, H); far.limb([(100, 42), (108, 55), (122, 62)], 6, 3, B0); far.ell(124, 62, 4, 3, B0); far.limb([(73, 48), (68, 62), (54, 70)], 6, 2.5, B0); far.rim(PKK, 0, 1); far.outline(K); n.add(far)
    q = L(W, H); q.limb([(66, 48), (58, 54), (50, 50), (45, 40)], 3.4, 1, B1); q.limb([(68, 45), (80, 35), (94, 32), (106, 35)], 11, 11.5, B1); q.limb([(104, 34), (120, 31)], 11, 9, B1); q.limb([(68, 48), (62, 63), (46, 72)], 7, 2.6, B1); q.limb([(106, 40), (122, 50), (138, 50)], 7.5, 3.4, B1); q.ell(140, 50, 5, 3.6, B1); turn(q, -1, -1, (1, 5, 11), 3); q.rim(PK, 0, -1, lambda x, y: x > 60); q.rim(PKD, 1, 1)
    for i in range(6): x = 76+i*5; q.line([(x, 28+abs(i-3)), (x-3, 24+abs(i-3))], PK)            # its back is up
    [q.line([(x, 36+i), (x-3, 45)], B0) for i, x in enumerate((84, 91, 98))]; q.outline(K); n.add(q)
    for y in range(H):
        for x in range(92):
            if BAYER[y % 4][x % 4] < (88 - x) * .42: n.im.putpixel((x, y), (0, 0, 0, 0))
    h = cathead(hx, hy, W, H, True); h.rim(PK, 0, -1); h.outline(K); n.add(h); n.halo(PKK, 4, .7); s.add(n)
    m = L(W, H); m.poly([(hx-9, hy+4), (hx-3, hy+5), (hx, hy+3), (hx+4, hy+5), (hx+10, hy+4), (hx+7, hy+13), (hx+3, hy+17), (hx-3, hy+17), (hx-7, hy+13)], PK); k = L(W, H).add(m); k.outline(K, True); s.add(k); burn(s, m, (PKL, PK, PKD, PKK, K))
    for x, z in ((-6, 6), (-1, 3), (2, 3), (7, 6)): s.poly([(hx+x-1, hy+5), (hx+x+1, hy+5), (hx+x, hy+5+z)], CR)
    for x in (-4, 5): s.poly([(hx+x-1, hy+16), (hx+x+1, hy+16), (hx+x, hy+12)], PKL)
    [eye(s, hx+d*2, hy-5, d, 10, 5) for d in (-1, 1)]; s.poly([(hx-1, hy+1), (hx+2, hy+1), (hx, hy+3)], PKL)
    for X, Y in ((143, 49), (127, 61)): [s.poly([(X, Y-2+z*2), (X+1, Y+z*2), (X+7-z, Y+1+z*3)], CR) for z in range(3)]
    return s
def vend(f):                                                # the last machine on a dead street. the front is lovely. the front is a door
    W_, H_ = 170, 128; s = L(W_, H_); b = int(f == 'idle1'); t = f == 'tell'; x0, y0 = 56, 26; W, HH = 58, 88; cs = (PK, GO, GR, CY, '#ff8a3a', PKL); dk = {PK: PKD, GO: GOD, GR: '#2f8a3c', CY: CYD, '#ff8a3a': '#9c4320', PKL: '#c04a86'}; fl = y0+HH
    p = L(W_, H_); p.ell(85, fl+3, 48, 9, B0)
    for i, q in enumerate((-1.45, -.7, .6, 1.5)): p.limb([(85+q*14, fl-2), (85+q*27, fl+4), (85+q*(35+(i+b) % 2*4), fl+9+(i % 2)*2)], 4, 1, B0)
    p.halo(PKK if t else CYD, 4, .7); p.fade(fl+4, 129, b); s.add(p)
    n = L(W_, H_); n.rect(x0, y0, W, HH, B2); n.rect(x0, y0, 5, HH, B3); n.rect(x0, y0, 1, HH, B4); n.rect(x0+W-11, y0, 11, HH, B1); n.rect(x0+W-3, y0, 3, HH, B0); n.rect(x0, fl-6, W, 6, B0); n.rect(x0, fl-7, W, 1, B3)
    for i, (x, y) in enumerate(((2, 78), (3, 30), (52, 70), (8, 76), (55, 12))): n.rect(x0+x, y0+y, 1, 3 + i % 3, B1); n.px(x0+x, y0+y-1, B4)
    n.outline(K); s.add(n)
    a = L(W_, H_)                                            # the awning, scalloped, with its own shadow
    for i in range(-34, 34):
        u = (i+34) % 8; k = ((i+34)//8) % 2; h = 9 + (2 if 2 <= u <= 5 else 1 if u in (1, 6) else 0)
        for j in range(h): a.px(x0+W/2+i, y0-6+j, ((CR, '#e2cfae', '#a8947c') if k else ('#4ab0ae', '#2f8a94', '#1c5a6a'))[0 if j < 2 else 1 if j < 6 else 2])
    a.outline(K); s.rect(x0, y0+4, W, 4, B0); s.add(a); c = GO if t else PK; sg = L(W_, H_); sg.rect(x0+10, y0-24, 38, 16, B0); sg.outline(K); s.rect(x0+16, y0-9, 2, 4, K); s.rect(x0+40, y0-9, 2, 4, K); z = [(x0+11, y0-23), (x0+46, y0-23), (x0+46, y0-10), (x0+11, y0-10), (x0+11, y0-23)]; sg.line(z, c); sg.line([(x0+13, y0-23), (x0+30, y0-23)], CR); sg.halo(GOD if t else PKK, 5, .8); s.add(sg)
    if not t: [bottle(s, x0+17+i*8, y0-14, cs[(i+b) % 6]) for i in range(4)]
    else: s.ell(x0+29, y0-16, 13, 4, GOD); s.ell(x0+29, y0-16, 11, 3, GO); s.ell(x0+29, y0-16, 6, 3, CR); s.rect(x0+28, y0-20, 3, 8, K)       # the sign was an eye
    wx, wy, ww, wh = x0+6, y0+11, 38, 54
    def drink(q, x, y, c): q.rect(x, y, 5, 8, c); q.rect(x+4, y, 1, 8, dk[c]); q.rect(x+1, y-2, 3, 2, c); q.rect(x+1, y-3, 3, 1, CR); q.rect(x, y+3, 5, 2, CR); q.px(x+2, y+3, dk[c]); q.px(x+1, y+1, '#ffffff'); q.rect(x, y+7, 5, 1, dk[c])
    px0 = x0+W-9; s.rect(px0, y0+14, 7, 14, K); [s.px(px0+1+(i % 2)*3, y0+16+(i//2)*3, (GR, GO)[i % 2] if (i+b) % 3 else PK) for i in range(8)]; s.rect(px0, y0+34, 7, 3, K); s.rect(px0+1, y0+35, 5, 1, GO); s.rect(px0, y0+42, 7, 9, K); s.star(px0+3, y0+46, GO, 2, CR)
    if not t:
        s.rect(wx-2, wy-2, ww+4, wh+4, K); s.rect(wx-1, wy-1, ww+2, wh+2, B0); s.rect(wx, wy, ww, wh, '#17496a'); s.rect(wx, wy, ww, 2, CR); s.rect(wx, wy+2, ww, 1, CY); s.rect(wx, wy+3, ww, 4, '#2580a0')
        for r in range(4):
            Y = wy+5+r*13-(r > 0); s.rect(wx, Y+9, ww, 1, CY if r == 0 else '#3fa8bc'); s.rect(wx, Y+10, ww, 2, '#0c2c44'); [drink(s, wx+2+i*7, Y+1, cs[(i*2+r*3) % 6]) for i in range(5) if (r, i) not in ((1, 2), (2, 9))]
        s.rect(wx+15, wy+17, 7, 9, '#08111e'); [s.rect(wx+16+d*3, wy+20, 2, 2-b, GO) for d in (0, 1)]              # one of them isn't a bottle
        for i in range(wh-3):                                # the glass
            for k in (0, 1, 2, 7): x = wx+30-i*.45+k; x < wx+ww and BAYER[i % 4][int(x) % 4] < 5 and s.px(x, wy+3+i, '#7fd8dc')
        s.rect(x0+6, y0+69, 38, 10, K); s.rect(x0+7, y0+70, 36, 8, B0); s.rect(x0+7, y0+70, 36, 1, B3); s.rect(x0+9, y0+76, 32, 1, PK if b else PKD); s.rect(x0+20, y0+71, 10, 2, B2)
        for y in range(fl, 127):
            for x in range(34, 138):
                if BAYER[y % 4][x % 4] < 10 - (y-fl)*.75 - abs(x-81)*.17: s.px(x, y, (CYD, PKD, '#2a7f9e')[(x // 7) % 3])
        return s
    ox, oy, ow, oh = x0+4, y0+9, 44, HH-14; s.rect(ox-1, oy-1, ow+2, oh+2, K)                                       # open: it goes back much further than a machine should
    for i, c in enumerate(('#7c1a50', '#4c1038', '#7c1a50', '#340a28', '#541238', '#1e0618', '#30091f', K)): s.rect(ox+i*2, oy+i*2, ow-i*4, oh-i*3, c)
    for d, X in ((1, ox), (-1, ox+ow-1)): s.line([(X, oy), (X+d*15, oy+14)], K); s.line([(X, oy+oh-1), (X+d*15, oy+oh-8)], K)
    s.rect(ox, oy, 1, oh, PK); s.rect(ox+ow-1, oy, 1, oh, PKD); s.rect(ox, oy, ow, 1, PKL)
    q = L(W_, H_); q.poly([(x0-1, y0+4), (x0-32, y0+12), (x0-32, y0+96), (x0-1, y0+85)], B2); q.rim(B4, 0, -1); q.rim(B3, -1, 0); q.outline(K); s.add(q)                 # the lovely front, swung out on its hinge
    for x in range(25):
        sh = round((25-x) * .26); X = x0-29+x; k = x // 8; u = x % 8
        for y in range(56): s.px(X, y0+11+sh+y, CR if y < 2 else CY if y < 3 else '#2580a0' if y < 6 else '#17496a')
        for r in range(4):
            Y = y0+17+sh+r*13; c = cs[(k*2+r*3) % 6]; s.px(X, Y+8, '#3fa8bc'); s.rect(X, Y+9, 1, 2, '#0c2c44')
            if 1 <= u <= 5: [s.px(X, Y+y, CR if y in (3, 4) else dk[c] if u == 5 or y == 7 else c) for y in range(8)]; 2 <= u <= 4 and s.rect(X, Y-2, 1, 2, c)
    cx = ox+22; g = L(W_, H_)                                # what lives in there, bent over to fit
    g.poly([(cx-19, fl-6), (cx-20, y0+62), (cx-17, y0+46), (cx-9, y0+37), (cx+9, y0+37), (cx+17, y0+46), (cx+20, y0+62), (cx+19, fl-6)], B0); turn(g, 0, -1, (1, 3, 7), 0, (B4, B2, B1, B0, B0)); g.rim(PK, 0, -1); g.outline(K); s.add(g)
    g = L(W_, H_); g.poly([(cx-13, y0+30), (cx-9, y0+20), (cx-3, y0+16), (cx+5, y0+16), (cx+11, y0+21), (cx+13, y0+31), (cx+11, y0+42), (cx+5, y0+50), (cx-5, y0+50), (cx-11, y0+42)], B1); turn(g, -1, -1, (1, 3, 7), 2); g.rim(PK, 0, -1); g.outline(K); g.halo(PKD, 2, .7); s.add(g)
    [eye(s, cx+d*2, y0+25, d, 10, 5) for d in (-1, 1)]; [s.rect(cx+x, y0+y, 2, 1, PK) for x, y in ((-5, 21), (4, 20), (-1, 23))]
    m = L(W_, H_); m.poly([(cx-10, y0+34), (cx-5, y0+37), (cx+5, y0+37), (cx+10, y0+34), (cx+8, y0+42), (cx+3, y0+46), (cx-3, y0+46), (cx-8, y0+42)], PK); burn(s, m, (PKL, PK, PKD, PKK)); [s.rect(cx+x, y0+36+(abs(x) < 6), 2, 3, CR) for x in (-8, -5, -2, 1, 4, 7)]; [s.rect(cx+x, y0+43, 2, 2, PKL) for x in (-5, -2, 1, 4)]
    for P, c, e in (([(cx+13, y0+51), (cx+34, y0+44), (cx+45, y0+30), (cx+44, y0+17)], GR, 1), ([(cx-13, y0+53), (cx-31, y0+66), (cx-47, y0+58), (cx-50, y0+44)], PK, -1), ([(cx+11, y0+62), (cx+29, y0+71), (cx+48, y0+70), (cx+54, y0+58)], GO, 1)):      # and it's still offering
        m = L(W_, H_); m.limb(P, 5.4, 2.6, B1); m.ell(*P[1], 5, 4.6, B1); m.ell(*P[2], 4.4, 4.2, B1); turn(m, -1, -1, (1, 3, 6), 2); x, y = P[-1]; light(m, x, y-8, 30, (B2, B3, dk[c])); m.outline(K); s.add(m)
        h = L(W_, H_); h.ell(x, y, 4.6, 4.2, B2); turn(h, -1, -1, (1, 3, 5), 1); light(h, x, y-10, 15, (B4, dk[c])); h.outline(K); s.add(h); bk = L(W_, H_); drink(bk, x-2, y-14, c); bk.outline(K); s.add(bk); glow(s, x, y-10, 15, dk[c], .8)
        for v in (-6, -2, 2, 6): u = L(W_, H_); u.limb([(x+v*.7, y+1), (x+v*1.1, y-4), (x+v*.75, y-9)], 1.5, .8, B2); u.rim(B4, -1, -1); u.outline(K); abs(v) == 6 and s.add(u); abs(v) == 2 and s.add(u.fade(0, 0) if False else u, 0, 3)
    for y in range(fl-4, 127):
        for x in range(44, 126):
            if s.on(x, y) and y >= fl and BAYER[y % 4][x % 4] < 9 - (y-fl)*.8 - abs(x-86)*.2: s.px(x, y, PKD)
    return s
WANT = (("..w..", ".ccc.", "cwccc", "ccccd", "ccccd", ".cdd."), ("wc.cc", "ccccc", "ccccd", ".ccd.", "..d.."), (".www.", "..c..", ".ccc.", "cwccd", "ccccd", ".cdd."), ("..w..", "..c..", "wcccc", ".ccd.", ".c.d."), (".ccc.", ".c.d.", ".ccd.", "..c..", "..cd.", "..c..", "..cd."), ("c...c", "ccwcc", ".ccd.", "ccccd", "c...d"), ("..w..", ".cwd.", "ccccd", ".ccd.", "..d.."))
def dealer(f):                                              # the drawing Ashah kept, untouched, until he opens his coat
    old = Image.open(f'{OLD}dealer-{f}.png').convert('RGBA')
    if f != 'tell': return L(old.width, old.height).add(old)
    W, H = 138, 88; s = L(W, H); cx = 68; y = 22; cs = (PK, CY, GR, GO, '#ff8a3a', PKL); dk = (PKD, CYD, '#2f8a3c', GOD, '#9c4320', '#c04a86'); ox, oy = cx-33, y-8
    for d in (-1, 1):                                        # the coat, held wide: outside cloth first, falling in folds
        n = L(W, H); n.poly([(cx, y+10), (cx+d*16, y+13), (cx+d*38, y+12), (cx+d*58, y+6), (cx+d*61, y+16), (cx+d*58, y+30), (cx+d*62, y+46), (cx+d*56, y+59), (cx+d*48, y+55), (cx+d*39, y+62), (cx+d*28, y+57), (cx+d*17, y+64), (cx+d*8, y+59), (cx, y+63)], B3); turn(n, -1, -1, (2, 6, 14), 3, (LIL, VIO, VIO, PLUM, B1)); n.outline(K); s.add(n)
    g = L(W, H)
    for d in (-1, 1): g.poly([(cx, y+11), (cx+d*16, y+16), (cx+d*38, y+16), (cx+d*53, y+12), (cx+d*55, y+18), (cx+d*52, y+31), (cx+d*55, y+45), (cx+d*51, y+53), (cx+d*46, y+50), (cx+d*38, y+56), (cx+d*28, y+52), (cx+d*17, y+58), (cx+d*8, y+54), (cx, y+58)], K)
    my = y+35
    for yy in range(H):                                      # and inside it goes back, and back
        for x in range(W):
            if g.on(x, yy):
                r = max(abs(x-cx)/54, abs(yy-my)/23) ; v = r * 5 + (BAYER[yy % 4][x % 4] - 8) / 10; g.px(x, yy, (K, '#12081c', '#1f0c2c', '#341040', '#541238')[max(0, min(4, int(v)))])
    g.rim(PKD, 0, -1); g.rim(PKK, 0, 1); s.add(g)
    for r, (R1, R2, n, sz) in enumerate(((47, 17, 16, 3), (33, 11.5, 12, 2), (21, 7, 9, 1), (11, 3.5, 7, 0))):      # everything you ever wanted, hung in rings, smaller and smaller
        for i in range(n):
            a = math.tau * (i + .5 * (r % 2)) / n + .1; q = 1 / (abs(math.cos(a)) ** 5 + abs(math.sin(a)) ** 5) ** .2; x, yy = round(cx + math.cos(a) * q * R1 * .93), round(my + math.sin(a) * q * R2 * .95); k = (i * 2 + r) % 6; c = cs[k]
            if sz == 3: s.rect(x, yy-6, 1, 3, LIL); s.rows(x-2, yy-3, WANT[(i * 3 + r) % 7], {'c': c, 'd': dk[k], 'w': '#ffffff'}); glow(L(1, 1), 0, 0, 1, c)
            elif sz == 2: s.rect(x-1, yy-1, 3, 3, c); s.rect(x+1, yy+1, 1, 1, dk[k]); s.px(x-1, yy-1, '#ffffff'); s.px(x, yy-3, VIO)
            elif sz == 1: s.rect(x, yy, 2, 2, c); s.px(x+1, yy+1, dk[k])
            else: s.px(x, yy, dk[k])
    s.star(cx, my, PKD, 1, PKL)
    top = old.crop((0, 0, old.width, 25)); [top.putpixel((x, yy), (0, 0, 0, 0)) for yy in range(19, 25) for x in range(old.width) if x < 14 or x > 52 or 24 <= x <= 42 and yy > 22]; s.add(top, ox, oy)          # hat and face as they were
    for d in (-1, 1):
        X, Y = cx+d*59, y+8; h = L(W, H); h.ell(X, Y, 4.6, 4.4, VIO); [h.limb([(X+v*.8, Y), (X+v*1.3, Y-5), (X+v*.9, Y-10)], 1.5, .8, VIO) for v in (-5, 0, 5)]; turn(h, -1, -1, (1, 3, 5), 1, (LIL, LIL, VIO, VIO, PLUM)); h.outline(K); s.add(h)
        c, c2 = (PK, PKD) if d < 0 else (CY, CYD); s.ell(X, Y-12, 5, 5, K); s.ell(X, Y-12, 4, 4, c); s.ell(X+1, Y-11, 2, 2, c); s.ring(X, Y-12, 4, 4, c2, 10, 100); s.rect(X-2, Y-15, 2, 2, '#ffffff'); glow(s, X, Y-12, 13, c2, .8)
    return s
