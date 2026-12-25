"""MEMORY, five more (26 Dec). Two of Ashah's reference pictures crossed for each, in this dungeon's own poster colours: sunset, teal, checkerboard floors, sleepy eyes. Things from a house you used to live in, remembered slightly wrong.
Rest, then attack. Never demonic. python3 mix_memory.py [name]"""
import os, sys, math
from folk import P, shape, limb, lines, TL, PU
from odd import OR
from spirits import body, floor, rag, L, curve, lit, eclipse, glow, INK, K, CR, BAYER
import memory as M
OUT = os.path.dirname(os.path.abspath(__file__)) + '/mix/'; os.makedirs(OUT, exist_ok=True)
PK = ('#2a0c2a', '#5e1a4a', '#a82c6a', '#e0488c', '#ff9ab4', '#ffe0e0'); CM = ('#4a2430', '#8a5a4c', '#c89c78', '#f0d8a4', '#f8edc4', '#fffdf0'); FL_ = '#1c0a1a'
def palm(s, x, y, a, sz=1., ramp=PU, spread=.42, bend=.2):
    for i in range(5): b = a+(i-2)*spread; ln = (6, 8.6, 9.4, 8.2, 5.6)[i]*sz; limb(s, [(x, y), (x+math.cos(b)*ln*.6, y+math.sin(b)*ln*.6), (x+math.cos(b+bend)*ln*1.2, y+math.sin(b+bend)*ln*1.2)], 1.7*sz, 1., ramp, band=0)
    body(s, lambda m: m.ell(x, y, 4*sz, 4*sz, K), ramp, band=0)
def shut(s, x, y, w=5, c=INK): s.line(curve([(x-w, y), (x, y+w*.5), (x+w, y)], 6), c, 2)
def opened(s, x, y, r): s.ell(x, y, r+1.6, r+1.6, INK); s.ell(x, y, r, r, OR[4]); s.ell(x, y, r*.8, r*.8, CR); s.ell(x, y, r*.52, r*.52, OR[2]); s.ell(x, y, r*.3, r*.3, INK); s.ell(x-r*.4, y-r*.4, max(1, r*.14), max(1, r*.14), '#ffffff')
def check(s, pts, n=6, vx=None, y0=0, y1=1, a='#f8edc4', b='#2a1450'):   # a chequered floor running away to one point
    m = L(s.w, s.h); m.poly(pts, K)
    for y in range(s.h):
        for x in range(s.w):
            if m.on(x, y): d = max(.02, (y-y0)/(y1-y0)); m.px(x, y, a if (math.floor((x-vx)/(d*n*2))+math.floor(3.2/d**.6)) % 2 else b)
    s.add(m)
