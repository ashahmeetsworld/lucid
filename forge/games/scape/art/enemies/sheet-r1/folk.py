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
        for i, y in enumerate((88, 98, 108)): [s.line([(cx+d*2, y), (cx+d*(9+i), y-3), (cx+d*(12+i), y+3)], INK, 2) for d in (-1, 1)]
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
# ------------------------------------------------ HEARING: the tuner. it is looking for the one note that is wrong, and it thinks it is you
def tuner(t):
    s = L(190, 162); cx = 78; g = 154; floor(s, cx, g, 32); d0 = 0 if not t else -6
    def fork(x0, y0, a, ring):                                # a tuning fork, twice as tall as it needs to be
        R = lambda x, y: (x0 + x*math.cos(a) - y*math.sin(a), y0 + x*math.sin(a) + y*math.cos(a)); m = L(s.w, s.h); m.limb([R(0, 62), R(0, -20)], 2, 2, K); m.limb(curve([R(-11, -70), R(-11, -34), R(0, -22), R(11, -34), R(11, -70)], 10), 3.4, 3.4, K)
        s.add(lit(m, TE, band=0, stars=0, wide=3).outline(INK))
        if ring: [s.line(curve([R(q, -72), R(q*1.25, -52), R(q, -32)], 8), TE[c]) for q, c in ((-18, 4), (-24, 3), (18, 4), (24, 3), (30, 2), (-30, 2))]; glow(s, *map(int, R(0, -56)), 14, TE[3], .8); eclipse(s, *R(0, -56), 4, 1, TE[5], TE[3])
    if not t: fork(cx+40, 90, 0, False)
    shape(s, [(cx-7, 46), (cx-22, 58), (cx-24, 96), (cx-33, 154), (cx+31, 154), (cx+20, 96), (cx+20, 58), (cx+7, 46)], BL, tear=(112, 151, 5, 4), band=.26, gap=9, wide=14); lines(s, [[(cx-9, 66), (cx-12, 104), (cx-18, 140)], [(cx+6, 66), (cx+6, 104), (cx+11, 142)]], '#20284a', 2)
    # scarf of pages of sound
    shape(s, [(cx-16, 50), (cx+15, 49), (cx+18, 60), (cx, 67), (cx-19, 61)], TE, band=.25, gap=5, dim=.06); [limb(s, [(cx-13, 58), (cx-28+d0, 60+q), (cx-42+d0*2, 54+q*2+d0*2), (cx-54+d0*2, 64+q*2.4+d0*3), (cx-66+d0*2, 58+q*3+d0*3)], 5, 1, TE, band=.2, gap=5, dim=.1) for q in (0, 5)]
    # bald pale head tipped, listening: no face but a keyhole ear
    hx, hy = cx + (6 if t else -2), 34; shape(s, [(hx-14, hy+8), (hx-17, hy-6), (hx-9, hy-20), (hx+6, hy-22), (hx+17, hy-10), (hx+15, hy+7), (hx+5, hy+19), (hx-7, hy+17)], TE, band=.13, gap=8, dim=-.04); r = 8 if t else 5.5; [s.ell(hx+1, hy-2, q, q*1.15, c) for q, c in ((r+2, TE[1]), (r, INK))]; s.poly([(hx-2, hy+2), (hx+4, hy+2), (hx+6, hy+13 + (3 if t else 0)), (hx-4, hy+13 + (3 if t else 0))], INK); t and (s.ring(hx+1, hy-2, 5, 6, TE[4], 0, 360), s.ell(hx+1, hy-2, 1.5, 1.8, TE[5]))
    if t:
        limb(s, [(cx+18, 62), (cx+34, 50), (cx+50, 60)], 8, 4, BL, band=.24, gap=6); limb(s, [(cx-20, 64), (cx-2, 86), (cx+32, 84)], 8, 4, BL, band=.24, gap=6); fork(cx+56, 72, .42, True); [body(s, lambda m: m.ell(x, y, 5, 5, K), TE, band=0) for x, y in ((cx+52, 62), (cx+36, 84))] if False else [s.ell(x, y, 4, 4, INK) or s.ell(x, y, 3, 3, TE[4]) for x, y in ((cx+56, 64), (cx+44, 88))]
    else: limb(s, [(cx+19, 62), (cx+34, 78), (cx+38, 92)], 8, 4, BL, band=.24, gap=6); s.ell(cx+40, 94, 4, 4, INK); s.ell(cx+40, 94, 3, 3, TE[4]); limb(s, [(cx-20, 62), (cx-32, 84), (cx-27, 106)], 8, 4, BL, band=.24, gap=6); s.ell(cx-26, 108, 4, 4, INK); s.ell(cx-26, 108, 3, 3, TE[4])
    return s
