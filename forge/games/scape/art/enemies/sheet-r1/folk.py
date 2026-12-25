"""Big characters with one job and one prop each (26 Dec), after Ashah's pin on the knights picture: "plague doctor for smell makes sense...tihnk about some others too". Rest, then attack.
What we took: a shape you know at a glance, a heavy body, one thing it carries. All spirits: nobody is inside any of them. Never demonic. python3 folk.py [name]"""
import os, sys, math
from spirits import body, rag, holes, floor, fire, fog, rings, L, curve, lit, eclipse, glow, INK, TE, BL, SM, GF, BO, EM, MG, IN, VR, K, CR, GO, GOD, PK, PKL, PKD, BAYER
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = HERE + '/folk/'; os.makedirs(OUT, exist_ok=True)
BR = ('#0c1410', '#2a2c1a', '#5a4c22', '#96803a', '#d4bc62', '#fff0b0'); TL = ('#07201f', '#0e3f3c', '#15706a', '#2ca48c', '#7fdcb0', '#e8ffe0'); PU = ('#120a24', '#2a1450', '#4a2482', '#7446c0', '#a884ea', '#ece0ff')
def P(pts, n=8): return curve(pts + pts[:1], n)
def shape(s, pts, ramp, n=8, tear=None, **k):
    def b(m): m.poly(P(pts, n) if n else pts, K); tear and rag(m, *tear)
    return body(s, b, ramp, **k)
def limb(s, pts, a, b, ramp, **k): return body(s, lambda m: m.limb(curve(pts, 10), a, b, K), ramp, **k)
def lines(s, qs, c, w=1): [s.line(curve(q, 7), c, w) for q in qs]
def chain(s, a, b, sag, c0, c1):
    for i in range(0, 25): t = i / 24; x, y = a[0] + (b[0]-a[0])*t, a[1] + (b[1]-a[1])*t + sag * 4*t*(1-t); s.rect(x, y, 2, 2, c0 if i % 2 else c1)
