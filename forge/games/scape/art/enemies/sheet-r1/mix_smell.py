"""SMELL, five more (26 Dec). Two of Ashah's reference pictures crossed for each, in this dungeon's own stone-green dark, pale bone and green fire: something that was pure once, kept too long.
Rest, then attack. All spirits, never demonic. python3 mix_smell.py [name]"""
import os, sys, math
from folk import P, shape, limb, lines, chain, BR
from spirits import body, rag, floor, fire, fog, rings, L, curve, lit, eclipse, glow, INK, SM, GF, BO, K, CR, BAYER
OUT = os.path.dirname(os.path.abspath(__file__)) + '/mix/'; os.makedirs(OUT, exist_ok=True)
BK = ('#070f0e', '#12241f', '#1f3c33', '#33594a', '#4f8068', '#86b896'); E = lambda s, x, y, r, o=1: eclipse(s, x, y, round(r), o, GF[5], GF[2])
def palm(s, x, y, a, sz=1., ramp=BO, spread=.42, n=5, bend=.2):
    for i in range(n): b = a+(i-(n-1)/2)*spread; ln = (6, 8.6, 9.4, 8.2, 5.6)[i % 5]*sz; limb(s, [(x, y), (x+math.cos(b)*ln*.6, y+math.sin(b)*ln*.6), (x+math.cos(b+bend)*ln*1.2, y+math.sin(b+bend)*ln*1.2)], 1.7*sz, 1., ramp, band=0)
    body(s, lambda m: m.ell(x, y, 4*sz, 4*sz, K), ramp, band=0)
def glow_dot(s, x, y): s.rect(x-1, y, 3, 1, GF[2]); s.rect(x, y-1, 1, 3, GF[2]); s.px(x, y, GF[5])
def puff(s, x, y, r, seed=0): m = L(s.w, s.h); [m.ell(x+math.cos(q*1.25+seed)*r*.55, y+math.sin(q*1.25+seed)*r*.45, r*.62, r*.56, K) for q in range(5)]; o = lit(m, SM[1:]+(GF[4],), band=.2, gap=5, stars=0).outline(INK); s.add(o)
def sitter(t):                                            # somebody sat down to breathe in and never breathed out. it's still holding it
    s = L(168, 156); cx = 84; g = 148; u = -18 if t else 0; floor(s, cx, g, 34 if not t else 24, '#0a1614'); n = 9
    ring_ = [(cx+math.cos(math.radians(-90+(i-4)*(26 if t else 21)))*(62 if t else 46), 78+u*.4+math.sin(math.radians(-90+(i-4)*(26 if t else 21)))*(58 if t else 48)-(9 if t and i == 4 else 0)) for i in range(n)]
    if t: [s.ring(cx, 72, r, r*.94, GF[c], 150, 390, 1, d) for r, c, d in ((44, 1, 4), (36, 2, 5))]
    for i, (x, y) in enumerate(ring_):
        if t and i == 4: continue
        if t: glow(s, int(x), int(y), 12, GF[2], .6); s.ell(x, y, 7, 7, INK); E(s, x, y, 5.5)
        else: k = abs(i-4); s.ell(x, y, 4.6-k*.4, 4.6-k*.4, INK); s.ell(x, y, 3.6-k*.4, 3.6-k*.4, SM[4 if k > 2 else 5]); s.ell(x+1.6, y-.6, 3-k*.3, 3-k*.3, SM[1])
    if t:                                                    # more hands than it sat down with
        for d in (-1, 1):
            for e, h, a in (((34, 72), (42, 44), -1.3), ((40, 88), (56, 78), -.5)): limb(s, [(cx+d*14, 82), (cx+d*e[0], e[1]), (cx+d*h[0], h[1])], 6, 4, SM, band=.2, gap=6); palm(s, cx+d*h[0], h[1]-2, a if d > 0 else math.pi-a, .9)
    # robe, crossed legs under it
    shape(s, [(cx-14, 70+u), (cx-28, 82+u), (cx-32, 104+u), (cx-50, 122+u), (cx-54, 136+u), (cx-34, 146+u), (cx, 141+u), (cx+34, 146+u), (cx+54, 136+u), (cx+50, 122+u), (cx+32, 104+u), (cx+28, 82+u), (cx+14, 70+u)], SM, band=.22, gap=9, wide=22, tear=(150, 150, 1, 4) if not t else (118, 128, 3, 4))
    lines(s, [[(cx-46, 134+u), (cx-22, 126+u), (cx+2, 132+u)], [(cx+46, 134+u), (cx+22, 124+u), (cx+6, 128+u)], [(cx-12, 82+u), (cx-4, 100+u), (cx+10, 112+u)]], SM[0], 2)
    if t: [fog(s, cx+a, y, r, r*.45, i, .8) for i, (a, y, r) in enumerate(((0, 128, 34), (-6, 136, 26), (8, 142, 20), (0, 147, 26)))]; s.ell(cx, 92+u, 11, 11, INK); [s.ring(cx, 92+u, r, r, GF[c], 30*r, 30*r+300) for r, c in ((10, 3), (7, 2), (4, 1))]; s.ell(cx, 92+u, 1.5, 1.5, GF[5])
    for d in (-1, 1): limb(s, [(cx+d*24, 84+u), (cx+d*32, 104+u), (cx+d*8, 114+u)], 7, 5, SM, band=.2, gap=6)
    body(s, lambda m: m.ell(cx, 116+u, 8, 5, K), BO, band=0); s.line([(cx-5, 116+u), (cx+5, 116+u)], BO[1])
    # the head is a bowl of ash with the sticks still burning
    limb(s, [(cx, 72+u), (cx, 62+u)], 6, 6, BO, band=0); shape(s, [(cx-22, 42+u), (cx-20, 56+u), (cx-10, 66+u), (cx+10, 66+u), (cx+20, 56+u), (cx+22, 42+u)], BO, 6, band=.16, gap=7, wide=14); s.ell(cx, 42+u, 23, 5.5, INK); s.ell(cx, 42+u, 22, 4.5, BO[4]); s.ell(cx, 42.5+u, 19, 3.4, SM[1])
    for d in (-1, 1): t and (E(s, cx+d*8, 54+u, 4)) or s.line(curve([(cx+d*4, 53+u), (cx+d*8, 55+u), (cx+d*12, 53+u)], 5), INK, 2)
    for q, h in ((-9, 20), (0, 28 if not t else 9), (9, 17)): s.line([(cx+q*.7, 43+u), (cx+q, 43+u-h)], INK, 3); s.line([(cx+q*.7, 43+u), (cx+q, 43+u-h)], BR[3]); s.rect(cx+q-1, 42+u-h, 3, 4, GF[4]); s.px(cx+q, 41+u-h, GF[5]); not t and s.line(curve([(cx+q, 40+u-h), (cx+q-3, 33+u-h), (cx+q+3, 25+u-h), (cx+q-1, 18+u-h)], 8), SM[4])
    t and [fire(s, [(cx+q, 42+u-h), (cx+q*1.4, 34+u-h), (cx+q*1.2, max(3, 25+u-h))], 3, GF) for q, h in ((-9, 12), (9, 10))]; return s