def moon(s, x, y, r, ph): M.moon(s, x, y, r, ph)
def musicbox(t):                                          # it still knows the tune. it only plays it when you've nearly forgotten
    s = L(200, 208); cx = 100; g = 200; s.ell(cx, g, 62, 5, FL_)
    if t:
        for i in range(8): a = math.radians(-168+i*22.3); moon(s, cx+math.cos(a)*86, 96+math.sin(a)*78, 6, (0, 1, 2, 3, 3, 2, 1, 0)[i])
        body(s, lambda m: m.poly([(cx-50, 144), (cx-44, 74), (cx+44, 74), (cx+50, 144)], K), OR, band=.05, wide=14); s.poly([(cx-43, 140), (cx-38, 80), (cx+38, 80), (cx+43, 140)], INK)      # the lid is a mirror, and the mirror's awake
        for i, c in enumerate((PU[2], PK[2], PK[3], OR[3], OR[4])): s.ell(cx, 116, 35-i*3.5, 33-i*3.5, c)
        s.ell(cx, 116, 18, 16, PU[0]); [s.px(cx+x, 116+y, CR) for x, y in ((-12, -4), (11, -8), (-7, 9), (13, 5), (2, -13))]
        # the dancer: one leg, four arms, no hurry
        for d in (-1, 1): limb(s, [(cx+d*5, 88), (cx+d*22, 78), (cx+d*34, 56), (cx+d*22, 36)], 4.4, 2.6, PU, band=.1, gap=6); palm(s, cx+d*21, 33, -1.57-d*.6, .7); limb(s, [(cx+d*5, 92), (cx+d*30, 98), (cx+d*52, 84)], 4, 2.4, TL, band=.1, gap=6); palm(s, cx+d*55, 83, -.5 if d > 0 else math.pi+.5, .7, TL)
        limb(s, [(cx, 116), (cx+1, 134), (cx, 150)], 4, 2, CM, band=0); shape(s, [(cx-6, 84), (cx-9, 98), (cx-34, 116), (cx-24, 120), (cx-12, 118), (cx, 123), (cx+12, 118), (cx+24, 120), (cx+34, 116), (cx+9, 98), (cx+6, 84)], PK, 7, band=.16, gap=6, wide=10); limb(s, [(cx, 86), (cx, 76)], 3, 3, CM, band=0)
        body(s, lambda m: m.ell(cx, 64, 14, 13, K), CM, band=0, wide=12); body(s, lambda m: (m.ell(cx, 55, 15, 7, K), m.ell(cx, 44, 7, 6, K)), PU, band=.1); opened(s, cx, 66, 6); s.line([(cx-3, 75), (cx+3, 75)], CM[1])
    else:
        body(s, lambda m: (m.rect(cx-52, 126, 104, 16, K), m.ell(cx, 127, 52, 9, K)), OR, band=.07, gap=9, wide=14); s.line([(cx-50, 138), (cx+49, 138)], OR[4]); body(s, lambda m: m.ell(cx, 114, 7, 5, K), CM, band=0)
    body(s, lambda m: m.rect(cx-54, 142, 108, 48, K), TL, band=.05, gap=12, wide=18); body(s, lambda m: (m.rect(cx-58, 186, 116, 9, K), m.rect(cx-57, 139, 114, 6, K)), OR, band=0, wide=5); [body(s, lambda m: m.ell(cx+d*50, 197, 6, 4, K), OR, band=0) for d in (-1, 1)]
    for q in range(12): [s.rect(cx-48+q*8, 178+k*4, 8, 4, (CM[4], PU[1])[(q+k) % 2]) for k in (0, 1)]
    if t: [s.line([(cx-46+q*7, 148), (cx-46+q*7, 153)], OR[4]) for q in range(14)]; s.rect(cx-30, 157, 60, 14, INK); [s.rect(cx-28+q*6, 159, 5, 10, CM[4]) for q in range(10)]; [s.rect(cx-24+q*6+(0), 159, 3, 6, INK) for q in (0, 1, 3, 4, 5, 7, 8)]
    else: [shut(s, cx+d*18, 156, 7) for d in (-1, 1)]; s.line(curve([(cx-5, 168), (cx, 170), (cx+5, 168)], 5), INK, 2); [s.ell(cx+d*30, 166, 4, 2, PK[3]) for d in (-1, 1)]
    a = -.9 if t else .5; x, y = cx+62, 162; body(s, lambda m: m.rect(cx+54, 159, 9, 6, K), CM, band=0); limb(s, [(x, y), (x+math.cos(a)*17, y+math.sin(a)*17)], 2.4, 2.4, CM, band=0); body(s, lambda m: m.ell(x+math.cos(a)*20, y+math.sin(a)*20, 4.6, 4.6, K), OR, band=0); return s