# ------------------------------------------------ TASTE: the diver. it went down into the black street for something shiny, and is still going
def diver(t):
    s = L(214, 164); cx = 92; g = 156; s.ell(cx, g, 58, 6, '#0a0616'); s.ring(cx, g, 58, 6, VR[4]); s.ring(cx, g, 44, 4, VR[2], 0, 360, 1, 5)
    hose = [(cx-20, 40), (cx-46, 22), (cx-66, 44), (cx-60, 90), (cx-76, 122), (cx-72, 156)]; limb(s, hose, 3.4, 3.4, VR, band=.1, dim=.1); H = curve(hose, 10); [s.line([(x-3, y), (x+3, y+1)], VR[1]) for x, y in H[::3]]
    for d in (-1, 1): limb(s, [(cx+d*17, 108), (cx+d*21, 128), (cx+d*22, 146)], 14, 12, VR, band=.24, gap=8, dim=.06, stars=.01); shape(s, [(cx+d*8, 142), (cx+d*36, 142), (cx+d*42, 155), (cx+d*6, 155)], EM, 4, band=.1, dim=.05)
    shape(s, [(cx-26, 60), (cx-39, 82), (cx-36, 112), (cx-18, 124), (cx+18, 124), (cx+36, 112), (cx+39, 82), (cx+26, 60)], VR, band=.24, gap=11, dim=.05, stars=.012); shape(s, [(cx-34, 106), (cx, 114), (cx+34, 106), (cx+35, 114), (cx, 123), (cx-35, 114)], EM, 5, band=.1); body(s, lambda m: m.rect(cx-7, 108, 14, 13, K), EM, band=0); s.rect(cx-3, 112, 6, 5, INK)
    limb(s, [(cx-34, 74), (cx-50, 96), (cx-46, 118)], 12, 9, VR, band=.24, gap=7, dim=.05); body(s, lambda m: m.ell(cx-45, 124, 9, 8, K), EM, band=.1)
    def lamp(x, y, r, on):                                   # what it is holding
        glow(s, x, y, r+16, EM[2], .8); s.ell(x, y, r+2, r+2, INK); s.ell(x, y, r+1, r+1, EM[3]); s.ell(x, y, r-1, r-1, EM[4]); s.ell(x-1, y-1, r-5, r-5, CR); [s.ell(x+a, y+b, 1.6, 1.4, EM[3]) for a, b in ((5, 3), (-3, 6), (3, -5))]
    if not t: limb(s, [(cx+34, 74), (cx+54, 90), (cx+62, 74)], 12, 9, VR, band=.24, gap=7, dim=.05); lamp(cx+66, 52, 10, True); body(s, lambda m: m.ell(cx+64, 68, 9, 8, K), EM, band=.1)
    else: limb(s, [(cx+34, 74), (cx+62, 78), (cx+86, 90)], 12, 10, VR, band=.24, gap=7, dim=.05); [limb(s, [(cx+88, 90), (cx+100, 90+q), (cx+112, 92+q*1.7)], 5, 3, EM, band=.05) for q in (-9, 0, 9)]; body(s, lambda m: m.ell(cx+88, 91, 11, 10, K), EM, band=.1)
    shape(s, [(cx-30, 62), (cx-20, 54), (cx+20, 54), (cx+30, 62), (cx+24, 72), (cx, 76), (cx-24, 72)], EM, band=.16, gap=6); [s.ell(cx+q, 66 + (3 if abs(q) < 12 else 0), 2, 2, EM[1]) or s.px(cx+q, 65 + (3 if abs(q) < 12 else 0), EM[5]) for q in (-20, -8, 8, 20)]
    y = 34; body(s, lambda m: (m.ell(cx, y, 28, 27, K), m.rect(cx-6, y-32, 12, 8, K)), EM, band=.12, gap=9); [body(s, lambda m: m.ell(cx+d*26, y+1, 5, 8, K), EM, band=0) for d in (-1, 1)]
    s.ell(cx, y+1, 20, 19, EM[1]); s.ell(cx, y+1, 18, 17, INK); s.ring(cx, y+1, 20, 19, EM[5], 190, 290)
    for i in range(26): a = i * 2.4; r = (i * 7 % 16); s.px(cx + r*math.cos(a), y+1 + r*.92*math.sin(a), (VR[3], VR[4], PKL, CR)[i % 4])
    if not t: eclipse(s, cx, y+2, 6, .5, GO, GOD); s.line([(cx-11, y-7), (cx-6, y-11)], '#dfe6ff', 2)
    else:                                                    # the glass is open, and the street it fell into comes out
        for q, a, b in (([(cx-4, y+8), (cx-18, y+34), (cx-6, y+54), (cx-24, y+74), (cx-14, y+92)], 6, 1), ([(cx+6, y+8), (cx+22, y+30), (cx+14, y+52), (cx+32, y+72), (cx+24, y+96)], 6, 1), ([(cx+10, y+2), (cx+36, y+12), (cx+48, y-6), (cx+72, y+2), (cx+84, y-14)], 6, 1), ([(cx-10, y), (cx-34, y+10), (cx-44, y-8), (cx-64, y-2)], 5, 1)): limb(s, q, a, b, ('#07050f', '#0e0a1c', '#1b1332', '#4a1478', '#6a35cc', VR[4]), band=.3, gap=5, stars=.03)
        eclipse(s, cx, y+2, 10, 1, GO, GOD); shape(s, [(cx-22, y-14), (cx-46, y-26), (cx-54, y-6), (cx-34, y+4)], EM, 6, band=.1); s.poly(P([(cx-26, y-12), (cx-43, y-20), (cx-49, y-7), (cx-34, y-1)], 5), '#3a2a6a'); s.line([(cx-42, y-15), (cx-36, y-10)], '#dfe6ff', 2)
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
    fire(s, [(120, 3+u), (124, -4+u), (118, -12+u+4)], 3, PU) if False else None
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
    s.poly(P([(hx-9, hy+15), (hx-10, hy-4), (hx-2, hy-13), (hx+7, hy-4), (hx+7, hy+15)], 5), OR[3]); q = P([(hx-7, hy+14), (hx-7, hy-3), (hx-2, hy-10), (hx+4, hy-3), (hx+4, hy+14)], 5); s.poly(q, INK if t else OR[1])
    if t: eclipse(s, hx-2, hy+2, 4, 1, OR[5], OR[2]); [s.poly([(hx-7, hy+13), (hx+4, hy+13), (hx-6, 168), (hx-46, 168)], OR[4])] and [s.line([(hx-7+11*k/4, hy+13), (hx-46+40*k/4, 168)], OR[2]) for k in range(5)]; m = None
    else: s.line([(hx-2, hy-9), (hx-2, hy+13)], INK); s.px(hx+1, hy+4, OR[5]); s.px(hx-4, hy+4, OR[5])
    return s
ALL = dict(doctor=doctor, tuner=tuner, diver=diver, carrier=carrier)
if __name__ == '__main__':
    for n in sys.argv[1:] or ALL: ALL[n](False).im.save(f'{OUT}{n}-rest.png'); ALL[n](True).im.save(f'{OUT}{n}-rise.png')
