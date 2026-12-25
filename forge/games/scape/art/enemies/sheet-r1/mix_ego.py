"""EGO, five more (26 Dec). Two of Ashah's reference pictures crossed for each, in this dungeon's own night-blue, starlight and gold: things that are very sure of themselves, with nobody inside.
Rest, then attack. Never demonic. python3 mix_ego.py [name]"""
import os, sys, math
from folk import P, shape, limb, lines
from spirits import body, rag, floor, L, curve, lit, eclipse, glow, INK, K, CR, BAYER
OUT = os.path.dirname(os.path.abspath(__file__)) + '/mix/'; os.makedirs(OUT, exist_ok=True)
NT = ('#0a0a2c', '#12114a', '#2c2a86', '#4a46c4', '#726cec', '#c4c0ff'); GL = ('#2c1626', '#6e3a34', '#b0703a', '#eab454', '#ffeaa4', '#fffbe0'); IC = ('#120f34', '#28387c', '#3f78b8', '#7cd0ea', '#c8f4fc', '#ffffff'); CY, CD, WH = '#6cecf4', '#2f8fb8', '#f4fdff'; DK = ('#07071a', '#0a0a2c', '#12114a', '#1e1c66', '#2c2a86', '#4a46c4')
def sky(s, pts, seed=3, k=14, c=INK):                     # a hole with the night in it
    m = L(s.w, s.h); m.poly(pts, c)
    for y in range(s.h):
        for x in range(s.w):
            if m.on(x, y) and ((x*73856093) ^ (y*19349663) ^ (seed*83492791)) % 997 < 420//k: m.px(x, y, (CY, NT[4], WH, NT[3])[(x*7+y*3) % 4])
    s.add(m); return m
def star(s, x, y, r=3): s.star(int(x), int(y), CY, r, WH)
def join(s, *pts): s.line(pts, CD, 1); [star(s, x, y, 2) for x, y in pts]
def palm(s, x, y, a, sz=1., ramp=NT, spread=.42, bend=.2):
    for i in range(5): b = a+(i-2)*spread; ln = (6, 8.6, 9.4, 8.2, 5.6)[i]*sz; limb(s, [(x, y), (x+math.cos(b)*ln*.6, y+math.sin(b)*ln*.6), (x+math.cos(b+bend)*ln*1.2, y+math.sin(b+bend)*ln*1.2)], 1.7*sz, 1., ramp, band=0)
    body(s, lambda m: m.ell(x, y, 4*sz, 4*sz, K), ramp, band=0)
def mask(s, x, y, r, open_=False):                        # a face with nothing behind it
    shape(s, [(x-r*.8, y-r*.7), (x, y-r*1.1), (x+r*.8, y-r*.7), (x+r*.75, y+r*.3), (x, y+r*1.15), (x-r*.75, y+r*.3)], IC, 6, band=.05, wide=r)
    for d in (-1, 1): (s.ell(x+d*r*.36, y-r*.1, max(1, r*.2), max(1, r*.26), INK)) if open_ else s.line([(x+d*r*.18, y), (x+d*r*.55, y)], INK)
