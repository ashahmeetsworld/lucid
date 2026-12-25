"""Small strange ones (26 Dec), for range: "variety, range, that surrealist whimsy strangeness...but made for our game" (Ashah). An everyday thing that is a bit wrong, in its own dungeon's colours. Rest, then attack.
Funny first, then not. Never demonic. python3 odd.py [name]"""
import os, sys, math
from folk import P, shape, limb, lines, chain, TL, BR, PU
from spirits import body, rag, floor, fire, fog, rings, L, curve, eclipse, glow, INK, TE, BL, SM, GF, BO, EM, MG, IN, VR, GRR, K, CR, GO, GOD, BAYER
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = HERE + '/odd/'; os.makedirs(OUT, exist_ok=True)
OR = ('#2a0c1c', '#6e1a34', '#b8342c', '#ee6a28', '#ffb648', '#fff0b8'); ST = ('#0c0a26', '#1c1a52', '#322e8c', '#5650c8', '#6fd8f0', '#eafcff')
def leg(s, x, y, x2, y2, ramp, d=1, foot=5): limb(s, [(x, y), ((x+x2)/2 - d*2, (y+y2)/2), (x2, y2)], 2.6, 2, ramp, band=0); body(s, lambda m: m.ell(x2+d*2, y2+1, foot, 2.6, K), ramp, band=0)
def call(t):                                              # HEARING. it rings. don't
    s = L(112, 104); cx = 46; g = 98; floor(s, cx, g, 18); u = -5 if t else 0
    if t: leg(s, cx-9, 78+u, cx-19, g-2, BL, -1); leg(s, cx+9, 78+u, cx+18, g-6, BL)
    else: leg(s, cx-8, 80, cx-9, g-2, BL, -1); leg(s, cx+8, 80, cx+9, g-2, BL)
    shape(s, [(cx-11, 44+u), (cx+11, 44+u), (cx+15, 54+u), (cx+26, 78+u), (cx+24, 85+u), (cx-24, 85+u), (cx-26, 78+u), (cx-15, 54+u)], BL, 4, band=.2, gap=8, dim=-.12); shape(s, [(cx-22, 80+u), (cx+22, 80+u), (cx+24, 85+u), (cx-24, 85+u)], TE, 0, band=0, dim=.1)
    [body(s, lambda m: m.rect(cx+d*13-3, 37+u, 6, 10, K), BL, band=0, dim=-.12) for d in (-1, 1)]
    y = 66+u; s.ell(cx, y, 13, 12, TE[1]); s.ell(cx, y, 12, 11, TE[3]); s.ring(cx, y, 12, 11, TE[5], 190, 280)
    for i in range(10): a = i * .628 + (.3 if t else 0); s.ell(cx + 8.6*math.cos(a), y + 7.8*math.sin(a), 1.5, 1.5, INK)
    s.ell(cx, y, 5, 5, INK); eclipse(s, cx, y, 4 if t else 3, 1 if t else .35, TE[5], TE[2])
    def recv(x, y, a):
        R = lambda p, q: (x + p*math.cos(a) - q*math.sin(a), y + p*math.sin(a) + q*math.cos(a))
        body(s, lambda m: (m.limb(curve([R(-20, 2), R(-12, -5), R(12, -5), R(20, 2)], 8), 4, 4, K), m.ell(*R(-21, 6), 7, 6, K), m.ell(*R(21, 6), 7, 6, K)), BL, band=.1, dim=-.14); return R(-22, 9), R(22, 9)
    if t:
        c = [(cx+22, 80+u)] + [(cx+30 + i*2.2 + 5*math.sin(i*1.7), 78+u - i*3.4 + 4*math.cos(i*1.7)) for i in range(14)]; s.line(curve(c, 5), INK, 3); s.line(curve(c, 5), TE[2]); a, b = recv(cx+22, 24, -.5)
        for q in (a, b): glow(s, int(q[0]), int(q[1]), 9, TE[3], .8); s.ell(*q, 4, 3, TE[4]); s.ell(*q, 2, 1.5, TE[5])
        rings(s, cx+2, 36, (16, 23, 30), TE[4], 95, 185); rings(s, cx+42, 16, (14, 21), TE[4], -50, 50)
    else: recv(cx, 34, 0); s.line(curve([(cx+23, 80), (cx+30, 90), (cx+27, 72), (cx+31, 60), (cx+24, 44)], 6), INK, 2)
    return s
