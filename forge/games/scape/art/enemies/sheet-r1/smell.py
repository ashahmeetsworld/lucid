"""SMELL (dungeon 3), all redone. Dangerous, not disgusting: the spirits are dark and hollow, and the poison is a light burning inside them. Stench is only ever glowing haze. Clean = the same spirit, pale, with a pure blue flame."""
import os, sys, math
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE + '/../deities-r1')
from kit import *
OUT = HERE + '/smell/'; os.makedirs(OUT, exist_ok=True); FR = ('idle0', 'idle1', 'tell', 'clean')
K, D0, D1, D2, D3, D4 = '#04090b', '#0b1718', '#142827', '#1f3f3a', '#33605a', '#5f988a'
G0, G1, G2, G3, W = '#0d4a34', '#17a052', '#43ee74', '#b4ff94', '#f8ffe0'
BD, B1, B2, B3 = '#22423a', '#6d9c86', '#c6e6bc', '#f2ffdc'
PURE = {K: '#12244a', D0: '#33507c', D1: '#5a84b4', D2: '#84b2da', D3: '#b6dcf2', D4: '#eefaff', G0: '#1c4a92', G1: '#2f86dc', G2: '#5cc8ff', G3: '#bff0ff', W: '#ffffff', BD: '#3a6296', B1: '#88b4d8', B2: '#d8eefa', B3: '#ffffff'}
def pure(s):
    m = {C(a): C(b) for a, b in PURE.items()}
    for y in range(s.h):
        for x in range(s.w): q = s.im.getpixel((x, y)); q in m and s.im.putpixel((x, y), m[q])
    return s
def burn(s, m, hot=0, ramp=(G1, G2, G3, W, W)):                                     # fill a mask with fire: white in the middle, deep green at the edge
    a = {(x, y) for y in range(m.h) for x in range(m.w) if m.on(x, y)}; d = 0; cur = set(a)
    while cur:
        nx = {(x, y) for x, y in cur if all(q in cur for q in ((x-1, y), (x+1, y), (x, y-1), (x, y+1)))}
        for x, y in cur - nx: s.px(x, y, ramp[min(len(ramp) - 1, d + hot)])
        cur = nx; d += 1
    return s
THROAT = (G2, G1, G0, '#082c22')                        # a mouth: the light is on the rim, the inside goes down
DEEP = (G1, G1, G2, G2, G2, G3, G3, G3, W)
def haze(s, cx, cy, rx, ry, ph=0, k=.8, cs=(G0, G1)):       # stench: dithered light lying on the floor or hanging in the air
    for y in range(int(cy-ry), int(cy+ry)+1):
        for x in range(int(cx-rx), int(cx+rx)+1):
            r = math.hypot((x-cx)/rx, (y-cy)/ry) + .13 * math.sin(x * .31 + ph * 1.8 + y * .5)
            if r < 1 and BAYER[y % 4][(x + ph) % 4] < (1 - r) * 16 * k: s.px(x, y, cs[1] if r < .35 and BAYER[y % 4][x % 4] < 5 else cs[0])
def tongues(s, x0, x1, y, h, ph, n=5, bend=0):              # flames standing on a line
    m = L(s.w, s.h); w = (x1 - x0) / n
    for i in range(n):
        c = x0 + w * (i + .5); H = h * (.55 + .45 * abs(math.sin(i * 2.1 + ph * 1.3 + .6))); 
        for q in range(int(H) + 1): r = (w * .75) * (1 - q / H) ** .8; o = math.sin(q * .5 + i + ph * 2) * 1.1 + bend * q; m.rect(round(c - r + o), round(y - q), max(1, round(2 * r)), 1, W)
    return burn(s, m)
def sparks(s, pts, b):
    for i, (x, y) in enumerate(pts): (i + b) % 3 and s.px(x, y - (b if i % 2 else 0), G2 if i % 2 else G3)