def castle(t):                                            # it's wearing the whole castle. there used to be a head holding it up
    s = L(196, 226); cx = 98; g = 218; floor(s, cx, g, 36, '#0e0a26'); u = -27 if t else 0
    shape(s, [(cx-15, 124), (cx-32, 136), (cx-34, 164), (cx-52, 216), (cx+52, 216), (cx+34, 164), (cx+32, 136), (cx+15, 124)], NT, tear=(200, 220, 4, 4), band=.22, gap=10, wide=26, stars=.03, dim=.06); lines(s, [[(cx-8, 146), (cx-12, 180), (cx-24, 212)], [(cx+10, 146), (cx+12, 182), (cx+22, 212)]], INK, 2)
    if t:
        for d in (-1, 1): limb(s, [(cx+d*26, 142), (cx+d*58, 132), (cx+d*62, 104)], 9, 5, NT, band=.2, gap=7, stars=.02); palm(s, cx+d*62, 98, -1.57+d*.1, 1.1)
        glow(s, cx, 116, 24, CD, .8); s.ell(cx, 128, 15, 5, INK); s.ring(cx, 128, 15, 5, NT[4]); star(s, cx, 112, 11); [star(s, cx+x, y, 2) for x, y in ((-15, 106), (14, 101), (-8, 94), (10, 122))]; join(s, (cx-26, 98), (cx, 112), (cx+26, 98))
    else:
        for d in (-1, 1): limb(s, [(cx+d*28, 142), (cx+d*36, 164), (cx+d*10, 174)], 9, 5, NT, band=.2, gap=7, stars=.02)
        body(s, lambda m: m.ell(cx, 175, 9, 6, K), NT, band=0); s.line([(cx-5, 175), (cx+6, 175)], NT[1]); shape(s, [(cx-13, 118), (cx+13, 118), (cx+11, 134), (cx, 141), (cx-11, 134)], DK, 6, band=0); [s.line([(cx+d*3, 129), (cx+d*8, 129)], CY) for d in (-1, 1)]
    # the crown. somebody kept adding to it
    def tower(x, w, y0, h, roof, win):
        body(s, lambda m: m.rect(int(x-w), int(y0-h+u), 2*w, h, K), GL, band=.05, gap=9, wide=w); [s.line([(x-w+2, y), (x+w-3, y)], GL[2]) for y in range(int(y0-h+u)+9, int(y0+u), 9)]
        if roof: shape(s, [(x-w-3, y0-h+u+1), (x, y0-h-roof+u), (x+w+3, y0-h+u+1)], NT, 0, band=.05, wide=w); star(s, x, y0-h-roof+u-2, 3)
        else: [body(s, lambda m: m.rect(int(x-w-1)+q, int(y0-h+u)-4, 4, 6, K), GL, band=0) for q in range(0, 2*w, 6)]
        for q in win: s.rect(int(x)-3, int(y0-h+q+u)-1, 6, 11, INK); s.ell(x-.5, y0-h+q+u-1, 2.6, 2.4, INK); t and (s.rect(int(x)-2, int(y0-h+q+u), 4, 9, CY), s.rect(int(x)-1, int(y0-h+q+u)+3, 1, 2, INK), s.rect(int(x)+1, int(y0-h+q+u)+3, 1, 2, INK))
    tower(cx-20, 9, 104, 40, 0, (10,)); tower(cx+20, 9, 104, 43, 0, (12,)); tower(cx, 12, 104, 54, 20, (10, 27)); tower(cx-39, 9, 108, 38, 18, (10,)); tower(cx+39, 9, 108, 42, 20, (12,))
    shape(s, [(cx-50, 96+u), (cx, 103+u), (cx+50, 96+u), (cx+44, 121+u), (cx, 128+u), (cx-44, 121+u)], GL, 0, band=.1, gap=9, wide=16); s.line(curve([(cx-46, 102+u), (cx, 109+u), (cx+46, 102+u)], 8), GL[1]); [s.ell(cx+q, 114+u+3-abs(q)*.09, 4, 4, INK) or s.ell(cx+q, 114+u+3-abs(q)*.09, 3, 3, IC[3] if q % 32 else NT[4]) or s.px(cx+q-1, 113+u+3-abs(q)*.09, WH) for q in (-32, -16, 0, 16, 32)]; return s