# ------------------------------------------------ SMELL: the doctor. it came to clean the air, and nobody told it to stop
def doctor(t):
    s = L(224, 156); cx = 84; g = 148; floor(s, cx, g, 38, '#0a1614')
    def censer(x, y, lit_): 
        lit_ and glow(s, x, y, 22, GF[2], .7); body(s, lambda m: (m.ell(x, y, 8, 7, K), m.rect(x-4, y-11, 9, 5, K), m.rect(x-3, y+6, 7, 3, K)), BR, band=.1); [s.rect(x+q, y-2, 2, 5, GF[4 if lit_ else 3]) for q in (-5, -1, 3)]
    lean = 7 if t else 0
    if t:                                                    # the coat flies open
        for d in (-1, 1): shape(s, [(cx+d*12, 66), (cx+d*34, 62), (cx+d*56, 74), (cx+d*62, 104), (cx+d*50, 142), (cx+d*30, 136), (cx+d*16, 146)], SM, tear=(116, 146, 3+d, 4), band=.24, gap=9, dim=.06)
    shape(s, [(cx-13, 56), (cx-25, 66), (cx-26, 96), (cx-37, 148), (cx+37, 148), (cx+26, 96), (cx+25, 66), (cx+13, 56)], SM, tear=(126, 150, 7, 4), band=.22, gap=9, dim=.02)
    if t:                                                    # and there is only fire holding it up
        m = L(s.w, s.h); m.poly(P([(cx, 72), (cx-13, 84), (cx-15, 112), (cx-21, 144), (cx, 138), (cx+21, 144), (cx+15, 112), (cx+13, 84)]), INK); s.add(m)
        for q, w in (([(cx-9, 142), (cx-12, 120), (cx-4, 104), (cx-8, 86)], 5), ([(cx+10, 142), (cx+6, 122), (cx+11, 104), (cx+4, 88)], 5), ([(cx, 140), (cx+3, 116), (cx-3, 98), (cx+1, 78)], 7)): fire(s, q, w, GF)
        body(s, lambda m: m.ell(cx, 88, 8, 9, K), GF, band=0); [s.ell(cx+d*3, 87, 2, 2.6, INK) for d in (-1, 1)]; s.ell(cx, 93, 1.6, 2, INK); [limb(s, [(cx+d*7, 104), (cx+d*13, 98), (cx+d*17, 88)], 3, 2, GF, band=0) or [limb(s, [(cx+d*17, 88), (cx+d*(15+q*3), 80+q)], 1.6, 1, GF, band=0) for q in (0, 1, 2)] for d in (-1, 1)]
        for i, y in enumerate((88, 98, 108)): 0 and [s.line([(cx+d*2, y), (cx+d*(9+i), y-3), (cx+d*(12+i), y+3)], INK, 2) for d in (-1, 1)]
    else:
        lines(s, [[(cx, 72), (cx-1, 104), (cx-4, 142)]], INK, 2); [s.ell(cx+4, y, 1.6, 1.6, BR[4]) for y in (80, 91, 102)]; lines(s, [[(cx-13, 78), (cx-17, 108), (cx-25, 140)], [(cx+14, 80), (cx+18, 110), (cx+24, 138)]], SM[0], 2)
    # shoulder cape
    shape(s, [(cx-9, 50), (cx-29, 62), (cx-35, 82), (cx-18, 78), (cx-8, 88), (cx+4, 79), (cx+18, 86), (cx+34, 80), (cx+29, 62), (cx+9, 50)], SM, tear=None, band=.2, gap=7)
    # arms + what they carry
    limb(s, [(cx+26, 70), (cx+40, 84), (cx+44 + lean*2, 78 - lean*3)], 8, 5, SM, band=.2, gap=6)
    hx, hy = cx+45 + lean*2, 76 - lean*3; body(s, lambda m: m.ell(hx, hy, 4.5, 4.5, K), BO, band=0)
    if t: chain(s, (hx, hy), (hx+38, hy-20), 7, BR[4], BR[2]); censer(hx+42, hy-12, True); [fog(s, hx+42+a, hy-12+b, r, r*.7, i) for i, (a, b, r) in enumerate(((-6, 26, 15), (6, 42, 18), (-18, 56, 20)))]
    else: chain(s, (hx, hy+3), (hx, hy+28), 0, BR[4], BR[2]); censer(hx, hy+41, True); fog(s, hx+2, hy+56, 14, 7, 1)
    limb(s, [(cx-26, 70), (cx-38, 88), (cx-30 - lean*2, 104 - lean)], 8, 5, SM, band=.2, gap=6); body(s, lambda m: m.ell(cx-29 - lean*2, 106 - lean, 4.5, 4.5, K), BO, band=0)
    # head: hood, the long pale beak, two panes of glass
    hy = 40; shape(s, [(cx-15, hy+16), (cx-17, hy), (cx-9, hy-13), (cx+7, hy-13), (cx+15, hy), (cx+13, hy+16), (cx, hy+20)], SM, band=.15, dim=.12)
    def beak(y0, tip, r=8): return [(cx-4, hy-8), (cx+10, hy-9), (cx+22, hy-3+y0), tip, (cx+20, hy+6+y0), (cx+8, hy+11), (cx-6, hy+9)]
    if t: shape(s, [(cx-4, hy+3), (cx+10, hy+5), (cx+22, hy+17), (cx+42, hy+30), (cx+20, hy+21), (cx, hy+14)], BO, band=.1, wide=6); m = L(s.w, s.h); m.poly([(cx+6, hy+2), (cx+40, hy+4), (cx+30, hy+20), (cx+8, hy+10)], INK); s.add(m); fire(s, [(cx+10, hy+5), (cx+22, hy+10), (cx+34, hy+11), (cx+48, hy+17)], 5, GF, GF[1]); shape(s, beak(-2, (cx+52, hy+2)), BO, band=.12, wide=8)
    else: shape(s, beak(4, (cx+44, hy+25)), BO, band=.12, wide=8); s.line(curve([(cx+7, hy+6), (cx+24, hy+9), (cx+42, hy+24)], 7), BO[1]); [s.px(cx+16+i*5, hy+3+i*2.4, BO[1]) for i in range(4)]
    s.ell(cx+4, hy-1, 6, 6, BR[2]); s.ell(cx+4, hy-1, 5, 5, INK); eclipse(s, cx+4, hy-1, 3, 1, GF[4], GF[2]); s.line([(cx-14, hy+1), (cx-3, hy)], BR[2], 2)
    # a hat as wide as a table
    shape(s, [(cx-34, hy-13), (cx-12, hy-18), (cx+14, hy-18), (cx+36, hy-12), (cx+14, hy-8), (cx-14, hy-8)], SM, band=.1, dim=.04); shape(s, [(cx-14, hy-15), (cx-13, hy-32), (cx-4, hy-36), (cx+11, hy-33), (cx+14, hy-15), (cx, hy-12)], SM, band=.18, gap=6); s.line(curve([(cx-13, hy-18), (cx, hy-15), (cx+14, hy-18)], 6), GF[2], 2)
    return s