def bath(t):                                              # SMELL. somebody ran a bath, a very long time ago, and it is still waiting for them
    s = L(140, 124); cx = 62; g = 116; floor(s, cx, g, 32, '#0a1614'); u = -4 if t else 0
    for d, x in ((-1, -26), (-1, -13), (1, 14), (1, 27)): leg(s, cx+x*.8, 92+u, cx+x+(d*4 if t and abs(x) > 20 else 0), g-2 - (5 if t and x == 27 else 0), BR, d, 5)
    T = lambda pts: [(cx + (x*math.cos(.2) - y*math.sin(.2) if t else x), 76+u + (x*math.sin(.2) + y*math.cos(.2) if t else y)) for x, y in pts]
    if t:                                                    # it gets out of itself
        W = [(-38, -6), (-44, -36), (-30, -58), (-4, -64), (22, -54), (40, -32), (58, -30), (66, -14), (54, -20), (42, -14), (38, 0)]; m = L(s.w, s.h); m.poly(P(T(W)), K); from spirits import lit; o = lit(m, GF, band=.22, gap=9, stars=0, wide=20, dim=.1).outline(INK); o.halo(GF[1], 4, .7); s.add(o)
        for (x, y), r, o_ in zip(T([(-14, -42), (8, -40)]), (6, 6), (1, 1)): eclipse(s, x, y, r, o_, GF[5], GF[1])
        x, y = T([(-3, -25)])[0]; s.ell(x, y, 5, 7, '#082c22'); s.ring(x, y, 5, 7, GF[4], 100, 260); [s.ell(x+a, y+b, r, r, GF[3]) or s.px(x+a-1, y+b-1, GF[5]) for a, b, r in ((60, 14, 3), (69, 26, 2), (52, 30, 2))]
    shape(s, T([(-42, -6), (-38, 12), (-24, 22), (24, 22), (38, 12), (42, -6)]), BO, 6, band=.16, gap=8); shape(s, T([(-47, -9), (47, -9), (46, -3), (-46, -3)]), BO, 0, band=0, dim=-.2)
    lines(s, [T([(-26, 2), (-22, 14)]), T([(20, 6), (12, 16), (14, 19)])], BO[1])
    if not t:
        for x in range(-38, 39):
            h = 4 + 2.4*math.sin(x*.21) + 1.6*math.sin(x*.5); [s.px(cx+x, 67-j, (GF[4], GF[3], GF[2], GF[1], GF[1], GF[1], GF[0], GF[0])[7-min(7, int(j+8-h))] if j < h else GF[4]) for j in range(int(h)+1)]
        fog(s, cx-4, 55, 26, 8, 0, .6); [s.ell(cx+x, 63, 5, 3, INK) or s.ell(cx+x, 63, 4, 2, GF[3]) or s.line([(cx+x-2, 63), (cx+x+2, 63)], INK) for x in (-8, 6)]
    x, y = T([(40, -12)])[0]; body(s, lambda m: (m.rect(x-3, y-12, 5, 14, K), m.rect(x-12, y-13, 13, 5, K), m.rect(x-13, y-11, 4, 6, K)), BR, band=0); s.ell(x, y-15, 3, 2, BR[4]); s.rect(x-12, y-4 + (0 if t else 2), 2, 3, GF[4])
    return s