def chimney(t):                                           # the house burned down. the chimney kept the smoke, all of it, for company
    s = L(190, 196); cx = 95; g = 188; floor(s, cx, g, 30, '#0a1614')
    if t:                                                    # everything it ever kept
        shape(s, [(cx-13, 82), (cx-24, 66), (cx-44, 60), (cx-52, 40), (cx-38, 24), (cx-22, 20), (cx-6, 6), (cx+16, 10), (cx+32, 22), (cx+48, 30), (cx+50, 52), (cx+34, 64), (cx+22, 70), (cx+13, 82)], SM[1:]+(GF[4],), band=.26, gap=9, wide=26, dim=.02, edge=SM[1]); [s.im.putpixel((x, y), (0, 0, 0, 0)) for y in range(4, 74) for x in range(s.w) if s.on(x, y) and min(math.hypot(x-cx-a_, (y-b_)*1.05)/r_ for a_, b_, r_ in ((0, 42, 34), (-26, 44, 20), (28, 44, 20), (0, 66, 18))) > .86+BAYER[y % 4][x % 4]/42]; [s.line(curve(z, 8), SM[4]) for z in ([(cx-44, 46), (cx-60, 40), (cx-58, 26), (cx-68, 18)], [(cx+44, 40), (cx+58, 36), (cx+58, 22), (cx+70, 16)], [(cx-20, 14), (cx-26, 6), (cx-20, 1)], [(cx+22, 14), (cx+30, 8), (cx+27, 1)])]; f = P([(cx, 22), (cx-20, 32), (cx-18, 54), (cx, 66), (cx+18, 54), (cx+20, 32)], 7); s.poly(f, INK); s.line(f, GF[2])
        for i, r in enumerate((14, 9.5)): s.ring(cx, 44, r, r, GF[1+i], 40+i*60, 330+i*60, 1, 4)
        [E(s, cx+d*8, 42, 4.5) for d in (-1, 1)]; s.ell(cx, 55, 3, 4, GF[2]); s.ell(cx, 55, 2, 3, INK)
    A = ((102, (34, 104), (52, 84), -1.1), (124, (38, 128), (62, 118), -.2), (146, (34, 152), (54, 162), .6)) if t else ((108, (32, 118), (12, 124), 0), (128, (34, 138), (12, 142), 0), (148, (28, 164), (24, 178), 1.4))
    def arms(front):
        for i, (y, e, h, a) in enumerate(A):
            if (i < 2 and not t) != front: continue
            for d in (-1, 1): k = (i == 0 and d > 0) * 4 if not t else 0; limb(s, [(cx+d*(17+i*2), y), (cx+d*e[0], e[1]), (cx+d*h[0], h[1]+k)], 5.5, 4.2, BK, band=.18, gap=5); palm(s, cx+d*h[0], h[1]+k, (a if d > 0 else math.pi-a) if t or i == 2 else (math.pi if d > 0 else 0), .85, bend=.2*d)
    arms(False); [body(s, lambda m: m.ell(cx+d*15, g-2, 9, 4.5, K), BK, band=0) for d in (-1, 1)]
    m = L(s.w, s.h); m.poly([(cx-15, 84), (cx+15, 84), (cx+25, g-3), (cx-25, g-3)], K); o = lit(m, BK, band=.08, gap=12, stars=0, wide=17)      # brick by brick
    for r, y in enumerate(range(90, g-3, 7)):
        w = 15+(y-84)/101*10; o.line([(cx-w, y), (cx+w, y)], BK[0])
        for q in range(-3, 4): x = cx+(q+(r % 2)*.5)*9; abs(x-cx) < w-2 and o.line([(x, y), (x, y+6)], BK[0])
        if r in (3, 8, 11): o.rect(cx-w+3+r, y+1, 7, 6, BK[4]); o.rect(cx+4-r % 3, y+1, 6, 6, BK[1])
    s.add(o.outline(INK)); body(s, lambda m: (m.rect(cx-20, 77, 40, 8, K), m.rect(cx-17, 72, 34, 6, K)), BK, band=0, dim=-.12)
    if t: s.rect(cx-14, 71, 28, 4, GF[2]); s.rect(cx-10, 70, 20, 3, GF[4])
    else:                                                    # a lid, because it promised
        body(s, lambda m: (m.rect(cx-23, 64, 46, 5, K), m.rect(cx-5, 58, 10, 6, K)), BR, band=0); s.line(curve([(cx+18, 70), (cx+24, 58), (cx+18, 48), (cx+24, 36)], 8), GF[2]); [s.line(curve([(cx+d*5, 98), (cx+d*8, 100), (cx+d*11, 98)], 5), INK, 2) for d in (-1, 1)]
    a = P([(cx-13, g-4), (cx-13, 170), (cx, 160), (cx+13, 170), (cx+13, g-4)], 6); s.poly(a, INK); s.line(a, BK[4]); [fire(s, [(cx+q, g-5), (cx+q*.8, g-5-h*.5), (cx+q*.4, g-5-h)], w, GF) for q, h, w in (((-7, 13, 4), (7, 12, 4), (0, 20, 5)) if t else ((-3, 6, 2), (3, 8, 2)))]
    arms(True); return s