def clock(t):                                             # it stopped at ten past four, one afternoon. it would like you to come back to it
    s = L(206, 226); cx = 103; g = 218; s.ell(cx, g, 44, 5, FL_)
    if t:                                                    # hands. of course it has hands
        for d in (-1, 1):
            for i, (y0, e, h, a) in enumerate(((104, (56, 88), (64, 46), -1.5), (124, (62, 124), (88, 98), -.8), (146, (62, 164), (86, 176), .5))): limb(s, [(cx+d*20, y0), (cx+d*e[0], e[1]), (cx+d*h[0], h[1])], 7, 4, (PU, PK, PU)[i], band=.16, gap=7); palm(s, cx+d*(h[0]+1), h[1]-2, a if d > 0 else math.pi-a, 1, (PU, PK, PU)[i])
    shape(s, [(cx-34, 34), (cx-30, 18), (cx-16, 14), (cx, 4), (cx+16, 14), (cx+30, 18), (cx+34, 34)], OR, 8, band=.1, gap=8, wide=14); body(s, lambda m: m.ell(cx, 6, 4, 4, K), CM, band=0)
    body(s, lambda m: m.rect(cx-32, 32, 64, 58, K), TL, band=.04, gap=12, wide=12); body(s, lambda m: (m.rect(cx-36, 30, 72, 6, K), m.rect(cx-36, 87, 72, 6, K)), OR, band=0, wide=5)
    body(s, lambda m: m.rect(cx-25, 92, 50, 98, K), TL, band=.04, gap=14, wide=12); body(s, lambda m: (m.rect(cx-34, 188, 68, 24, K), m.rect(cx-38, 209, 76, 8, K), m.rect(cx-36, 186, 72, 5, K)), OR, band=.05, wide=9); [s.rect(cx-28+q*8, 196+k*5, 8, 5, (CM[4], PU[1])[(q+k) % 2]) for q in range(7) for k in (0, 1)]
    # the face
    fy = 61; s.ell(cx, fy, 25, 25, INK); s.ell(cx, fy, 24, 24, OR[4]); s.ell(cx, fy, 21, 21, CM[4])
    for i in range(12): a = i/12*6.283; s.rect(int(cx+math.cos(a)*18)-(i % 3 == 0), int(fy+math.sin(a)*18)-(i % 3 == 0), 2+(i % 3 == 0), 2+(i % 3 == 0), PU[1])
    if t: opened(s, cx, fy, 14); [s.line([(cx+math.cos(a)*15, fy+math.sin(a)*15), (cx+math.cos(a)*20, fy+math.sin(a)*20)], PU[1], 2) for a in (.52, 2.6)]
    else: [shut(s, cx+d*8, fy-2, 5) for d in (-1, 1)]; s.line([(cx, fy+3), (cx+10, fy+8)], PU[1], 2); s.line([(cx, fy+3), (cx-9, fy+11)], PU[1], 2); s.ell(cx, fy+3, 2, 2, OR[2])
    # the door
    D = P([(cx-16, 184), (cx-16, 110), (cx, 99), (cx+16, 110), (cx+16, 184)], 1) if 0 else [(cx-16, 184), (cx-16, 110), (cx-10, 102), (cx, 99), (cx+10, 102), (cx+16, 110), (cx+16, 184)]
    s.poly([(x+(1 if x > cx else -1 if x < cx else 0)*2, y-(2 if y < 184 else -1)) for x, y in D], OR[3]); s.poly(D, PU[0]); [s.px(cx+x, y, c) for x, y, c in ((-9, 112, CR), (8, 118, PK[4]), (-4, 126, CR), (11, 134, CR), (-11, 141, PK[4]), (4, 108, CR))]
    if t:
        check(s, [(cx-15, 183), (cx-2, 146), (cx+2, 146), (cx+15, 183)], 3, cx, 143, 183); s.rect(cx-4, 134, 8, 13, INK); s.rect(cx-3, 135, 6, 12, OR[4]); s.rect(cx-1, 141, 2, 6, INK); s.ell(cx, 139, 1.3, 1.3, INK)      # somebody's standing at the end of the hall
        shape(s, [(cx+18, 98), (cx+40, 108), (cx+40, 196), (cx+18, 185)], TL, 0, band=.05, wide=7); s.line([(cx+23, 108), (cx+35, 114), (cx+35, 184), (cx+23, 178), (cx+23, 108)], TL[1]); s.ell(cx+36, 150, 2, 2, OR[5])
    else: s.line([(cx, 100), (cx-6, 152)], OR[4], 2); moon(s, cx-7, 158, 9, 1); s.line([(cx-7, 120), (cx-12, 142)], '#8a6ab8'); s.line([(cx+9, 112), (cx-12, 176)], '#4a2482') if 0 else None; [(limb(s, [(cx+d*25, 104), (cx+d*38, 128), (cx+d*24, 146)], 6, 4, PU, band=.16, gap=6), palm(s, cx+d*22, 147, math.pi if d > 0 else 0, .8)) for d in (-1, 1)]
    return s