def admired(t):                                           # it's been told it's beautiful so often it grew more hands to hold the mirrors
    s = L(214, 204); cx = 107; g = 196; floor(s, cx, g, 42, '#0e0a26'); hy = 74
    n = 9
    for i in sorted(range(n), key=lambda i: -abs(i-4)):       # the fan of arms: shut, it's a chair back; open, it's a halo
        a = math.radians(-90+(i-4)*9); r = 60; b = (cx+math.cos(a)*18, 104+math.sin(a)*14); h = (cx+math.cos(a)*r, 100+math.sin(a)*r); e = ((b[0]+h[0])/2+math.cos(a+1.57)*(9 if t else 2), (b[1]+h[1])/2+math.sin(a+1.57)*(9 if t else 2)); limb(s, [b, e, h], 6, 3.4, NT if i % 2 == 0 else DK, band=.16, gap=6, stars=.02)
        x, y = h[0]+math.cos(a)*5, h[1]+math.sin(a)*5
        body(s, lambda m: m.ell(x, y, 4, 5, K), GL, band=0)
    body(s, lambda m: (m.rect(cx-34, g-10, 68, 10, K), m.rect(cx-28, g-17, 56, 8, K)), GL, band=.05, wide=8)                 # it brought its own pedestal
    shape(s, [(cx-16, 96), (cx-30, 112), (cx-19, 138), (cx-26, 160), (cx-40, 182), (cx-22, 186), (cx, 182), (cx+22, 186), (cx+40, 182), (cx+26, 160), (cx+19, 138), (cx+30, 112), (cx+16, 96)], NT, band=.22, gap=9, wide=22, stars=.03, dim=.03); lines(s, [[(cx-6, 146), (cx-10, 164), (cx-18, 182)], [(cx+6, 146), (cx+9, 164), (cx+16, 182)]], INK, 2)
    shape(s, [(cx-26, 108), (cx-10, 116), (cx, 126), (cx+10, 116), (cx+26, 108), (cx+22, 118), (cx, 138), (cx-22, 118)], GL, 5, band=.08, wide=6); star(s, cx, 126, 4 if t else 2)
    for d in (-1, 1) if not t else (): limb(s, [(cx+d*26, 112), (cx+d*40, 142), (cx+d*(12 if not t else 30), 158)], 7, 4.4, NT, band=.18, gap=6, stars=.02); palm(s, cx+d*(9 if not t else 27), 160, math.pi/2-d*(1.2 if not t else -.3), .8)
    # head: a perfect face, on a hinge
    limb(s, [(cx, 100), (cx, 90)], 6, 6, NT, band=0); H = [(cx-15, hy-10), (cx, hy-20), (cx+15, hy-10), (cx+14, hy+8), (cx, hy+22), (cx-14, hy+8)]; shape(s, [(cx-18, hy-10), (cx, hy-24), (cx+18, hy-10), (cx+18, hy+10), (cx, hy+22), (cx-18, hy+10)], NT, 7, band=.1, wide=12)
    if t:
        # the face comes off. there's a face under it. there's a face under that. then there's just the night
        for k, (z, o) in enumerate(((1.18, 74), (.95, 49), (.74, 29))):
            for d in (-1, 1):
                q = [(cx+d*(o+x*z), hy+4+y*z) for x, y in ((0, -21), (15, -11), (16, 6), (9, 16), (0, 23), (-1, 8), (2, 0), (-1, -9))]; shape(s, q, (IC, NT, GL)[k], 5, band=.04, wide=9*z, dim=(0, -.1, 0)[k]); s.line(curve([(cx+d*(o+4*z), hy+3), (cx+d*(o+8*z), hy+5), (cx+d*(o+12*z), hy+2)], 5), INK, 2)
        for d in (-1, 1): limb(s, [(cx+d*26, 112), (cx+d*62, 122), (cx+d*82, 104)], 7, 4.4, NT, band=.18, gap=6, stars=.02); palm(s, cx+d*83, 100, -1.57+d*.2, .9)
        q = P([(cx-14, hy-10), (cx, hy-20), (cx+14, hy-10), (cx+13, hy+8), (cx, hy+21), (cx-13, hy+8)], 6); sky(s, q, 5, 5); s.line(q, CY); star(s, cx, hy+1, 9)
    else: shape(s, H, IC, 7, band=.05, wide=13); [s.line(curve([(cx+d*3, hy-1), (cx+d*7, hy+1), (cx+d*11, hy-2)], 5), IC[0], 2) for d in (-1, 1)]; s.line([(cx, hy), (cx-1, hy+7)], IC[2]); s.line([(cx-3, hy+12), (cx+3, hy+12)], NT[3]); s.line([(cx, hy-19), (cx, hy-6)], IC[2])
    shape(s, [(cx-20, hy-12), (cx-22, hy-24), (cx-11, hy-20), (cx, hy-32), (cx+11, hy-20), (cx+22, hy-24), (cx+20, hy-12), (cx, hy-18)], GL, 0, band=.06, wide=6); star(s, cx, hy-33, 3); return s