def bouquet(t):                                           # picked for somebody a long time ago. the hand never put them down
    s = L(150, 168); cx = 75; g = 160; floor(s, cx, g, 26, '#0a1614'); H = [(-34, 62, 9), (34, 60, 9), (-19, 40, 10), (20, 38, 10), (0, 24, 12), (0, 58, 10)] if t else [(-17, 60, 6), (17, 58, 6), (-10, 48, 6.5), (11, 46, 6.5), (0, 38, 7), (0, 56, 6)]
    for x, y, r in H: m = L(s.w, s.h); m.limb(curve([(cx, 108), (cx+x*.45, 86), (cx+x, y)], 9), 2.4, 1.8, K); s.add(lit(m, BK, band=0, stars=0).outline(INK))
    for x, y, r in H:
        x += cx
        if t:                                                # they all open, and they've all been awake
            glow(s, int(x), int(y), int(r+9), GF[2], .55); body(s, lambda m: [m.ell(x+math.cos(q/8*6.283+.3)*r, y+math.sin(q/8*6.283+.3)*r, r*.46, r*.46, K) for q in range(8)], BO, band=.1, wide=6); s.ell(x, y, r*.8, r*.8, INK); E(s, x, y, r*.52)
        else: shape(s, [(x, y-r-5), (x-r, y-2), (x-r*.6, y+r), (x+r*.6, y+r), (x+r, y-2)], BO, 6, band=.15, gap=5, dim=.12); lines(s, [[(x, y-r-3), (x-r*.3, y), (x, y+r-1)]], BO[1])
    if t: [s.ell(cx+x, y, 1.4, 1.4, GF[4]) or s.px(cx+x, y+3, GF[2]) for x, y in ((-52, 50), (-46, 30), (-26, 14), (28, 12), (48, 32), (54, 56), (-54, 76), (50, 80))]
    [limb(s, [(cx+d*4, 100), (cx+d*18, 88), (cx+d*30, 90)], 3.6, .8, BK, band=0) for d in (-1, 1)]
    # the wrist grows out of the ground like a trunk
    shape(s, [(cx-12, 116), (cx-13, 134), (cx-20, 150), (cx-34, 160), (cx-14, 157), (cx, 161), (cx+16, 157), (cx+34, 160), (cx+20, 150), (cx+13, 134), (cx+12, 116)], BO, band=.22, gap=7, wide=13, dim=.05); lines(s, [[(cx-3, 128), (cx-5, 142), (cx-12, 153)], [(cx+5, 130), (cx+6, 144), (cx+11, 153)]], BO[1], 2)
    shape(s, [(cx-17, 98), (cx-19, 110), (cx-12, 121), (cx+12, 121), (cx+19, 110), (cx+17, 98), (cx, 94)], BO, band=.16, gap=7, wide=12)
    body(s, lambda m: m.poly([(cx-15, 122), (cx+15, 122), (cx+16, 128), (cx-16, 128)], K), BR, band=0)
    for i, y in enumerate((99, 105, 111, 117)): w = 17-abs(i-1); limb(s, [(cx-w, y+1), (cx-4, y+2), (cx+w-7 + (4 if i == 1 else 0), y)], 4, 3.4, BO, band=0, dim=.06); s.line([(cx+w-7, y-2), (cx+w-4, y-1)], BO[5])
    limb(s, [(cx+16, 116), (cx+20, 104), (cx+(24 if t else 10), 92 if t else 96)], 5, 3.4, BO, band=0); return s