# -------------------------------------------------------------------------------------------- small: the grin
def grin(f):                                               # a hollow little ghost. its head is a lantern somebody broke open
    s = L(44, 50); b = int(f == 'idle1'); t = f == 'tell'; y = 13 + b; cx = 22; n = L(44, 50); haze(s, 20, 45, 17, 4, b, .9)
    tongues(s, cx-7, cx+7, y+1, 11 if t else 7 if f != 'clean' else 4, b + 2 * t, 5, .12)
    n.poly([(cx-10, y+3), (cx-7, y), (cx-4, y+2), (cx-1, y-1), (cx+3, y+2), (cx+6, y), (cx+10, y+4), (cx+11, y+13), (cx+9, y+21), (cx+4, y+27), (cx-3, y+31-b), (cx-12, y+31), (cx-9, y+26), (cx-10, y+18)], D1)
    n.poly([(cx-10, y+3), (cx-7, y), (cx-5, y+2), (cx-6, y+14), (cx-6, y+26), (cx-12, y+31), (cx-9, y+26), (cx-10, y+18)], D2); n.poly([(cx+6, y), (cx+10, y+4), (cx+11, y+13), (cx+9, y+21), (cx+4, y+27), (cx+7, y+16), (cx+7, y+6)], D0)
    n.rim(D3, -1, 0); n.outline(K); n.fade(y+20, y+35, b); s.add(n)
    if f == 'clean': [s.rect(x, y+7, 4, 3, K) or s.rect(x+1, y+8, 2, 1, G2) for x in (cx-6, cx+3)]
    for q, (x, w) in enumerate(((cx-7, 5), (cx+2, 5)) if f != 'clean' else ()):     # square eyes, slanted: it means it
        s.rect(x, y+6, w, 4, K); s.rect(x+1, y+7, 3, 2, G2); s.px(x + (3 if q == 0 else 1), y+8, W); s.px(x + (0 if q == 0 else 4), y+6, D1 if q else D2)
    m = L(44, 50); h = 10 if t else 6; my = y+12; m.poly([(cx-9, my-1), (cx-4, my+1), (cx+4, my+1), (cx+9, my-2), (cx+8, my+h-3), (cx+3, my+h), (cx-4, my+h), (cx-8, my+h-3)], W); k = L(44, 50); k.add(m); k.outline(K); [k.im.putpixel((x, q), C(K)) for q in range(50) for x in range(44) if k.on(x, q)]; s.add(k); burn(s, m, 0, THROAT)
    for i in range(5): X = cx-7+i*3+(i > 2); s.poly([(X, my+(i in (0, 4) and -1 or 1)), (X+2, my+(i in (0, 4) and -1 or 1)), (X+1, my+3)], B3); i < 4 and s.poly([(X+1, my+h-1), (X+3, my+h-1), (X+2, my+h-3)], B2)
    s.line([(cx+3, y+3), (cx+5, y+5)], G1); s.line([(cx-3, y+24), (cx-1, y+26), (cx-3, y+28)], G1); s.px(cx-1, y+26, G3); s.line([(cx+6, y+18), (cx+4, y+21)], G1)
    s.fade(44 + 0 * b, 54, b); sparks(s, [(cx-14, y+6), (cx+13, y-3), (cx+15, y+15), (cx-13, y-5), (cx+3, y-11)], b); return s