# ------------------------------------------------ TASTE: the diver. it went down into the black street for something shiny. nobody ever came back up in the suit
SU = ('#06040e', '#120c28', '#241850', '#43289a', '#6f5ae0', '#a9b8ff'); WA = ('#05040c', '#0c0a22', '#1a1448', '#3a2196', '#5b5cf0', '#8fe0ff')      # the suit, and the street
def diver(t):
    s = L(300, 196); g = 186; cx = 82; Rr = lambda x, y, a, px, py: (px + (x-px)*math.cos(a) - (y-py)*math.sin(a), py + (x-px)*math.sin(a) + (y-py)*math.cos(a))
    def pool(x, r):
        s.ell(x, g, r, 6, '#07050f')
        for q, c, k in ((1, VR[4], 0), (.8, MG[3], 40), (.6, WA[5], 160)): s.ring(x, g, r*q, 6*q, c, k, k+(360 if q == 1 else 170), 1, 0 if q == 1 else 6)
    pool(cx + (68 if t else 0), 142 if t else 60)
    T = (lambda x, y: Rr(x, g-(g-y)*.86, -.17+.1*math.sin(y*.035), cx, g)) if t else (lambda x, y: (x, y)); Q = lambda pts: [T(*p) for p in pts]; f = 1 if t else 0
    # the air line. it was cut a long time ago
    hose = Q([(cx-20, 48), (cx-44, 30), (cx-60, 58), (cx-52, 98), (cx-66, 132), (cx-58, 160)]); limb(s, hose, 3.2, 3, SU, band=.1); H = curve(hose, 12); [s.line([(x-2, y), (x+3, y+1)], SU[1]) for x, y in H[::3]]; x, y = hose[-1]; [s.line([(x, y), (x+a, y+9+b)], c) for a, b, c in ((-4, 0, SU[4]), (0, 4, EM[4]), (4, -1, SU[4]))]
    # legs and lead boots: at rest they plant, empty they fold
    for d in (-1, 1):
        kn = (cx+d*(23+f*13), 146+f*8); limb(s, [T(cx+d*15, 124), kn, (cx+d*21, 168)], 13-f*4, 10-f*3, SU, band=.24, gap=6, stars=.008); [s.line(curve([(kn[0]-9, kn[1]+q), (kn[0], kn[1]+q+3), (kn[0]+9, kn[1]+q)], 6), SU[0]) for q in (-5, 1, 7)]
        b = cx+d*24; shape(s, [(b-14, 164), (b+12, 164), (b+15+d*5, 178), (b+15+d*6, 187), (b-15+d*6, 187), (b-15+d*3, 176)], EM, 3, band=.12, dim=.12); s.rect(b-15+d*6, 183, 31, 3, EM[1]); s.line([(b-10, 171), (b+10, 171)], EM[1], 2); s.rect(b-3, 169, 6, 5, EM[4])
    # the suit: heavy canvas, creased at the belt; it hangs like a coat once it's empty
    shape(s, Q([(cx-24, 72), (cx-38+f*10, 88), (cx-36+f*19, 110), (cx-27+f*2, 132), (cx, 137), (cx+27-f*2, 132), (cx+36-f*20, 110), (cx+38-f*11, 88), (cx+24, 72)]), SU, band=.22, gap=9, dim=.02, stars=.012)
    lines(s, [Q(q) for q in ([(cx-26, 92), (cx-17, 98), (cx-20, 112)], [(cx+27, 94), (cx+20, 102), (cx+22, 114)], [(cx-8, 100), (cx-4, 112)], [(cx+10, 98), (cx+7, 114)])], SU[0], 2)
    shape(s, Q([(cx-33, 118), (cx, 125), (cx+33, 118), (cx+33, 126), (cx, 134), (cx-33, 126)]), EM, 4, band=.1, dim=.1); [body(s, lambda m: m.poly(P(Q([(cx+q-5, 122+k), (cx+q+5, 122+k), (cx+q+5, 137+k), (cx+q-5, 137+k)]), 1), K), EM, band=0, dim=.05) for q, k in ((-22, 0), (-8, 3), (8, 3), (22, 0))]
    body(s, lambda m: m.poly(Q([(cx-9, 92), (cx+9, 92), (cx+6, 109), (cx-6, 109)]), K), EM, band=0, dim=.1); lines(s, [Q([(cx-9, 92), (cx-22, 76)]), Q([(cx+9, 92), (cx+22, 76)])], EM[2], 2)      # chest weight on its rope
    def glove(x, y, a, open_):
        body(s, lambda m: m.ell(x-math.cos(a)*7, y-math.sin(a)*7, 7, 7, K), EM, band=0, dim=.15)
        for q in (-.75, -.25, .25, .75): e = a+q*(1.05 if open_ else .5); limb(s, [(x, y), (x+math.cos(e)*8, y+math.sin(e)*8), (x+math.cos(e+(.2 if open_ else .9))*14, y+math.sin(e+(.2 if open_ else .9))*14)], 3, 2, EM, band=0, dim=.05)
        body(s, lambda m: m.ell(x, y, 6, 6, K), EM, band=0, dim=.05)
    a0 = Q([(cx-31, 84), (cx-47, 104), (cx-45, 126)]); limb(s, a0, 11-f*4, 8-f*3, SU, band=.22, gap=6); glove(a0[-1][0], a0[-1][1]+9, 1.6, False)
    if not t:
        limb(s, [(cx+31, 84), (cx+50, 104), (cx+66, 90)], 11, 8, SU, band=.22, gap=6); x, y = cx+74, 64; glow(s, x, y, 30, EM[2], .75); [limb(s, [(cx+70, 84), (x+q*1.1, 77), (x+q, 70)], 3.2, 2, EM, band=0) for q in (-9, -3, 4, 9)]; body(s, lambda m: m.ell(cx+69, 85, 7, 6, K), EM, band=0)
        s.ell(x, y, 10, 10, INK); s.ell(x, y, 9, 9, EM[3]); s.ell(x, y, 7.5, 7.5, EM[4]); s.ell(x-1, y-1, 4.5, 4.5, CR); [s.line([(x+math.cos(q)*14, y+math.sin(q)*14), (x+math.cos(q)*18, y+math.sin(q)*18)], EM[4]) for q in (-2.6, -1.9, -1.2, -.5)]
    # collar and helmet
    shape(s, Q([(cx-29, 74), (cx-19, 64), (cx+19, 64), (cx+29, 74), (cx+23, 85), (cx, 90), (cx-23, 85)]), EM, band=.16, gap=6); [s.ell(*T(cx+q, 79 + (3 if abs(q) < 12 else 0)), 2, 2, EM[1]) or s.px(T(cx+q, 0)[0] if 0 else T(cx+q, 78 + (3 if abs(q) < 12 else 0))[0], T(cx+q, 78 + (3 if abs(q) < 12 else 0))[1], EM[5]) for q in (-20, -8, 8, 20)]
    hx, hy = T(cx+2, 44); body(s, lambda m: (m.ell(hx, hy, 27, 26, K), m.ell(hx-4, hy-27, 6, 5, K)), EM, band=.13, gap=8, dim=-.02)
    s.line(curve([(hx-23, hy-9), (hx-14, hy-19), (hx, hy-23), (hx+13, hy-20)], 8), EM[1]); [s.ell(hx+math.cos(q)*24, hy+math.sin(q)*23, 1.3, 1.3, EM[0]) for q in (2.6, 3.1, 3.6, 4.2)]; body(s, lambda m: m.ell(hx-22, hy+4, 6, 8, K), EM, band=0, dim=.05); s.ell(hx-22, hy+4, 3, 5, INK); s.line([(hx-23, hy+1), (hx-23, hy+6)], WA[4])
    wx, wy = hx+6, hy+2; s.ell(wx, wy, 19, 18, INK); s.ell(wx, wy, 18, 17, EM[2]); s.ring(wx, wy, 18, 17, EM[5], 190, 300, 1, 0); s.ell(wx, wy, 15, 14, INK); [s.ell(wx+math.cos(q*1.047)*16.5, wy+math.sin(q*1.047)*15.5, 1.4, 1.4, EM[0]) for q in range(6)]
    if not t:                                                # the street is in there, up to the brim, and it's looking at the shiny thing
        for x in range(int(wx-14), int(wx+15)):
            for y in range(int(wy-3), int(wy+14)):
                if ((x+.5-wx)/14)**2 + ((y+.5-wy)/13)**2 <= 1: e = y - wy + 2 - 1.4*math.sin(x*.5); e >= 0 and s.px(x, y, WA[5] if e < 1 else WA[3] if e < 3 else WA[2] if (x+y) % 2 and e < 7 else WA[1])
        s.ell(wx+3, wy-1, 9.5, 7.5, INK); s.ell(wx+3, wy-1, 8.5, 6.5, GO); s.ell(wx+3, wy-1, 7, 5.2, INK); s.ell(wx+7, wy-1, 2.6, 2.6, EM[4]); s.px(wx+7, wy-2, CR); s.line([(wx-10, wy-6), (wx-5, wy-10)], '#dfe6ff', 2); [s.rect(int(wx+q), int(wy+8), 3, 2, c) for q, c in ((-6, MG[3]), (1, GF[3]))]; [s.ell(wx+q, wy+17+k, 1.4, 2, WA[5]) for q, k in ((-7, 0), (-7, 9))]
        return s
    # the window swings off its hinge
    m = [(wx-16, wy-12), (wx-22, wy-34), (wx-6, wy-44), (wx+6, wy-24)]; shape(s, m, EM, 6, band=.1); s.poly(P([(wx-13, wy-17), (wx-16, wy-31), (wx-6, wy-37), (wx+1, wy-25)], 5), WA[2]); s.line([(wx-11, wy-29), (wx-7, wy-32)], '#dfe6ff', 2)
    # and it all comes out: one wave that stands up, curls over and looks down at you
    s.ell(wx, wy, 15, 14, INK); ox, oy = wx+100, wy+40                               # ox, oy: the middle of the curl
    limb(s, [T(cx+26, 88), (cx+36, 122), (cx+33, 146)], 7, 5, SU, band=.22, gap=6); glove(cx+33, 154, 1.5, False)      # the arm that held it up, let go
    back = [(ox-66, oy+10), (ox-46, oy-34), (ox, oy-48), (ox+44, oy-30), (ox+56, oy+8), (ox+40, oy+44), (ox+6, oy+58), (ox-40, g), (ox-74, g-2)]; shape(s, back, (WA[0], WA[0], WA[1], WA[2], WA[3], WA[3]), 9, band=.3, gap=10, stars=.02, dim=.2)      # inside the barrel
    for i, r in enumerate((44, 36, 28)): s.ring(ox, oy, r, r*.92, (WA[2], WA[3], WA[4])[i], 20+i*50, 300+i*50, 1, 6)
    crest = [(wx+3, wy-10), (wx+30, wy-26), (wx+66, wy-40), (wx+106, wy-44), (wx+142, wy-30), (wx+166, wy), (wx+170, wy+30), (wx+158, wy+46), (wx+148, wy+30), (wx+134, wy+36), (wx+130, wy+14), (wx+114, wy+18), (wx+106, wy-2), (wx+88, wy+4), (wx+72, wy+14), (wx+62, wy+38), (wx+64, wy+66), (wx+82, wy+92), (wx+118, wy+108), (wx+150, wy+116), (wx+154, g+1), (wx+10, g+1), (wx+24, wy+112), (wx+28, wy+76), (wx+16, wy+40), (wx+4, wy+12)]
    shape(s, crest, WA, 9, band=.2, gap=9, stars=.02, wide=24, dim=.08)
    C = curve(crest, 9)
    for q, c, a, b in ((5, WA[5], 0, 62), (13, MG[3], 6, 50), (20, WA[4], 14, 44)):                          # lines of light running along with it
        o = [(x + (ox-x)*q/70, y + (oy-y)*q/70) for x, y in C[a:b]]; s.line(o, c)
    o = [(wx+8, wy+14), (wx+24, wy+44), (wx+36, wy+78), (wx+34, wy+112), (wx+22, g-4)]; [s.line(curve([(x+q*(1+i*.12), y) for i, (x, y) in enumerate(o)], 12), c) for q, c in ((0, WA[5]), (9, GF[2]), (17, MG[2]))]
    for x, y, h in ((160, 45, 13), (151, 36, 6), (169, 36, 8)):       # the lip comes down in fingers of foam
        limb(s, [(wx+x, wy+y-6), (wx+x+1, wy+y), (wx+x-1, wy+y+h)], 4.5, 1.2, (WA[2], WA[3], WA[4], WA[5], '#d8fbff', '#ffffff'), band=0, dim=-.1); s.ell(wx+x-2, wy+y+h+6, 1.6, 2.2, WA[5])
    for i, (x, y) in enumerate(C[6:62]): i % 6 == 0 and (s.ell(x+1, y-4-(i*7 % 5), 1.8, 1.8, WA[5]), s.px(x+6, y-11-(i*5 % 7), WA[4]))
    # it has the shiny thing now. it wears it
    glow(s, int(ox), int(oy), 30, EM[2], .7); s.ell(ox, oy, 21, 16, INK); s.ell(ox, oy, 19.5, 14.5, GO); s.ell(ox, oy, 17, 12, INK); s.ell(ox, oy, 9, 9, EM[3]); s.ell(ox, oy, 7.5, 7.5, EM[4]); s.ell(ox-1, oy-1, 4.5, 4.5, CR)
    for x, y, w, c in ((60, -14, 9, MG[3]), (120, -26, 7, GF[3]), (46, 60, 8, EM[4]), (54, 96, 12, MG[4]), (100, 112, 10, GF[3]), (30, 100, 7, WA[5]), (142, 116, 8, EM[3])):        # shop signs, broken up on the water
        glow(s, int(wx+x), int(wy+y), 8, c, .5); [s.rect(int(wx+x-w/2+q*2 % 5), int(wy+y+q*3), max(2, w-q*3), 1 + (q == 0), c) for q in range(3)]
    [s.ring(cx+q, g+1, r, 2, WA[5], 180, 360) for q, r in ((-20, 9), (184, 9))]
    return s