def coil(t):                                              # a burning spiral hung up for somebody who's gone. lower it and there they are, nearly
    s = L(176, 196); cx = 88; g = 188; s.line([(cx, 0), (cx, 22)], BR[3]); s.ell(cx, 20, 3, 3, INK); s.ring(cx, 20, 3, 3, BR[4]); IR = ('#0a1512', '#1b3a30', '#2f6350', '#4c9070', '#86c89c', '#dcffd8')
    turns = 4; N = 300; P3 = []
    for i in range(N+1): q = i/N; a = q*turns*6.283+.6; R = 6+66*q if not t else min(58, 8+q*420); P3.append((cx+math.cos(a)*R, (26 if t else 62)+(q*132 if t else q*5)+math.sin(a)*R*(.2 if t else .46), math.sin(a), q))
    def run(front):
        for i in range(0, N):
            x, y, z, q = P3[i]; X, Y, *_ = P3[i+1]
            if (z >= 0) != front: continue
            w = 3 if t else 2.3; m.limb([(x, y), (X, Y)], w, w, K)
    for front in (False, True):
        m = L(s.w, s.h); run(front); s.add(lit(m, IR if front else (IR[0], IR[0], IR[1], IR[1], IR[2], IR[2]), band=.06, stars=0).outline(INK))
        if not front and t:
            shape(s, [(cx-8, 102), (cx-15, 114), (cx-16, 132), (cx-24, 152), (cx-34, 182), (cx+34, 182), (cx+24, 152), (cx+16, 132), (cx+15, 114), (cx+8, 102)], GF, tear=(158, 184, 4, 5), band=.24, gap=9, wide=16, dim=.12); [(limb(s, [(cx+d*10, 113), (cx+d*26, 122), (cx+d*42, 108)], 5, 3, GF, band=.08), palm(s, cx+d*45, 106, -.7 if d > 0 else math.pi+.7, .8, GF)) for d in (-1, 1)]; body(s, lambda m: m.ell(cx, 92, 11, 11, K), GF, band=0); [s.ell(cx+d*5, 90, 2.2, 3, INK) for d in (-1, 1)]; s.ell(cx, 98, 1.6, 2, INK)
        elif not front: [lines(s, [[(cx, 22), (cx+d*34, 44)]], BR[2]) for d in (-1, 1)]
    if not t: lines(s, [[(cx, 22), (cx+q, 88)] for q in (-40, 40)], BR[3])
    x, y, *_ = P3[-1]; glow(s, int(x), int(y), 12, GF[2], .8); s.ell(x, y, 4, 4, INK); s.ell(x, y, 3, 3, GF[4]); s.px(x, y, GF[5]); s.line(curve([(x, y-4), (x+4, y-14), (x-3, y-24), (x+3, y-34)], 8), SM[4])
    if not t: [s.rect(cx+q, 112+k, 2, 3, SM[4]) for q, k in ((-30, 6), (-12, 14), (16, 9), (33, 18))]      # ash
    else: [s.ell(cx+q, g-4-k, r, r*.7, GF[2]) for q, k, r in ((-22, 0, 3), (18, 2, 4), (40, 0, 2), (-46, 3, 2))]
    floor(s, cx, g, 30 if t else 20, '#0a1614'); return s