# -------------------------------------------------------------------------------------------- regular: the mourner
def mourner(f):                                            # an empty robe standing guard over the fire it carries. open = run
    s = L(70, 72); b = int(f == 'idle1'); t = f == 'tell'; y = 8 + b; cx = 35; n = L(70, 72); haze(s, cx, 66, 27 if t else 21, 5, b, 1)
    sp = 15 if t else 2                                     # how far the robe is open
    if t: haze(s, cx, 38, 27, 26, b, .5)
    n.poly([(cx-6, y+3), (cx, y-3), (cx+6, y+3), (cx+9, y+13), (cx+12, y+34), (cx+15, 70), (cx-15, 70), (cx-12, y+34), (cx-9, y+13)], D1)
    n.poly([(cx-6, y+3), (cx, y-3), (cx-2, y+3), (cx-6, y+14), (cx-6, y+34), (cx-8, 70), (cx-15, 70), (cx-12, y+34), (cx-9, y+13)], D2); n.poly([(cx+6, y+3), (cx+9, y+13), (cx+12, y+34), (cx+15, 70), (cx+9, 70), (cx+7, y+32), (cx+6, y+14)], D0)
    if t:                                                   # it throws its robe open like wings
        for d, c, c2 in ((-1, D2, D3), (1, D1, D0)):
            n.poly([(cx+d*6, y+13), (cx+d*20, y+7), (cx+d*30, y+1), (cx+d*31, y+14), (cx+d*26, y+28), (cx+d*27, y+40), (cx+d*20, y+46), (cx+d*17, 70), (cx+d*8, 70)], c); [n.line([(cx+d*9, y+15), (cx+d*q, y+r)], c2) for q, r in ((29, 13), (25, 28), (20, 44))]
    else: n.line([(cx-9, y+22), (cx-11, 66)], D3); n.line([(cx+5, y+22), (cx+8, 66)], K); n.line([(cx-5, y+24), (cx-7, 66)], D1)
    n.rim(D4, -1, 0, lambda x, q: x < cx-3); n.fade(58, 73, b); n.outline(K)
    if t:                                                   # the edges of it are smoke
        for q in range(72):
            for x in range(70):
                e = (abs(x-cx) - 15 - 4 * math.sin(q * .55 + (x > cx) * 2)) * 1.05 + max(0, q - 34) * .35
                if abs(x-cx) > 13 and BAYER[q % 4][x % 4] < e: n.im.putpixel((x, q), (0, 0, 0, 0))
        n.halo(G0, 2, .6)
    s.add(n)
    m = L(70, 72)                                           # the fire in the gap
    if t: m.poly([(cx, y+14), (cx+7, y+20), (cx+10, y+36), (cx+12, 63), (cx+5, 60), (cx, 64), (cx-5, 60), (cx-12, 63), (cx-10, y+36), (cx-7, y+20)], W)
    else: m.poly([(cx, y+19), (cx+2, y+28), (cx+2+b, y+40), (cx+4, 62), (cx, 65), (cx-4, 62), (cx-2-b, y+40), (cx-2, y+28)], W)
    kk = L(70, 72); kk.add(m); kk.outline(K); s.add(kk); burn(s, m, 0, DEEP) if t else burn(s, m)
    if t: [s.line([(cx+d*2, y+21+i*5), (cx+d*q*.7, y+19+i*5), (cx+d*q, y+22+i*5)], K, 2) for i, q in enumerate((6, 8, 8, 7)) for d in (-1, 1)]; s.rect(cx-1, y+16, 2, 25, K)      # and there are ribs in there
    s.poly([(cx-5, y+6), (cx, y+1), (cx+5, y+6), (cx+4, y+13), (cx, y+16), (cx-4, y+13)], K); s.line([(cx-6, y+6), (cx, y), (cx+6, y+6)], D4)
    for d in (-1, 1): s.rect(cx+d*2-(d < 0), y+8, 2, 2 if not t else 3, G2); s.px(cx+d*2, y+9, W)
    t and (s.rect(cx-1, y+13, 3, 2, G3))
    sparks(s, [(cx-3, y+20), (cx+17, y+40), (cx-18, y+36), (cx+13, y+20), (cx-14, y+52), (cx+20, y+54), (cx+4, y-5)], b); return s