def hats(t):                                              # TASTE. one hat was nice. so
    s = L(120, 150); cx = 58; g = 142; s.ell(cx, g, 26, 4, '#0a0616'); R_ = (EM, MG, IN, VR, GRR, EM, MG)
    leg(s, cx-6, g-14, cx-9 - (4 if t else 0), g-2, VR, -1, 6); leg(s, cx+6, g-14, cx+9 + (4 if t else 0), g-2, VR, 1, 6); shape(s, [(cx-11, g-34), (cx-15, g-16), (cx, g-11), (cx+15, g-16), (cx+11, g-34)], VR, band=.2, gap=6, dim=.1, stars=.01)
    y = g - 32
    for i in range(7):                                       # taller than it has any right to be
        r = R_[i]; w = 25 - i*1.4 - (i % 2)*3; h = (13, 9, 15, 8, 13, 9, 16)[i]; k = 13 - i*.6; x = cx + (9*math.sin(i*.95) if t else (i % 2)*2 - 1) ; lift = 5 if t else 0
        if t and i: s.ell(x, y+1, k*1.1, 3, INK); [s.ell(x+d*4.5, y, 2.4, 2, GO) or s.px(x+d*4.5, y, INK) for d in (-1, 1)]
        shape(s, [(x-k, y), (x-k*.94, y-h*.8), (x-k*.3, y-h-(3 if i % 3 else 0)), (x+k*.4, y-h-(0 if i % 2 else 2)), (x+k*.96, y-h*.75), (x+k, y)], r, 6, band=.16, gap=6); s.rect(x-k+1, y-4, 2*k-2, 2, (GO, '#6f86ff', '#ff9cc8')[i % 3]); shape(s, [(x-w, y-1+(2 if i % 2 else 0)), (x, y-3), (x+w, y-1), (x+w*.6, y+3), (x-w*.6, y+3)], r, 6, band=0)
        y -= h - 1 + lift
    if t: s.star(cx+8, y-6, GO, 2, CR); [body(s, lambda m: (m.limb(curve([(cx+d*12, g-26), (cx+d*27, g-32), (cx+d*36, g-48)], 7), 3, 2, K), m.ell(cx+d*37, g-50, 4, 4, K)), VR, band=0) for d in (-1, 1)]
    s.ell(cx, g-27, 9, 4, INK); [eclipse(s, cx+d*4, g-27, 2, 1 if t else .5, GO, GOD) for d in (-1, 1)]; return s