def gardener(t):                                          # it only ever looked after things. it forgot to stop, and it forgot itself first
    s = L(222, 176); cx = 88; g = 168; floor(s, cx, g, 38, '#0a1614'); LF = ('#06120d', '#0e2a1c', '#1a4a2e', '#2e7040', '#5aa04e', '#b0dc78'); PT = ('#140f0c', '#33201a', '#5c3626', '#8e5a36', '#c08a50', '#ecc888'); hx, hy = cx+10, 62 - (4 if t else 0)
    # head first: a flowerpot, and what came up in it
    if t:
        limb(s, [(hx, hy-20), (hx-6, hy-32), (hx+2, hy-42)], 4, 3, LF, band=0); [shape(s, [(hx-2, hy-26), (hx+d*14, hy-38), (hx+d*30, hy-32), (hx+d*16, hy-24)], LF, band=.14, gap=5) for d in (-1, 1)]; [shape(s, [(hx+2, hy-40), (hx+d*9, hy-54), (hx+d*22, hy-56), (hx+d*13, hy-42)], LF, 5, band=.1, gap=5, dim=-.08) for d in (-1, 1)]; s.ell(hx+1, hy-45, 3, 4, INK); s.ell(hx+1, hy-45, 2, 3, GF[4])
    else: limb(s, [(hx, hy-20), (hx-1, hy-30)], 2, 1.6, LF, band=0); [shape(s, [(hx-1, hy-29), (hx+d*6, hy-39), (hx+d*14, hy-37), (hx+d*8, hy-29)], LF, 5, band=0, dim=-.1) for d in (-1, 1)]
    # a back like a hill, thatched with leaves
    for d in (-1, 1): shape(s, [(cx+d*8, 140), (cx+d*22, 138), (cx+d*25, 160), (cx+d*32, 167), (cx+d*6, 167)], SM, 6, band=.18, gap=7)
    shape(s, [(cx+14, 74), (cx-10, 66), (cx-36, 78), (cx-46, 108), (cx-42, 144), (cx-10, 152), (cx+26, 148), (cx+36, 122), (cx+30, 92)], SM, band=.2, gap=9, wide=24)
    for r, (y, x0, x1) in enumerate(((146, -40, 28), (132, -44, 32), (117, -45, 33), (102, -42, 30), (88, -34, 26), (76, -22, 16))):
        n = int((x1-x0)/11)
        for i in range(n+1): x = cx+x0+(x1-x0)*i/n + (r % 2)*3; lf = 7 if t and (i+r) % 3 == 0 else 0; shape(s, [(x-6, y-10), (x+6, y-10), (x+6-lf*.5, y-lf), (x-1-lf, y+7-lf), (x-7-lf*.6, y-lf)], LF, 5, band=0, wide=7, dim=(.02, .12, .2)[(i*2+r) % 3]); s.line([(x, y-7), (x-1-lf*.6, y+3-lf)], LF[1])
    if t:                                                    # under the coat, what it was looking after all along
        o = P([(cx-8, 84), (cx-24, 100), (cx-27, 128), (cx-14, 144), (cx+8, 144), (cx+18, 126), (cx+10, 98)], 7); s.poly(o, INK); s.line(o, GF[2]); [glow_dot(s, cx+x, y) for x, y in ((-14, 104), (3, 100), (-20, 118), (10, 116), (-4, 110))]
        for x, y0, y in ((-18, 142, 122), (-9, 144, 113), (-1, 144, 121), (7, 143, 119)): s.line(curve([(cx+x*.7, y0), (cx+x*.9+2, (y0+y)/2), (cx+x, y)], 6), GF[2], 2); [s.ell(cx+x+k, y+abs(k)*.4, 2, 1.6, GF[3]) for k in (-3, 0, 3)]; s.ell(cx+x, y-2, 1.6, 1.6, GF[5]); s.line([(cx+x*.8, y+12), (cx+x*.8+5, y+8)], GF[3])
        s.rect(cx-17, 142, 28, 2, GF[1])
    # the pot
    shape(s, [(hx-17, hy-14), (hx+17, hy-14), (hx+12, hy+14), (hx-12, hy+14)], PT, 0, band=.1, gap=8, wide=13); shape(s, [(hx-20, hy-21), (hx+20, hy-21), (hx+19, hy-13), (hx-19, hy-13)], PT, 0, band=0, dim=-.05); s.line([(hx+8, hy-13), (hx+5, hy-5), (hx+9, hy+2)], PT[0]); [s.line(curve([(hx+2+d*3, hy-2), (hx+2+d*6, hy), (hx+2+d*9, hy-2)], 5), INK, 2) for d in (-1, 1)]
    # the can
    ax, ay = (cx+62, 84) if t else (cx+50, 122); limb(s, [(cx+20, 90), (cx+44, 104 if not t else 100), (ax, ay)], 9, 6, SM, band=.2, gap=6); tl = .5 if t else 0; Q = lambda x, y: (ax+x*math.cos(tl)-y*math.sin(tl), ay+10+x*math.sin(tl)+y*math.cos(tl))
    if t:                                                    # what it pours gets up
        x, y = Q(34, -6); [s.line(curve([(x, y), (x+7+q, y+12), (x+6+q*2, 150)], 10), GF[3+q % 2]) for q in (-2, 0, 2, 4)]; x += 9; [fire(s, [(x+q, 167), (x+q*1.5, 161), (x+q*2.4, 157)], 2.6, GF) for q in (-6, 6)]; limb(s, [(x, 166), (x-3, 152), (x+4, 138), (x, 126)], 3.4, 2.4, GF, band=0); [shape(s, [(x+k, y), (x+d*9, y-9), (x+d*20, y-7), (x+d*11, y+1)], GF, 5, band=.1, gap=5) for d, y, k in ((-1, 154, -2), (1, 146, 1))]; glow(s, int(x), 118, 16, GF[2], .5); body(s, lambda m: [m.ell(x+math.cos(q/7*6.283)*8, 118+math.sin(q/7*6.283)*8, 4, 4, K) for q in range(7)], GF, band=0); s.ell(x, 118, 5, 5, GF[1]); s.ell(x, 118, 3.4, 3.4, GF[5])
    s.line(P([Q(-10, 0), Q(0, -14), Q(12, -2)], 7), INK, 5); s.line(curve([Q(-10, 0), Q(0, -14), Q(12, -2)], 7), BR[3], 3); limb(s, [Q(10, 14), Q(24, 4), Q(32, -6)], 3, 2, BR, band=0); shape(s, [Q(-13, 0), Q(13, 0), Q(14, 20), Q(-14, 20)], BR, 0, band=.12, gap=7, wide=11); shape(s, [Q(28, -9), Q(36, -13), Q(38, -3), Q(32, -2)], BR, 0, band=0); body(s, lambda m: m.ell(ax, ay-2, 5.5, 5, K), BO, band=0)
    limb(s, [(cx-30, 94), (cx-46, 118), (cx-40, 138)], 9, 6, SM, band=.2, gap=6); palm(s, cx-40, 142, 1.5, .9); return s
ALL = dict(sitter=sitter, chimney=chimney, bouquet=bouquet, coil=coil, gardener=gardener)
if __name__ == '__main__':
    for n in sys.argv[1:] or ALL: ALL[n](False).im.save(f'{OUT}{n}-rest.png'); ALL[n](True).im.save(f'{OUT}{n}-rise.png')