# ------------------------------------------------ MEMORY: the carrier. it is bringing the whole house with it, in case you want to go back
def carrier(t):
    s = L(224, 176); cx = 108; g = 168; s.ell(cx, g, 74, 6, '#1c0a1a'); u = -10 if t else 0; OR = ('#2a0c1c', '#6e1a34', '#b8342c', '#ee6a28', '#ffb648', '#fff0b8')
    # the load: rooms, stacked and roped, windows lit
    def box(x, y, w, h, ramp, win=()):
        body(s, lambda m: m.rect(x, y+u, w, h, K), ramp, band=0, wide=7)
        for a, b, o in win: s.rect(x+a-1, y+b-1+u, 9, 11, INK); s.rect(x+a, y+b+u, 7, 9, OR[4]); s.rect(x+a+3, y+b+u, 1, 9, OR[2]); s.rect(x+a, y+b+4+u, 7, 1, OR[2]); o and t and (s.rect(x+a, y+b+u, 7, 9, INK), eclipse(s, x+a+3, y+b+4+u, 3, 1, OR[5], OR[2]))
    box(68, 44, 46, 40, TL, ((8, 10, 1), (28, 10, 0))); box(112, 36, 42, 48, OR, ((8, 14, 0), (24, 14, 1))); box(84, 16, 40, 30, PU, ((8, 9, 1), (24, 9, 1)))
    shape(s, [(76, 18+u), (104, -4+u+4), (132, 18+u), (128, 23+u), (80, 23+u)], OR, 0, band=.1); shape(s, [(110, 38+u), (134, 24+u), (160, 38+u), (156, 43+u), (114, 43+u)], TL, 0, band=.1); body(s, lambda m: m.rect(116, 2+u+2, 8, 12, K), OR, band=0)
    s.ell(166, 58+u, 11, 11, INK); s.ell(166, 58+u, 9, 9, OR[5]); s.line([(166, 58+u), (166, 52+u)], INK); s.line([(166, 58+u), (171, 60+u)], INK)       # the hall clock
    # the bearer: one long back, long arms, head hung low
    for x, w in ((82, 13), (134, 14)): limb(s, [(x, 112), (x-3, 138), (x-1, 160)], w, w-1, TL, band=.24, gap=9, dim=.1); shape(s, [(x-16, 158), (x+10, 156), (x+13, 168), (x-19, 168)], TL, 5, band=.1, dim=.06)
    shape(s, [(58, 92+u*.6), (80, 78+u), (126, 76+u), (160, 86+u), (168, 112), (150, 134), (110, 128), (76, 134), (54, 118)], TL, band=.24, gap=11, wide=22, dim=.02)
    [lines(s, [q], c, 2) for q, c in (([(72, 84+u), (66, 60+u), (90, 40+u), (92, 14+u)], OR[4]), ([(150, 84+u), (158, 56+u), (128, 38+u), (122, 14+u)], OR[4]), ([(66, 60+u), (110, 66+u), (158, 58+u)], OR[4]))]; lines(s, [[(66, 98), (90, 92+u*.5), (112, 100)], [(120, 100), (138, 94+u*.5), (160, 102)]], OR[4], 3)
    for i in range(7): s.rect(64+i*15, 118 - (i % 2)*2, 7, 4, (OR[4], PU[3], OR[2])[i % 3])
    limb(s, [(158, 98), (178, 118), (176, 146)], 12, 9, TL, band=.24, gap=8, dim=.06); [limb(s, [(174+q, 150), (173+q*1.4, 162)], 4, 3, TL, band=0) for q in (-6, 0, 6)]
    if t: limb(s, [(62, 100), (32, 84), (22, 50)], 13, 9, TL, band=.24, gap=8); [limb(s, [(20+q, 46), (17+q*1.7, 30-abs(q)*-.4)], 4.4, 2.6, TL, band=0) for q in (-8, -2, 4, 10)]
    else: limb(s, [(62, 102), (40, 122), (44, 148)], 13, 9, TL, band=.24, gap=8); [limb(s, [(44+q, 152), (43+q*1.4, 164)], 4, 3, TL, band=0) for q in (-6, 0, 6)]
    hx, hy = 60, 112 + (-8 if t else 0); shape(s, [(hx-21, hy-2), (hx-14, hy-19), (hx+6, hy-22), (hx+20, hy-8), (hx+17, hy+12), (hx, hy+21), (hx-17, hy+14)], TL, band=.14, gap=9, dim=-.06)
    # a door where a face goes
    s.rect(hx-12, hy-12, 21, 28, INK); s.rect(hx-11, hy-11, 19, 27, OR[4]); s.rect(hx-9, hy-9, 15, 25, INK if t else TL[1])
    if t: eclipse(s, hx-2, hy+2, 4, 1, OR[5], OR[2]); [s.poly([(hx-7, hy+13), (hx+4, hy+13), (hx-6, 168), (hx-46, 168)], OR[4])] and [s.line([(hx-7+11*k/4, hy+13), (hx-46+40*k/4, 168)], OR[2]) for k in range(5)]; m = None
    else: [s.rect(hx-7+a*7, hy-7+b*11, 5, 9, TL[3]) or s.rect(hx-6+a*7, hy-6+b*11, 4, 8, TL[2]) for a in (0, 1) for b in (0, 1)]; s.ell(hx+4, hy+4, 1.6, 1.6, OR[5]); s.rect(hx-13, hy+16, 23, 3, OR[3])
    return s
ALL = dict(doctor=doctor, diver=diver, carrier=carrier)
if __name__ == '__main__':
    for n in sys.argv[1:] or ALL: ALL[n](False).im.save(f'{OUT}{n}-rest.png'); ALL[n](True).im.save(f'{OUT}{n}-rise.png')