# -------------------------------------------------------------------------------------------- regular: the reek
def reek(f):                                               # a bank of fog you walk into. the fog has a mouth
    s = L(84, 56); b = int(f == 'idle1'); t = f == 'tell'; cx = 42; n = L(84, 56); haze(s, cx, 47, 40, 8, b, 1); up = 13 if t else b
    lob = [(cx-29, 45, 8, 4), (cx+30, 45, 8, 4), (cx-20, 42, 10, 6), (cx+21, 42, 10, 6), (cx-11, 38-up*.7, 9, 8+up*.4), (cx+12, 38-up*.6, 10, 7+up*.4), (cx-3, 34-up, 9, 8+up*.4), (cx+5, 36-up, 9, 9+up*.6), (cx, 41-up*.4, 15, 8+up*.5)]
    for i, (x, y, rx, ry) in enumerate(lob): n.ell(x, y, rx, ry, D1)
    for i, (x, y, rx, ry) in enumerate(lob[:-1]):            # soft tops only: it is a fog, not a stack of balls
        for q in range(int(-rx), int(rx)+1):
            top = y - math.sqrt(max(0, 1-(q/rx)**2)) * ry
            for j in range(int(ry)+2):
                v = (1 - j / (ry+2)) * 15 - (q / rx) * 4
                if n.on(int(x+q), int(top+j)): n.px(x+q, top+j, D3 if BAYER[int(top+j) % 4][int(x+q) % 4] < v - 9 else D2 if BAYER[int(top+j) % 4][int(x+q) % 4] < v else D1)
    n.rect(cx-34, 46, 69, 6, D0); n.fade(40, 53, b)
    a = n.im.getchannel('A').copy().load()                  # its top comes off as vapour: no edge anywhere
    for x in range(84):
        top = next((q for q in range(56) if a[x, q]), None)
        if top is not None:
            for j in range(5): BAYER[(top+j) % 4][x % 4] > 3 + j * 3 and n.im.putpixel((x, min(55, top+j)), (0, 0, 0, 0))
    n.halo(D3, 4, .75); n.halo(G0, 3, .6); s.add(n)
    for x0, y0 in ((cx-28, 40), (cx-20, 33-up*.5), (cx+17, 33-up*.4), (cx+27, 41)): s.line([(x0, y0), (x0+3, y0+3), (x0+2, y0+6)], G1); s.px(x0+3, y0+3, G3)   # light in the folds
    ey = 31 - up
    if f == 'clean':                                         # healed: nothing left but soft fog, asleep
        for d in (-1, 1): s.line([(cx+d*4, ey+2), (cx+d*6, ey+3), (cx+d*9, ey+2)], K)
        s.line([(cx-2, ey+7), (cx, ey+8), (cx+2, ey+7)], K); return s
    for d in (-1, 1):
        s.poly([(cx+d*3, ey+2), (cx+d*10, ey-2), (cx+d*10, ey+3), (cx+d*4, ey+4)], K); s.poly([(cx+d*4, ey+2), (cx+d*9, ey), (cx+d*9, ey+2), (cx+d*5, ey+3)], G2); s.px(cx+d*6, ey+2, W)
    m = L(84, 56)
    if t: m.poly([(cx-22, 33), (cx-15, 35), (cx-11, 30), (cx-6, 33), (cx-1, 28), (cx+4, 33), (cx+10, 29), (cx+15, 35), (cx+23, 32), (cx+18, 41), (cx+12, 44), (cx+8, 49), (cx+3, 45), (cx-2, 50), (cx-7, 45), (cx-12, 48), (cx-17, 41)], W)
    else: m.poly([(cx-9, 39), (cx-3, 40), (cx+3, 40), (cx+9, 39), (cx+6, 43), (cx-6, 43)], W)
    k = L(84, 56); k.add(m); k.outline(K, True); s.add(k); burn(s, m, 0, (G2, G3, G2, G1, G1, G0) if t else (G1, G2, G3))
    if t:
        for X, Y, h in ((cx-11, 31, 9), (cx-1, 29, 11), (cx+10, 30, 9)): s.poly([(X-2, Y), (X+2, Y), (X, Y+h)], B3)
        for X, Y, h in ((cx-7, 46, 7), (cx+4, 46, 7)): s.poly([(X-2, Y), (X+2, Y), (X, Y-h)], B2)
    else: [s.rect(cx-6+i*3, 40, 1, 2, K) for i in range(5)]
    for i in range(4): x = cx-32+i*21; q = 8 - (i % 2) * 2; [s.px(x+math.sin(j*.8+b+i)*2, 38-(up*.6 if i in (1, 2) else 0)-j*2-(5 if i in (1, 2) else 0), (G2, G1, G1, G0)[j//2]) for j in range(q)]      # wisps
    return s
# -------------------------------------------------------------------------------------------- mini boss: the acid rain
def rain(f):                                               # a storm that never left. what falls out of it eats the floor
    s = L(150, 134); b = int(f == 'idle1'); t = f == 'tell'; cl = f == 'clean'; cx = 75; oy = 6 + b; n = L(150, 134)
    lob = [(19, 50, 12, 8), (131, 51, 12, 7), (32, 40, 15, 12), (119, 41, 15, 11), (47, 28, 14, 13), (104, 27, 15, 13), (60, 18, 13, 11), (90, 15, 15, 12), (75, 22, 15, 14), (30, 53, 15, 9), (121, 54, 15, 8), (48, 46, 18, 14), (102, 45, 19, 14), (62, 36, 16, 13), (88, 35, 17, 13), (56, 57, 17, 9), (96, 57, 17, 9), (76, 50, 21, 15)]
    # rain first, behind
    P = [(20 + (i * 47) % 112, (i * 31 + b * 9) % 50) for i in range(46 if t else 34 if not cl else 20)]
    for i, (x, q) in enumerate(P):
        y = oy + 66 + q; ln = (9 if t else 6) - i % 3
        if y + ln < 122: s.line([(x, y), (x - 2, y + ln)], G1 if i % 3 else G2); s.px(x - 2, y + ln, G3 if i % 3 else W)
    for i, (x, r) in enumerate(((34, 11), (62, 15), (93, 13), (120, 9), (76, 8))):     # pools it has eaten into the floor
        y = 124 + (i % 3) * 2 - (i == 4) * 5; s.ell(x, y, r, 2.4, K); s.ell(x, y, r-2, 1.4, G0); s.ring(x, y, r-2-(i+b) % 3, 1.6, G2, dash=3); s.px(x + (3 if b else -2), y-3, G3); s.px(x + (-3 if b else 2), y-5, G2)
    for i, (x, y, rx, ry) in enumerate(lob):
        y += oy; bk = i < 9
        n.ell(x, y, rx, ry, K if i != 17 else D1); n.ell(x, y, rx-1, ry-1, D0 if bk else D1)
        for q in range(int(-rx)+2, int(rx)-1):                # each billow catches light on its crown and breaks up below
            h = math.sqrt(max(0, 1-(q/rx)**2)) * ry
            for j in range(1, int(h*1.3)):
                v = 15 - j / (h*1.3) * 15 - (q/rx) * 5; B = BAYER[int(y-h+j) % 4][int(x+q) % 4]
                if B < v: n.px(x+q, y-h+j, (D2 if bk else D3) if B < v - 8 else (D1 if bk else D2))
        n.ring(x, y, rx-1, ry-1, D2 if bk else D4, 215, 275)
        for q in range(-int(rx)+3, int(rx)-2):               # lit from beneath by its own rain
            h = math.sqrt(max(0, 1 - (q / rx) ** 2)) * ry
            for j in range(4):
                if BAYER[int(y+h-j) % 4][int(x+q) % 4] < 13 - j * 4: n.px(x+q, y+h-1-j, G1 if j < 1 else G0)
    n.outline(K); n.halo(G0, 4 if t else 2, .8); s.add(n)
    def bolt(pts, w=1): s.line(pts, G1, w+2); s.line(pts, G3, w); s.line(pts, W, 1)
    if not cl:
        bolt([(48, oy+19), (55, oy+27), (50, oy+31), (57, oy+38)]) if (b or t) else s.line([(48, oy+19), (55, oy+27), (50, oy+31)], G1)
        bolt([(104, oy+14), (99, oy+23), (107, oy+27), (102, oy+36)]) if (not b or t) else s.line([(104, oy+14), (99, oy+23), (107, oy+27)], G1)
        if t: bolt([(28, oy+40), (34, oy+47), (27, oy+52), (33, oy+60), (24, oy+74), (29, oy+82), (20, 122)], 2); bolt([(124, oy+42), (118, oy+50), (126, oy+58), (119, oy+72), (127, oy+84), (122, 122)], 2)
    fy = oy + 40
    for d in (-1, 1):                                        # the face is only the light getting out
        e = L(150, 134); e.poly([(cx+d*6, fy+7), (cx+d*22, fy-3-(2 if t else 0)), (cx+d*21, fy+5), (cx+d*14, fy+10), (cx+d*8, fy+10)], W) if not cl else e.poly([(cx+d*8, fy+4), (cx+d*18, fy+4), (cx+d*18, fy+6), (cx+d*8, fy+6)], W)
        k = L(150, 134); k.add(e); k.outline(K, True); s.add(k); burn(s, e, 0)
    if t:                                                    # no mouth: the belly splits, and that is where the rain comes from
        m = L(150, 134); m.poly([(cx-24, fy+17), (cx-14, fy+14), (cx-6, fy+18), (cx+3, fy+14), (cx+12, fy+18), (cx+24, fy+15), (cx+19, fy+26), (cx+20, 121), (cx+8, 118), (cx, 123), (cx-9, 118), (cx-19, 121), (cx-18, fy+26)], W)
        for x in range(150):                                 # every streak has its own length and its own gaps, and the fall spreads as it lands
            for y in range(fy+27, 134):
                if m.on(x, y): m.im.putpixel((x, y), (0, 0, 0, 0))
        for i in range(46):
            u = (i * 0.618) % 1 * 2 - 1; y = fy + 24 + (i * 17 + b * 5) % 60; ln = 8 + (i * 7) % 17; w = lambda q: 15 + (q - fy - 24) * .1
            s.line([(cx + u * w(y), y), (cx + u * w(min(122, y+ln)), min(122, y+ln))], (G1, G2, G3)[i % 3]); s.px(cx + u * w(min(122, y+ln)), min(122, y+ln), W)
        k = L(150, 134); k.add(m.im.crop((0, 0, 150, fy+28))); k.outline(K, True); s.add(k); burn(s, m, 0); s.star(cx-20, 122, G2, 3, W); s.star(cx+20, 121, G2, 3, W); s.star(cx, 124, G2, 4, W)
    elif not cl: s.line([(cx-16, fy+18), (cx-8, fy+16), (cx-2, fy+19), (cx+6, fy+16), (cx+15, fy+18)], K, 3); s.line([(cx-16, fy+18), (cx-8, fy+16), (cx-2, fy+19), (cx+6, fy+16), (cx+15, fy+18)], G2); s.px(cx-2, fy+19, W); s.px(cx+6, fy+16, W)
    return s
# -------------------------------------------------------------------------------------------- boss: the king
def king(f):                                               # the last master of the clean fire. his went bad, and he never got up again
    s = L(170, 160); b = int(f == 'idle1'); t = f == 'tell'; cl = f == 'clean'; cx = 85; n = L(170, 160); haze(s, cx, 150, 80, 9, b, 1); haze(s, cx, 74, 70, 66, b, .55 if t else .32)
    # the seat: a shrine gate with its points broken, almost the same dark as the room
    for d in (-1, 1):
        for x0, tp, w in ((50, 40 if d < 0 else 52, 4), (36, 12 if d < 0 else 26, 5)):
            n.poly([(cx+d*x0-w, 146), (cx+d*x0-w, tp+16), (cx+d*x0, tp), (cx+d*x0+w, tp+16), (cx+d*x0+w, 146)], D1); n.rect(cx+d*x0-w, tp+18, 2, 128-tp, D2); n.rect(cx+d*x0-w-1, tp+22, 2*w+3, 2, D3); n.rect(cx+d*x0-w-1, 78, 2*w+3, 2, D3)
        n.rect(cx+d*47-14, 96, 28, 7, D2); n.rect(cx+d*47-14, 96, 28, 1, D4); n.rect(cx+d*47-10, 103, 20, 44, D1); q = cx+d*47; n.ell(q, 118, 5, 5, D3); n.rect(q-3, 121, 7, 4, D3); n.rect(q-3, 117, 2, 3, K); n.rect(q+2, 117, 2, 3, K); n.px(q-2, 118, G2); n.px(q+3, 118, G2)       # the ones who sat here before him
    n.poly([(cx-32, 56), (cx-24, 24), (cx, 2), (cx+24, 24), (cx+32, 56), (cx+32, 146), (cx-32, 146)], D1); n.poly([(cx-26, 56), (cx-19, 29), (cx, 11), (cx+19, 29), (cx+26, 56), (cx+26, 130), (cx-26, 130)], K); n.line([(cx-32, 56), (cx-24, 24), (cx, 2)], D4); n.line([(cx+24, 24), (cx, 2)], D3); s.star(cx, 7, G2, 1, W)
    for i, (w, y) in enumerate(((62, 138), (70, 144), (78, 150))): n.rect(cx-w, y, 2*w+1, 6, (D1, D0, D0)[i]); n.rect(cx-w, y, 2*w+1, 1, (D3, D2, D1)[i])
    n.outline(K); s.add(n)
    # his robe: all shadow, running down the steps. there is nothing in it but what burns
    r = L(170, 160); hy = 42 + b - (4 if t else 0); sh = hy + 15
    r.poly([(cx-9, sh-4), (cx+9, sh-4), (cx+30, sh+6), (cx+36, sh+30), (cx+32, 118), (cx+54, 157), (cx-56, 157), (cx-32, 118), (cx-36, sh+30), (cx-30, sh+6)], D1)
    r.poly([(cx-9, sh-4), (cx-18, sh+12), (cx-22, sh+50), (cx-22, 120), (cx-34, 157), (cx-56, 157), (cx-32, 118), (cx-36, sh+30), (cx-30, sh+6)], D2); r.poly([(cx+16, sh+10), (cx+30, sh+6), (cx+36, sh+30), (cx+32, 118), (cx+54, 157), (cx+32, 157), (cx+20, 116)], D0)
    r.poly([(cx-15, 96), (cx-9, 98), (cx-9, 114), (cx-17, 157), (cx-26, 157), (cx-20, 112)], D3); r.poly([(cx+8, 98), (cx+20, 101), (cx+19, 114), (cx+20, 157), (cx+12, 157)], D2)       # knees under the cloth
    for x0, x1 in ((-26, -42), (-2, -4), (3, 6), (24, 42)): r.line([(cx+x0, 112), (cx+x1, 157)], K)
    r.rim(D4, -1, 0, lambda x, y: x < cx-20 and y < 140); r.outline(K); r.fade(108, 160, b); s.add(r)
    tongues(s, cx-34, cx+36, 150, 15, b, 11) if not cl else None; haze(s, cx, 148, 62, 9, b, .9)          # it burns away before it reaches the floor
    # the furnace: his chest is where all of it comes from. ribs stand black against it
    m = L(170, 160); m.poly([(cx-11, sh+4), (cx, sh), (cx+11, sh+4), (cx+16, sh+16), (cx+14, sh+30), (cx+6, sh+40), (cx, sh+44), (cx-6, sh+40), (cx-14, sh+30), (cx-16, sh+16)], W); k = L(170, 160); k.add(m); k.outline(K, True); k.halo(G1, 5 if t else 3, .9); s.add(k); burn(s, m, 2 if t else 0, DEEP)
    for i in range(5):
        y = sh + 7 + i * 7; w = (12, 15, 15, 12, 8)[i]
        for d in (-1, 1): p = [(cx+d*2, y+1), (cx+d*w*.55, y-2), (cx+d*w, y+1), (cx+d*(w-1), y+5)]; s.line(p, K, 3); s.line([(a, q-1) for a, q in p[1:3]], B1 if d < 0 else BD)
    s.rect(cx-2, sh+2, 5, 41, K); [s.rect(cx-1, sh+3+i*5, 3, 3, B1) for i in range(8)]; [s.px(cx-1, sh+3+i*5, B3) for i in range(8)]
    # arms: wide sleeves, and only the hands are bone
    for d in (-1, 1):
        g = L(170, 160); c, c2 = (D2, D3) if d < 0 else (D1, D2)
        if t: H = (cx+d*58, hy-14); g.poly([(cx+d*20, sh+4), (cx+d*34, sh+4), (cx+d*48, hy-2), (cx+d*61, hy+2), (cx+d*66, sh+22), (cx+d*58, sh+42), (cx+d*48, sh+30), (cx+d*30, sh+34)], c); g.poly([(cx+d*48, hy-2), (cx+d*61, hy+2), (cx+d*62, hy+9), (cx+d*51, hy+8)], K); [g.line([(cx+d*34, sh+10), (cx+d*q, sh+w)], c2) for q, w in ((62, 24), (55, 34))]
        else: H = (cx+d*43, sh+42); g.poly([(cx+d*20, sh+4), (cx+d*31, sh+6), (cx+d*42, sh+26), (cx+d*51, sh+38), (cx+d*49, sh+56), (cx+d*40, sh+62), (cx+d*34, sh+46), (cx+d*24, sh+28)], c); g.poly([(cx+d*36, sh+38), (cx+d*50, sh+38), (cx+d*48, sh+44), (cx+d*37, sh+43)], K); g.line([(cx+d*30, sh+10), (cx+d*43, sh+34)], c2); g.line([(cx+d*42, sh+46), (cx+d*42, sh+60)], c2)
        d < 0 and g.rim(D4, -1, -1); g.outline(K); s.add(g); g = L(170, 160)
        g.limb([(H[0]-d*2, H[1]+(14 if t else -3)), H], 1.6, 2, B1); g.ell(H[0], H[1], 3.4, 3, B2)
        for q in range(4):
            a = (-1.57 + (q - 1.5) * .38) if t else (1.57 + (q - 1.5) * .28); ln = 14 if q in (1, 2) else 11; X, Y = H[0]+math.cos(a)*ln, H[1]+math.sin(a)*ln; KN = (H[0]+math.cos(a)*ln*.5+(q-1.5)*.9, H[1]+math.sin(a)*ln*.5); g.limb([H, KN, (X, Y)], 1.2, .4, B2); g.px(KN[0], KN[1], B3)
        g.limb([H, (H[0]-d*6, H[1]+(-3 if t else 4))], 1.1, .6, B1); g.rim(B3, -1, -1); g.outline(K)
        t and tongues(s, H[0]-11, H[0]+12, H[1]+1, 28, 2+d, 5); s.add(g)
        t and s.star(H[0], H[1]+1, G3, 2, W)
    # skull: under a cowl, tipped forward, watching from beneath its own brow. fire where a crown would be
    n = L(170, 160); tongues(s, cx-15, cx+15, hy-13, 26 if t else 15 if not cl else 9, b + 3 * t, 7)
    n.poly([(cx-19, hy+14), (cx-19, hy-4), (cx-13, hy-14), (cx-6, hy-12), (cx, hy-17), (cx+6, hy-12), (cx+13, hy-14), (cx+19, hy-4), (cx+19, hy+14), (cx+10, hy+22), (cx-10, hy+22)], D1); n.poly([(cx-19, hy+14), (cx-19, hy-4), (cx-13, hy-14), (cx-9, hy-12), (cx-14, hy-3), (cx-14, hy+18)], D3); n.poly([(cx+19, hy+14), (cx+19, hy-4), (cx+14, hy-13), (cx+14, hy+18)], D0)
    n.poly([(cx-13, hy+16), (cx-13, hy-4), (cx-7, hy-10), (cx+7, hy-10), (cx+13, hy-4), (cx+13, hy+16)], K); n.rim(D4, -1, -1, lambda x, y: x < cx); n.outline(K); s.add(n)
    n = L(170, 160); j = 5 if t else 0
    n.poly([(cx-11, hy+2), (cx-9, hy-5), (cx-4, hy-8), (cx+4, hy-8), (cx+9, hy-5), (cx+11, hy+2), (cx+9, hy+8), (cx+6, hy+10), (cx+6, hy+14), (cx-6, hy+14), (cx-6, hy+10), (cx-9, hy+8)], B2); n.poly([(cx+4, hy-8), (cx+9, hy-5), (cx+11, hy+2), (cx+9, hy+8), (cx+6, hy+10), (cx+6, hy+14), (cx+3, hy+14), (cx+5, hy+4)], B1); n.poly([(cx-9, hy-3), (cx-4, hy-7), (cx+1, hy-7), (cx-4, hy-3), (cx-9, hy+1)], B3)
    n.poly([(cx-6, hy+16+j), (cx+6, hy+16+j), (cx+4, hy+20+j), (cx-4, hy+20+j)], B1); n.outline(K); s.add(n)
    if t: s.rect(cx-6, hy+15, 13, 6, G1); s.rect(cx-5, hy+16, 11, 4, G3)
    for d in (-1, 1):
        if cl: s.ell(cx+d*5, hy+3, 3, 3, K); s.line([(cx+d*5-2, hy+4), (cx+d*5+1, hy+4)], G2); continue          # healed: the eyes close
        s.poly([(cx+d*2, hy+3), (cx+d*9, hy-1), (cx+d*9, hy+5), (cx+d*5, hy+7), (cx+d*2, hy+6)], K); s.rect(cx+d*6-1, hy+2, 3, 3, G2); s.rect(cx+d*6-(d > 0), hy+3, 2, 1, W)
    s.poly([(cx, hy+7), (cx+1, hy+9), (cx-1, hy+9)], K); [s.rect(cx-5+i*2, hy+11, 1, 4, K) for i in range(6)]; [s.rect(cx-4+i*3, hy+16+j, 1, 2, K) for i in range(4)]; s.line([(cx+4, hy-7), (cx+2, hy-4), (cx+5, hy-2)], K); s.px(cx+2, hy-4, G2)
    sparks(s, [(cx-40, 40), (cx+44, 30), (cx-60, 90), (cx+62, 84), (cx+20, 12), (cx-22, 8), (cx+50, 120), (cx-54, 126)], b); return s
ALL = {'grin': grin, 'mourner': mourner, 'reek': reek, 'rain': rain, 'king': king}
if __name__ == '__main__':
    for n, fn in ALL.items():
        for f in FR: s = fn(f); (pure(s) if f == 'clean' else s).im.save(f'{OUT}{n}-{f}.png')