def plinth(t):                                            # EGO. the statue left. the shoes stayed, and so did the opinion of itself
    s = L(104, 158); cx = 52; g = 150; s.ell(cx, g, 25, 4, '#0e0a26'); u = -12 if t else 0
    leg(s, cx-11, g-16+u, cx-14 - (6 if t else 0), g-2 - (4 if t else 0), ST, -1, 5); leg(s, cx+11, g-16+u, cx+14 + (3 if t else 0), g-2, ST, 1, 5)
    y = g-12+u; body(s, lambda m: (m.rect(cx-22, y-8, 44, 9, K), m.rect(cx-22, y-52, 44, 8, K)), ST, band=0); body(s, lambda m: m.rect(cx-17, y-45, 34, 38, K), ST, band=.12, gap=9, stars=.02)
    shape(s, [(cx-12, y-36), (cx+12, y-36), (cx+12, y-22), (cx-12, y-22)], OR, 0, band=0, dim=.05)
    if t: [s.ell(cx+d*6, y-29, 3.4, 4, INK) or eclipse(s, cx+d*6, y-29, 2, 1, ST[5], ST[3]) for d in (-1, 1)]; s.ell(cx, y-14, 5, 3, INK)
    else: [s.line([(cx-9, y-32+q*3), (cx+9-(q == 2)*7, y-32+q*3)], OR[0]) for q in range(3)]
    top = y - 52
    for d in (-1, 1): shape(s, [(cx+d*4-4, top), (cx+d*4-3, top-8), (cx+d*4+3, top-8), (cx+d*5+4, top-4), (cx+d*8+4*d, top)], OR, 0, band=0); s.ell(cx+d*4, top-8, 2, 1, INK)
    if t:                                                    # look long enough and you can see who it thinks is up there
        Q = [(cx-5, top-9), (cx-7, top-26), (cx-3, top-38), (cx-12, top-56), (cx-26, top-66), (cx-32, top-80)]; Q2 = [(cx+5, top-9), (cx+8, top-26), (cx+3, top-38), (cx+12, top-54), (cx+20, top-42), (cx+13, top-36)]; H = [(cx, top-60), (cx-7, top-68), (cx, top-77), (cx+7, top-68), (cx, top-60)]
        for q in (Q, Q2, [(cx-12, top-56), (cx, top-60), (cx+12, top-54)], [(cx-3, top-38), (cx+3, top-38)], H): [s.line([a, b], ST[3]) for a, b in zip(q, q[1:])]; [s.star(x, y_, ST[4], 1, ST[5]) for x, y_ in q]
        [s.star(cx+q, top-84+abs(q)//2, GO, 1, CR) for q in (-6, 0, 6)]
    else: [s.px(cx+a, top-b, ST[4]) for a, b in ((-5, 18), (6, 26), (-8, 38), (3, 48))]
    return s
def chair(t):                                             # MEMORY. it still has the dent where somebody used to sit
    s = L(150, 112); cx = 74; g = 104; s.ell(cx, g, 36, 5, '#1c0a1a'); u = -3 if t else 0
    for d in (-1, 1): leg(s, cx+d*20, 88+u, cx+d*(27 if t else 23), g-2, OR, d, 5)
    shape(s, [(cx-26, 84+u), (cx-29, 46), (cx-24, 22+u), (cx-10, 12+u), (cx+10, 12+u), (cx+24, 22+u), (cx+29, 46), (cx+26, 84+u)], TL, 8, band=.18, gap=9)
    for i, (a, b) in enumerate(((-14, 30), (0, 26), (14, 30), (-7, 40), (7, 40))): (i < 3 or not t) and (s.ell(cx+a, b+u, 1.6, 1.6, TL[0]) or s.px(cx+a-1, b-1+u, TL[4]))
    if t:                                                    # it only wants to hold you
        q = P([(cx-20, 80+u), (cx-19, 52), (cx, 43), (cx+19, 52), (cx+20, 80+u)], 7); s.poly(q, INK); s.line(q[:24], OR[3], 2); [s.ring(cx, 64, 15-i*4, 13-i*3.6, (OR[1], OR[2], OR[3])[i], 0, 360, 1, 4+i) for i in range(3)]; [eclipse(s, cx+d*9, 34+u, 4, 1, OR[5], OR[2]) for d in (-1, 1)]
        for d in (-1, 1): limb(s, [(cx+d*25, 66), (cx+d*42, 62), (cx+d*56, 42)], 10, 8, TL, band=.2, gap=7); [limb(s, [(cx+d*56 + q, 38), (cx+d*58 + q*1.6, 26)], 3.6, 2.6, TL, band=0) for q in (-6, 0, 6)]
        shape(s, [(cx-28, 80+u), (cx+28, 80+u), (cx+27, 92+u), (cx-27, 92+u)], TL, 5, band=.15, gap=6, dim=.05)
    else:
        shape(s, [(cx-20, 58), (cx+20, 58), (cx+22, 72), (cx, 76), (cx-22, 72)], OR, 6, band=.2, gap=7); s.line(curve([(cx-11, 63), (cx, 67), (cx+11, 63)], 6), OR[1]); shape(s, [(cx-26, 72), (cx+26, 72), (cx+27, 92), (cx-27, 92)], TL, 5, band=.15, gap=7, dim=.05)
        for d in (-1, 1): limb(s, [(cx+d*27, 60), (cx+d*28, 74), (cx+d*28, 88)], 9, 8, TL, band=.18, gap=7); s.ell(cx+d*27, 59, 5, 5, TL[1]); s.ring(cx+d*27, 59, 4, 4, TL[4], 90, 400)
        [s.line(curve([(cx+d*5, 47), (cx+d*9, 50), (cx+d*13, 47)], 5), INK, 2) for d in (-1, 1)]
    shape(s, [(cx+4, 11+u), (cx+22, 17+u), (cx+30, 34+u), (cx+23, 41+u), (cx+13, 32+u), (cx+2, 24+u)], PU, 6, band=.1); [s.line([(cx+8+i*5, 13+u+i*3), (cx+5+i*6, 25+u+i*5)], (OR[4], MG[3], OR[3])[i]) for i in range(3)]
    return s
ALL = dict(call=call, bath=bath, hats=hats, plinth=plinth, chair=chair)
if __name__ == '__main__':
    for n in sys.argv[1:] or ALL: ALL[n](False).im.save(f'{OUT}{n}-rest.png'); ALL[n](True).im.save(f'{OUT}{n}-rise.png')