def knight(t):                                            # a game piece that won once. it hasn't let anybody forget
    s = L(180, 214); cx = 82; g = 206; floor(s, cx, g, 40, '#0e0a26')
    body(s, lambda m: (m.rect(cx-40, g-13, 80, 13, K), m.ell(cx, g-13, 40, 5, K)), NT, band=.06, wide=12); body(s, lambda m: (m.rect(cx-33, g-24, 66, 10, K), m.ell(cx, g-24, 33, 4, K)), GL, band=.05, wide=8); shape(s, [(cx-28, g-24), (cx-23, g-38), (cx+23, g-38), (cx+28, g-24)], NT, 0, band=.1, wide=12, stars=.02)
    if t: o = (12, -44)                                      # neck of nothing but stars
    else: o = (0, 0)
    X = lambda x, y: (cx+x+o[0], y+58+o[1])
    if t:
        sky(s, P([(cx-20, g-38), (cx-26, 138), (cx-8, 104), (cx+34, 104), (cx+22, 138), (cx+20, g-38)], 8), 7, 5, '#0a0a2c')
        for i, (y, w, dx) in enumerate(((158, 24, -1), (140, 23, 0), (122, 22, 5))): shape(s, [(cx-w+dx, y-5), (cx+w+dx, y-7), (cx+w+dx-2, y+3), (cx-w+dx+2, y+5)], (NT, GL, NT)[i], 0, band=.05, wide=6)
        join(s, (cx-14, g-42), (cx+8, 148), (cx-8, 130), (cx+14, 112), (cx+6, 98))
        for i in range(6): limb(s, [X(-14-i*2, 16+i*11), X(-34-i*3, 10+i*12), X(-52-i*2, 20+i*13), X(-66+i*5, 16+i*15)], 4.6-i*.3, .7, (IC, NT)[i % 2], band=.1, gap=6)      # the mane goes off like a comet
    # the head, carved in one piece
    H = [(-20, 110), (-26, 84), (-24, 52), (-12, 26), (4, 10), (9, -4), (15, 8), (26, 16), (38, 34), (52, 50), (56, 60), (51, 70), (40, 72), (28, 64), (18, 64), (16, 76), (24, 94), (24, 110)]
    if t: H = H[1:-2]+[(20, 80)]
    shape(s, [X(*p) for p in H], NT, 6, band=.2, gap=12, wide=24, stars=.025); shape(s, [X(-5, 16), X(-4, 2), X(0, -6), X(5, 4), X(5, 14)], NT, 5, band=0, dim=.15)
    if not t: [shape(s, [X(-10-i*3.2 + (i > 2)*3, 22+i*14), X(-26-i*2, 20+i*14), X(-32-i, 34+i*14), X(-20-i*1.5, 36+i*14)], IC, 5, band=.05, wide=6, dim=.2) for i in range(6)]
    s.line(curve([X(18, 62), X(10, 50), X(14, 36)], 7), INK, 2); s.line([X(40, 70), X(47, 62), X(53, 62)], INK); s.ell(*X(49, 56), 1.8, 1.4, INK)
    shape(s, [X(6, 20), X(20, 22), X(30, 38), X(24, 44), X(10, 34)], GL, 5, band=.06, wide=6); s.line(curve([X(24, 40), X(34, 52), X(36, 66)], 6), GL[3], 2); s.line(curve([X(10, 32), X(6, 48), X(18, 62)], 6), GL[3], 2)
    x, y = X(20, 32); t and (glow(s, int(x), int(y), 12, CD, .8), eclipse(s, int(x), int(y), 5, 1, CY, CD)) or s.line([(x-4, y), (x+4, y+1)], INK, 2)
    star(s, *X(10, 14), 4 if t else 2); return s