def fort(t):                                              # two chairs and every blanket in the house. it was the safest place in the world, so it's still up
    s = L(224, 200); cx = 112; g = 192; s.ell(cx, g, 60, 5, FL_); SQ = (OR[3], PU[2], TL[3], CM[3], PK[3], OR[4], TL[2], PU[3], PK[2], CM[4])
    if t: q = [(cx, 8), (cx-24, 16), (cx-34, 40), (cx-60, 58), (cx-90, 64), (cx-86, 88), (cx-56, 96), (cx-44, 130), (cx-54, 164), (cx-62, 184), (cx+62, 184), (cx+54, 164), (cx+44, 130), (cx+56, 96), (cx+86, 88), (cx+90, 64), (cx+60, 58), (cx+34, 40), (cx+24, 16)]
    else: q = [(cx-44, 84), (cx-58, 92), (cx-68, 130), (cx-80, 188), (cx+80, 188), (cx+68, 130), (cx+58, 92), (cx+44, 84), (cx+20, 96), (cx-20, 96)]
    if not t: [body(s, lambda m: (m.rect(cx+d*50-3, 70, 7, 60, K), m.ell(cx+d*50, 69, 5, 5, K)), OR, band=0) for d in (-1, 1)]
    if t: [(limb(s, [(cx+d*78, 74), (cx+d*92, 72)], 5, 4, PU, band=0), palm(s, cx+d*94, 71, -.3 if d > 0 else math.pi+.3, .8)) for d in (-1, 1)]; [(limb(s, [(cx+d*20, 160), (cx+d*22, 184)], 6, 5, PU, band=0), body(s, lambda m: m.ell(cx+d*25, 188, 9, 4, K), PU, band=0)) for d in (-1, 1)]
    m = L(s.w, s.h); m.poly(P(q, 8), K); rag(m, 170 if t else 180, 190, 4, 5); sh = lit(m, ('#5a5a5a', '#8a8a8a', '#b8b8b8', '#dcdcdc', '#ffffff', '#ffffff'), band=.2, gap=13, stars=0, wide=26, dim=-.05); a = sh.im.load()
    for y in range(s.h):                                     # every square came from something somebody wore
        for x in range(s.w):
            if a[x, y][3]:
                X = x+3*math.sin(y*.07)+(x-cx)*.0; Yq = y+(abs(x-cx)**1.5*.02 if t else -abs(x-cx)*.1); i, j = int(X//15), int(Yq//15); from kit import C; c = C(SQ[(i*3+j*7+i*j) % 10]); f = a[x, y][0]/255; seam = X % 15 < 1 or Yq % 15 < 1; k = (i*5+j*3) % 4; u, v = X % 15, Yq % 15
                dot = (k == 1 and int(u) % 5 == 2 and int(v) % 5 == 2) or (k == 2 and int(u) % 5 == 2) or (k == 3 and (int(u)+int(v)) % 6 == 0); f *= .62 if seam else .8 if dot else 1; f = round(f*6)/6; a[x, y] = tuple(int(v_*(.34+.66*f)) for v_ in c[:3])+(255,)
    s.add(sh.outline(INK))
    if not t:                                                # torch on, somebody reading under there
        d = [(cx-24, 188), (cx-24, 122), (cx+24, 122), (cx+24, 188)]; s.poly([(cx-26, 188), (cx-26, 120), (cx+26, 120), (cx+26, 188)], INK); s.poly(d, PU[0]); [s.px(cx+x, y, c) for x, y, c in ((-16, 130, CR), (6, 128, PK[4]), (-4, 137, CR), (15, 136, CR), (-19, 146, PK[4]), (12, 148, CR), (-9, 152, CR))]
        s.poly([(cx-22, 188), (cx-14, 172), (cx+6, 166), (cx+14, 188)], OR[1]); s.poly([(cx-18, 188), (cx-11, 176), (cx+2, 172), (cx+8, 188)], OR[3]); s.ell(cx-6, 186, 8, 4, OR[4]); s.rect(cx-10, 184, 9, 4, CM[5]); s.line([(cx-6, 184), (cx-6, 188)], CM[2])
        shape(s, [(cx+4, 120), (cx+28, 118), (cx+30, 152), (cx+22, 146), (cx+14, 134)], CM, 0, band=.12, gap=6, wide=9); [shut(s, cx+k*42, 124, 7) for k in (-1, 1)]
    else:                                                    # it stands up. it's bigger in there than it was
        d = [(cx-24, 172), (cx-24, 112), (cx-17, 98), (cx, 91), (cx+17, 98), (cx+24, 112), (cx+24, 172)]; s.poly([(cx-27, 174), (cx-27, 111), (cx-19, 95), (cx, 88), (cx+19, 95), (cx+27, 111), (cx+27, 174)], INK)
        for i, c in enumerate((PK[3], OR[3], OR[4])): s.poly([(cx+(x-cx)*(1-i*.1), 172-(172-y)*(1-i*.07)) for x, y in d], c)
        e = [(cx+(x-cx)*.72, 172-(172-y)*.8) for x, y in d]; s.poly(e, PU[0])
        for y in range(118, 172):                            # the torch is still on, and there's a whole night in there
            w = 2+(172-y)*.24
            for x in range(int(cx-w), int(cx+w)+1): s.on(x, y) and abs(x-cx) < 16 and ((x+y) % 2 == 0 or abs(x-cx) < w*.5) and s.px(x, y, OR[3] if abs(x-cx) < w*.5 and y > 150 else OR[2] if y > 135 else PK[2])
        moon(s, cx, 118, 7, 3); [s.px(cx+x, y, CR) for x, y in ((-12, 126), (12, 124), (-9, 112), (10, 111), (13, 138), (-14, 144))]; s.rect(cx-3, 165, 7, 7, CM[3]); s.rect(cx-4, 163, 9, 3, CM[5])
        [opened(s, cx+k*14, 46, 7) for k in (-1, 1)]
    return s
def globe(t):                                             # that one winter, kept. you shook it once and it's never quite settled
    s = L(194, 210); cx = 97; g = 202; u = -8 if t else 0; s.ell(cx, g, 44, 5, FL_); cy = 78+u; R = 54
    for d in (-1, 1): limb(s, [(cx+d*24, 164+u), (cx+d*(40 if t else 30), 178+u*.5), (cx+d*(34 if t else 26), 196)], 6, 4, OR, band=.1, gap=6); body(s, lambda m: m.ell(cx+d*(38 if t else 30), 199, 9, 4, K), OR, band=0)
    if t: [(limb(s, [(cx+d*36, 146+u), (cx+d*66, 142+u), (cx+d*78, 108+u)], 6, 4, TL, band=.14, gap=6), palm(s, cx+d*79, 104+u, -1.57+d*.3, 1, TL)) for d in (-1, 1)]
    s.ell(cx, cy, R+2, R+2, INK); s.ell(cx, cy, R, R, IN_ := '#3a2a78'); s.ell(cx, cy+2, R-3, R-4, PU[1])
    if t:                                                    # the glass was always looking out
        for i, c in enumerate((CM[4], CM[4], OR[4], OR[3], PK[3], PU[2])): s.ell(cx, cy, (50, 46, 38, 34, 29, 24)[i], (50, 46, 38, 34, 29, 24)[i], c)
        for q in range(26): a = q/26*6.283; s.line([(cx+math.cos(a)*30, cy+math.sin(a)*30), (cx+math.cos(a)*36, cy+math.sin(a)*36)], OR[5] if q % 2 else OR[2])
        s.ell(cx, cy, 22, 22, INK); hs = .8; hy = cy+10
    else: hs = 1.25; hy = cy+34; [s.ell(cx+x, cy+42, r, 12, c) for x, r, c in ((-22, 28, '#b8a4e8'), (24, 26, '#8a78cc'), (0, 34, CM[5]))]; m = L(s.w, s.h); m.ell(cx, cy, R, R, K); [s.im.putpixel((x, y), (0, 0, 0, 0)) for x in range(s.w) for y in range(int(cy), int(cy+R+3)) if s.on(x, y) and not m.on(x, y) and y < 134 and math.hypot(x-cx, y-cy) > R+2]
    H = lambda x, y: (cx+x*hs, hy+y*hs)                      # home, under snow
    s.poly([H(-12, -12), H(12, -12), H(12, 6), H(-12, 6)], OR[2]); s.poly([H(3, -12), H(12, -12), H(12, 6), H(3, 6)], OR[1]); s.poly([H(-17, -11), H(-1, -25), H(1, -25), H(17, -11)], CM[5]); s.poly([H(1, -25), H(17, -11), H(6, -11)], '#b8a4e8'); s.poly([H(7, -28), H(11, -28), H(11, -18), H(7, -20)], OR[1]); x, y = H(-8, -8); s.rect(int(x), int(y), 5, 5, OR[4]); x, y = H(5, -8); s.rect(int(x), int(y), 4, 5, OR[4]); s.poly([H(-2, 6), H(-2, -4), H(2, -4), H(2, 6)], INK)
    if not t:
        for x, h in ((-32, 20), (30, 24)): [s.poly([(cx+x-9+k*2, cy+34-k*6), (cx+x, cy+34-h+4-k*6), (cx+x+9-k*2, cy+34-k*6)], TL[2+(k > 0)]) for k in range(3)]; s.line([(cx+x-3, cy+13), (cx+x+2, cy+12)], CM[5])
        [s.rect(cx+x, cy+y, 2, 2, CM[5]) for x, y in ((-30, -20), (-14, -34), (6, -26), (24, -30), (34, -10), (-38, 0), (14, -40), (-6, -12), (40, 8), (-20, 4), (22, 0))]
    else: [s.rect(int(cx+math.cos(a*1.1)*(56+a*2.2)), int(cy+math.sin(a*1.1)*(54+a*1.1)), 2+(a % 3 == 0), 2+(a % 3 == 0), CM[5] if a % 4 else PK[4]) for a in range(2, 26)]
    s.ring(cx, cy, R, R, '#ece0ff', 190, 280, 2); s.ring(cx, cy, R-6, R-6, '#ffffff', 205, 240, 2); s.ell(cx+30, cy+32, 3, 2, '#a884ea') if not t else None
    shape(s, [(cx-38, 130+u), (cx+38, 130+u), (cx+48, 164+u), (cx-48, 164+u)], TL, 0, band=.06, gap=12, wide=14); body(s, lambda m: (m.rect(cx-42, 126+u, 84, 7, K), m.rect(cx-52, 162+u, 104, 8, K)), OR, band=0, wide=5)
    if t: s.line(curve([(cx-12, 150+u), (cx, 146+u), (cx+12, 150+u)], 6), INK, 2) if 0 else [s.ell(cx+q, 148+u, 5, 5, INK) or s.ell(cx+q, 148+u, 4, 4, OR[4]) for q in (-24, 0, 24)]
    else: [shut(s, cx+d*15, 146, 6) for d in (-1, 1)]; [s.ell(cx+d*25, 153, 4, 2, PK[3]) for d in (-1, 1)]
    return s
def ferry(t):                                             # it rows out to whatever you've forgotten, and it can take one passenger
    s = L(236, 204); cx = 118; g = 188; u = -14 if t else 0
    for i, (w, y) in enumerate(((104, g), (88, g+6), (62, g+11))): [s.rect(int(cx-w+q*8), y-(1 if (q+i) % 2 else 0), 8, 5, (CM[4], PU[1])[(q+i) % 2]) for q in range(int(w/4))]      # the sea's a kitchen floor
    if t:                                                    # the oars were arms
        for d in (-1, 1):
            for i, (x, e, h) in enumerate(((50, (84, 172), (100, 182)), (34, (58, 178), (68, 190)), (18, (30, 180), (34, 194)))): limb(s, [(cx+d*x, 158), (cx+d*e[0], e[1]-6), (cx+d*h[0], h[1]-2)], 6, 4, (TL, PU, TL)[i], band=.14, gap=6); palm(s, cx+d*h[0], h[1]-1, .5 if d > 0 else math.pi-.5, .85, (TL, PU, TL)[i])
    # boatman
    hx = cx-6; shape(s, [(hx-12, 74+u), (hx-24, 92+u), (hx-30, 150+u), (hx+30, 150+u), (hx+24, 92+u), (hx+12, 74+u)], PU, band=.22, gap=9, wide=20, dim=.02, stars=.01); lines(s, [[(hx-6, 96+u), (hx-10, 146+u)], [(hx+8, 98+u), (hx+12, 146+u)]], INK, 2)
    shape(s, [(hx-18, 82+u), (hx-21, 58+u), (hx-10, 40+u), (hx+4, 30+u), (hx+13, 42+u), (hx+20, 60+u), (hx+17, 82+u), (hx, 90+u)], PU, 8, band=.16, gap=8, wide=14); f = P([(hx, 50+u), (hx-12, 62+u), (hx-9, 78+u), (hx, 82+u), (hx+9, 78+u), (hx+12, 62+u)], 7); s.poly(f, INK); s.line(f, OR[3])
    if t: s.ell(hx, 66+u, 7, 7, CM[4]); s.ell(hx+3, 65+u, 6, 6, INK); [s.px(hx+x, 66+u+y, CR) for x, y in ((3, -4), (5, 3), (1, 1))]
    else: [s.line([(hx+d*3, 68), (hx+d*7, 68)], OR[4]) for d in (-1, 1)]
    # the boat is the moon, lying down
    C = [(cx-86, 96+u), (cx-78, 124+u), (cx-52, 140+u), (cx, 146+u), (cx+52, 140+u), (cx+78, 124+u), (cx+86, 96+u)]; B = [(cx+84, 132+u), (cx+56, 168+u), (cx, 182+u), (cx-56, 168+u), (cx-84, 132+u)]; m = L(s.w, s.h); m.poly(curve(C, 9)+curve([C[-1]]+B+[C[0]], 9), K); s.add(lit(m, OR[1:]+('#fffdf0',), band=.12, gap=12, stars=0, wide=22, dim=-.05).outline(INK))
    [s.ell(cx+x, y+u, r, r*.8, OR[3]) or s.ring(cx+x, y+u, r, r*.8, OR[2], 150, 300) for x, y, r in ((-58, 140, 5), (56, 146, 6), (-34, 164, 4), (34, 170, 3), (68, 124, 3))]
    if t: opened(s, cx, 162+u, 13); [s.line([(cx+math.cos(a)*17, 162+u+math.sin(a)*15), (cx+math.cos(a)*21, 162+u+math.sin(a)*18)], INK, 2) for a in (-2.2, -1.57, -.94)]
    else: shut(s, cx-14, 160, 8); shut(s, cx+14, 160, 8); s.line(curve([(cx-4, 171), (cx, 173), (cx+4, 171)], 5), INK, 2)
    # lantern on a pole
    px_, py = cx+(50 if t else 42), (36 if t else 62); limb(s, [(hx+18, 100+u), (hx+30, 112+u), (cx+36, 104+u)], 7, 5, PU, band=.16, gap=6); s.line([(cx+34, 134+u), (px_-8, py-10), (px_+4, py-14), (px_+10, py-6)], INK, 5); s.line([(cx+34, 134+u), (px_-8, py-10), (px_+4, py-14), (px_+10, py-6)], CM[2], 2); body(s, lambda m: m.ell(cx+36, 104+u, 5, 5, K), CM, band=0)
    x = px_+10; glow(s, x, py+10, 34 if t else 20, OR[3], .7); body(s, lambda m: (m.rect(x-9, py, 18, 20, K), m.poly([(x-11, py), (x, py-8), (x+11, py)], K), m.rect(x-11, py+19, 22, 4, K)), TL, band=0); s.rect(x-6, py+2, 12, 16, OR[5] if t else OR[4]); s.rect(x-6, py+2, 12, 16, OR[4]) if not t else (s.rect(x-3, py+7, 6, 11, INK), s.rect(x-2, py+8, 4, 10, PU[2])); s.line([(x, py+2), (x, py+6)], OR[2])
    limb(s, [(hx-20, 98+u), (hx-34, 118+u), (hx-28, 138+u)], 7, 5, PU, band=.16, gap=6) if not t else (limb(s, [(hx-20, 98+u), (hx-44, 92+u), (hx-56, 66+u)], 7, 4.4, PU, band=.16, gap=6), palm(s, hx-58, 62+u, -1.9, 1))
    if t: moon(s, 46, 30, 7, 3)
    return s
ALL = dict(musicbox=musicbox, clock=clock, fort=fort, globe=globe, ferry=ferry)
if __name__ == '__main__':
    for n in sys.argv[1:] or ALL: ALL[n](False).im.save(f'{OUT}{n}-rest.png'); ALL[n](True).im.save(f'{OUT}{n}-rise.png')