def stage(t):                                             # the show's about to start. it's been about to start for years, and it's all about one person
    s = L(204, 196); cx = 102; g = 188; floor(s, cx, g, 42, '#0e0a26'); u = -6 if t else 0
    for d in (-1, 1):
        for q in (24, 50): limb(s, [(cx+d*q*.9, 158+u), (cx+d*(q+(7 if t else 3)), 172+u*.5), (cx+d*q, 184)], 5, 3.6, GL, band=0); body(s, lambda m: m.ell(cx+d*(q+3), 186, 7, 3.4, K), GL, band=0)
    if t:                                                    # what works the strings
        for d in (-1, 1): limb(s, [(cx+d*66, 100), (cx+d*92, 74), (cx+d*78, 34), (cx+d*40, 20)], 9, 6, NT, band=.2, gap=8, stars=.03); palm(s, cx+d*36, 24, math.pi/2+d*.5, 1.1)
    body(s, lambda m: m.rect(cx-60, 58+u, 120, 104, K), NT, band=.06, gap=12, wide=20, stars=.01); s.rect(cx-46, 68+u, 92, 72, INK)
    if t:
        sky(s, [(cx-45, 69+u), (cx+45, 69+u), (cx+45, 139+u), (cx-45, 139+u)], 9, 7, '#0a0a2c')
        for y in range(70, 133):                              # one spotlight
            w = 4+(y-70)*.36
            for x in range(int(cx-w), int(cx+w)+1): (x+y) % 2 == 0 and s.px(x, y+u, '#2c2a86' if abs(x-cx) > w*.6 else '#4a46c4')
        s.ell(cx, 134+u, 27, 4, IC[2]); s.ell(cx, 134+u, 24, 3, IC[4]); [s.line([(cx+q*3.4, 34), (cx+q, 96+u)], CD) for q in (-9, 9)]
        shape(s, [(cx-8, 104+u), (cx-14, 134+u), (cx+14, 134+u), (cx+8, 104+u)], DK, 0, tear=(126+u, 136+u, 2, 3), band=.1, wide=9); limb(s, [(cx-6, 110+u), (cx-20, 104+u), (cx-10, 92+u)], 2.6, 1.4, NT, band=0); limb(s, [(cx+6, 110+u), (cx+20, 104+u), (cx+10, 92+u)], 2.6, 1.4, NT, band=0); mask(s, cx, 95+u, 14, True); star(s, cx, 80+u, 4)
    for d in (-1, 1):                                        # curtains
        w = 14 if t else 46
        for i in range(5): x0 = cx+d*(46-i*w/5); x1 = cx+d*(46-(i+1)*w/5); shape(s, [(x0, 68+u), (x1, 68+u), (x1+d*(2 if t else 0), 100+u), (x1+d*(3 if t else 0), 139+u), (x0, 141+u)], IC if i % 2 else NT, 0, band=.03, wide=5, dim=.3 if i % 2 else 0)
    if not t: s.line([(cx, 70+u), (cx, 138+u)], INK); [s.line(curve([(cx+d*8, 104), (cx+d*15, 108), (cx+d*22, 104)], 6), INK, 2) for d in (-1, 1)]; s.rect(cx-14, 141, 28, 1, CY); s.rect(cx-6, 137, 12, 3, CY)
    shape(s, [(cx-50, 66+u), (cx+50, 66+u), (cx+46, 78+u), (cx+30, 72+u), (cx+15, 82+u), (cx, 73+u), (cx-15, 82+u), (cx-30, 72+u), (cx-46, 78+u)], NT, 0, band=.05, wide=7); s.line([(cx+46, 78+u), (cx+30, 72+u), (cx+15, 82+u), (cx, 73+u), (cx-15, 82+u), (cx-30, 72+u), (cx-46, 78+u)], GL[3])
    for d in (-1, 1): body(s, lambda m: (m.rect(cx+d*55-7, 62+u, 14, 84, K), m.rect(cx+d*55-9, 58+u, 18, 7, K), m.rect(cx+d*55-9, 142+u, 18, 6, K)), GL, band=0, wide=6); [s.line([(cx+d*55+q, 68+u), (cx+d*55+q, 139+u)], GL[1]) for q in (-2, 3)]
    shape(s, [(cx-68, 60+u), (cx, 30+u if not t else 38+u), (cx+68, 60+u)], GL, 0, band=.06, gap=9, wide=14); s.ell(cx, 50+u, 7, 7, INK); t and eclipse(s, cx, 50+u, 5, 1, CY, CD) or s.line([(cx-4, 50), (cx+4, 50)], GL[4], 2)
    body(s, lambda m: m.rect(cx-68, 146+u, 136, 16, K), GL, band=.04, wide=9); [s.ell(cx+q, 154+u, 5, 5, INK) or s.ell(cx+q, 154+u, 4, 4, CY if t else NT[1]) or t and s.px(cx+q-1, 153+u, WH) for q in range(-56, 57, 16)]
    if t: [mask(s, cx+q, 178+(i % 2)*3, 7) for i, q in enumerate((-86, 86))] if 0 else None
    return s
def climb(t):                                             # it gets a bit taller every day by standing on itself. the one at the top is still very small
    s = L(224, 222); cx = 112; g = 214; floor(s, cx, g, 60, '#0e0a26'); ST = [(62, 24), (52, 22), (42, 20), (32, 18), (22, 16)]; y = g; Y = []
    for i, (w, h) in enumerate(ST): Y.append((y, w, h)); y -= h+(9 if t else 0)
    top = y
    if t: join(s, (cx-30, g-26), (cx+20, g-62), (cx-14, g-92), (cx+10, g-120), (cx, top-2)); glow(s, cx, 142, 60, NT[2], .6)
    A = ((1, 98, 150, 74, 178), (2, 92, 104, 74, 142), (3, 66, 56, 60, 98)) if t else ((0, 78, 190, 84, 172), (1, 66, 164, 72, 148), (2, 54, 140, 60, 124))
    for d in (-1, 1):
        for k, (i, hx, hy, ex, ey) in enumerate(A): yy, w, h = Y[i]; limb(s, [(cx+d*(w-6), yy-h*.5), (cx+d*ex, ey), (cx+d*hx, hy)] if t else [(cx+d*(w-4), yy-h*.6), (cx+d*ex, ey+18), (cx+d*(Y[i+1][1]+4), Y[i+1][0]-8)], 7-k, 4.4-k*.4, NT if k % 2 else IC, band=.18, gap=6, dim=0 if k % 2 else .18); t and palm(s, cx+d*hx, hy-3, -1.57+d*.3, .9, NT if k % 2 else IC) or t or palm(s, cx+d*(Y[i+1][1]+3), Y[i+1][0]-9, math.pi if d > 0 else 0, .7, NT if k % 2 else IC)
    for i, (yy, w, h) in enumerate(Y):
        body(s, lambda m: m.poly([(cx-w, yy), (cx-w+4, yy-h), (cx+w-4, yy-h), (cx+w, yy)], K), (NT, DK)[i % 2] if 0 else NT, band=.07, gap=12, wide=15, dim=.05, stars=.02); body(s, lambda m: m.rect(cx-w+1, yy-h-2, 2*w-2, 5, K), GL, band=0, wide=3)
        for q in range(-w+13, w-10, 13): (abs(q) > 9 or i in (0, 4)) and (s.rect(cx+q-2, yy-h+8, 5, h-11, NT[1]), s.rect(cx+q-2, yy-h+8, 5, 1, INK))
    yy, w, h = Y[2]
    if t:                                                    # the way up starts inside, and it's a very long way
        b0 = Y[0][0]; s.poly([(cx-17, b0), (cx-17, b0-34), (cx, b0-48), (cx+17, b0-34), (cx+17, b0)], INK); s.line([(cx-15, b0), (cx-15, b0-33), (cx, b0-45), (cx+15, b0-33), (cx+15, b0)], GL[3], 2); sky(s, [(cx-12, b0), (cx-12, b0-32), (cx, b0-41), (cx+12, b0-32), (cx+12, b0)], 8, 5); [s.rect(int(cx-9+k), b0-3-k*3, int(18-2*k), 2, CY if k % 2 == 0 else CD) for k in range(8)]; star(s, cx, b0-32, 4)
    else: s.line(curve([(cx-13, yy-h/2+2), (cx, yy-h/2+6), (cx+13, yy-h/2+2)], 8), INK, 3); [s.px(cx+q, yy-h/2+9-abs(q)*.1, INK) for q in (-8, 0, 8)]
    # the little king. same size as ever
    ky = top+(1 if not t else 6); shape(s, [(cx-6, ky-13), (cx-8, ky-2), (cx+8, ky-2), (cx+6, ky-13)], NT, 0, band=0); body(s, lambda m: m.ell(cx, ky-17, 5, 5, K), IC, band=0, dim=-.3); s.px(cx-2, ky-17, INK); s.px(cx+2, ky-17, INK); body(s, lambda m: m.poly([(cx-5, ky-21), (cx-6, ky-27), (cx-2, ky-24), (cx, ky-29), (cx+2, ky-24), (cx+6, ky-27), (cx+5, ky-21)], K), GL, band=0)
    if t: [limb(s, [(cx+d*5, ky-11), (cx+d*11, ky-19), (cx+d*10, ky-27)], 1.8, 1.2, IC, band=0) for d in (-1, 1)]; star(s, cx, ky-36, 6)
    return s
ALL = dict(castle=castle, admired=admired, knight=knight, stage=stage, climb=climb)
if __name__ == '__main__':
    for n in sys.argv[1:] or ALL: ALL[n](False).im.save(f'{OUT}{n}-rest.png'); ALL[n](True).im.save(f'{OUT}{n}-rise.png')
