"""More regular monsters (26 Dec). HEARING and SMELL: ragged, hollow spirits, after Ashah's six-spirits picture. TASTE: things that live in the night market without being made of it. Rest, then attack.
Never demonic: no horns, claws, fangs, red glare or malice. python3 spirits.py [name]"""
import os, sys, math
import taste_beasts as TB
from taste_beasts import lit, L, curve, eclipse, glow, Image_under, HOTR, VR, GRR, K, CR, GO, GOD, PK, PKL, PKD, BAYER
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = HERE + '/spirits/'; os.makedirs(OUT, exist_ok=True)
INK = '#050509'
TE = ('#04101c', '#0b2c42', '#14596c', '#22a698', '#62ecc8', '#e6fff2'); BL = (INK, INK, '#0b0d1a', '#181c34', '#2a3256', '#46548a')
SM = ('#04090b', '#0b1718', '#16302c', '#26504a', '#3f7a6c', '#7db8a0'); GF = ('#082c22', '#0d4a34', '#17a052', '#43ee74', '#b4ff94', '#f8ffe0'); BO = ('#0f221f', '#224239', '#3f6e5e', '#74a488', '#acd4aa', '#e6fad2')
EM = ('#1c0c2c', '#571838', '#b23a2e', '#f07a2c', '#ffc650', '#fff0d4'); MG = ('#14081e', '#3e1040', '#8a1c68', '#e23c8c', '#ff9cc8', '#fff0f4'); IN = ('#070814', '#10183a', '#1e3468', '#2f64a8', '#58b4e8', '#d8f8ff')
def body(s, build, ramp, edge=INK, **k): m = L(s.w, s.h); build(m); k.setdefault('stars', 0); o = lit(m, ramp, **k); s.add(o.outline(edge)); return m
def rag(m, y0, y1, seed=0, step=3):                       # tear the hem: every few pixels of cloth ends somewhere else
    for x in range(m.w):
        q = x // step; e = y1 - ((q * 37 + seed * 11 + q * q * 7) % 17) / 17 * (y1 - y0)
        for y in range(int(e), m.h): m.im.putpixel((x, y), (0, 0, 0, 0))
def holes(s, pts, c):
    for x, y, w, h in pts: s.rect(x, y, w, h, c); s.rect(x + 1, y - 1, max(1, w - 2), 1, c); s.rect(x + (w > 2), y + h, max(1, w - 2), 1, c)
def floor(s, cx, y, r, c='#0b0c18'): s.rect(cx - r, y, 2 * r, 2, c); s.rect(cx - r + 4, y - 1, 2 * r - 8, 4, c)
def fire(s, pts, w, ramp, halo=None):
    m = L(s.w, s.h); m.limb(curve(pts, 10), w, .6, K); o = lit(m, ramp[1:] + (ramp[-1],), at=(-.2, .7), band=.12, stars=0); halo and o.halo(halo, 4, .8); s.add(o)
def rings(s, x, y, rs, c, a=0, b=360): [s.ring(x, y, r, r * .8, c, a, b, 1, 3) for r in rs]
# ================================================ HEARING: what you hear when nothing is there
def listener(t):                                          # a ragged shadow with a shell where a head should be. it is only listening. then it plays it back
    s = L(124, 104); cx = 62; g = 96; floor(s, cx, g, 21); y = 0 if t else 4; u = -14 if t else 0
    def cloak(m):
        m.poly(curve([(cx-5, 36+y), (cx-8, 50+y), (cx-19, 60+y), (cx-20, 76), (cx-23, 98), (cx+22, 98), (cx+19, 76), (cx+18, 60+y), (cx+8, 50+y), (cx+5, 36+y)], 8), K)
        for d in (-1, 1): m.limb(curve([(cx+d*12, 60+y), (cx+d*22, 64+y+u*.4), (cx+d*30, 70+y+u*2)], 8), 6, 5, K); m.poly([(cx+d*17, 60+y+u*.3), (cx+d*35, 66+y+u*2), (cx+d*37, 80+y+u*1.5), (cx+d*32, 92+y+u*1.2), (cx+d*28, 82+y+u), (cx+d*24, 92+y+u*.6), (cx+d*17, 78+y)], K)
        rag(m, 80, 97, 3)
    body(s, cloak, BL, band=.24, gap=6)
    for d in (-1, 1): [s.rect(cx+d*q-1, 64+y+k, 2, 18-k//2, '#1c2340') for q, k in ((5, 3), (11, 9))]
    hx, hy = cx-3, 26+y                                      # the shell
    pts = [(hx + math.cos(a*.1) * (21 - a*.18) * 1.08, hy + math.sin(a*.1) * (21 - a*.18) * .94) for a in range(8, 108)]
    m = L(s.w, s.h); m.ell(hx, hy, 22, 20, K); m.poly([(hx+8, hy+8), (hx+31, hy+1), (hx+34, hy+17), (hx+10, hy+20)], K); s.add(lit(m, TE, band=.2, gap=8, stars=0, wide=20, dim=.08).outline(INK))
    body(s, lambda m: m.poly(curve([(cx-14, 53+y), (cx-5, 46+y), (cx+6, 46+y), (cx+14, 53+y), (cx+6, 60+y), (cx-6, 60+y), (cx-14, 53+y)], 6), K), BL, band=.2, gap=5)
    s.line(pts, TE[0], 2); s.line([(a-1, b-1) for a, b in pts[8:80]], TE[4]); s.ell(hx, hy, 4, 3.6, INK); s.poly([(hx+24, hy+5), (hx+31, hy+3), (hx+33, hy+15), (hx+25, hy+17)], INK)
    if t: s.ell(hx, hy, 3, 2.6, TE[5]); s.ell(hx+30, hy+12, 3, 4, TE[4]); s.ell(hx+31, hy+12, 1.5, 2.5, TE[5]); s.line([p for p in pts[20:]], TE[3]); rings(s, hx+30, hy+12, (14, 21, 28), TE[4], -60, 60); rings(s, hx, hy, (34, 41), TE[3], 130, 230)
    else: s.px(hx, hy, TE[4])
    return s
def hush(t):                                              # a cowl with nobody in it, bowed over the quiet. it lifts its head and there is only distance in there
    s = L(110, 108); cx = 52; g = 100; floor(s, cx, g, 19)
    if not t:
        def b(m): m.poly(curve([(cx-30, 101), (cx-19, 90), (cx-15, 68), (cx-20, 50), (cx-21, 34), (cx-25, 16), (cx-6, 15), (cx+15, 20), (cx+24, 38), (cx+19, 52), (cx+12, 62), (cx+15, 80), (cx+27, 101)], 9), K); rag(m, 88, 103, 5)
        body(s, b, TE, band=.22, gap=9, wide=14, dim=.12); f = curve([(cx, 23), (cx+11, 26), (cx+17, 40), (cx+13, 58), (cx+4, 69), (cx-5, 58), (cx-9, 40), (cx, 23)], 8); s.poly(f, TE[0]); s.line(f[:20], TE[5]); s.line(f[20:], TE[2]); s.poly(curve([(cx+2, 28), (cx+10, 31), (cx+14, 41), (cx+10, 56), (cx+4, 63), (cx-2, 55), (cx-5, 41), (cx+2, 28)], 6), INK); s.px(cx+4, 47, TE[3])
        [s.line(curve(q, 8), c) for q, c in (([(cx-5, 72), (cx-3, 82), (cx-6, 96)], TE[1]), ([(cx+7, 74), (cx+8, 84), (cx+12, 97)], TE[1]), ([(cx-8, 52), (cx-4, 70), (cx-10, 94)], TE[4]))]; return s
    def b(m): m.poly(curve([(cx-34, 101), (cx-22, 90), (cx-18, 74), (cx-32, 56), (cx-37, 34), (cx-44, 8), (cx-20, 6), (cx+4, 3), (cx+28, 12), (cx+40, 34), (cx+33, 56), (cx+18, 74), (cx+20, 88), (cx+32, 101)], 9), K); rag(m, 86, 103, 5)
    body(s, b, TE, band=.22, gap=9, wide=16, dim=.12); f = curve([(cx+2, 11), (cx+23, 17), (cx+32, 35), (cx+22, 54), (cx+3, 63), (cx-18, 54), (cx-27, 33), (cx-17, 16), (cx+2, 11)], 9); s.poly(f, INK); s.line(f, TE[5])
    for i, r in enumerate((25, 19, 13.5, 8.5, 4.5)): s.ring(cx+2, 36+i, r, r*.86, (TE[1], TE[2], TE[2], TE[3], TE[4])[i], 20*i, 330+20*i, 1, 5)     # rooms behind rooms
    s.ell(cx+2, 41, 1.6, 1.6, TE[5]); [s.line(curve(q, 8), c) for q, c in (([(cx-2, 72), (cx, 84), (cx-6, 98)], TE[1]), ([(cx+6, 72), (cx+6, 84), (cx+13, 98)], TE[1]))]; return s
def wail(t):                                              # somebody under a veil, trying to say one word. it comes out as wind
    s = L(140, 116); cx = 70; g = 108; floor(s, cx, g, 22)
    def b(m): m.poly(curve([(cx-9, 44), (cx-21, 54), (cx-25, 76), (cx-20, 92), (cx-22, 108), (cx+22, 108), (cx+20, 92), (cx+25, 76), (cx+21, 54), (cx+9, 44)], 8), K); rag(m, 86, 108, 8)
    body(s, b, TE, band=.2, gap=8, wide=14, dim=.2)
    for i, q in enumerate((64, 71, 78, 85)): [s.poly([(cx+d*2, q), (cx+d*(14-i), q-3), (cx+d*(16-i), q+1), (cx+d*3, q+4)], INK) for d in (-1, 1)]      # you can see straight through it
    if t: v = [(cx, 6), (cx-15, 12), (cx-22, 28), (cx-38, 42), (cx-62, 50), (cx-58, 74), (cx+58, 74), (cx+62, 50), (cx+38, 42), (cx+22, 28), (cx+15, 12), (cx, 6)]; y0, y1 = 54, 76
    else: v = [(cx, 10), (cx-13, 15), (cx-17, 30), (cx-18, 50), (cx-24, 72), (cx+24, 72), (cx+18, 50), (cx+17, 30), (cx+13, 15), (cx, 10)]; y0, y1 = 52, 72
    if t:                                                    # the veil blows up like a bell, and there is no one below the eyes
        q = [(cx, 36), (cx-14, 42), (cx-34, 54), (cx-44, 72), (cx-20, 82), (cx, 76), (cx+20, 82), (cx+44, 72), (cx+34, 54), (cx+14, 42), (cx, 36)]
        def b2(m): m.poly(curve(v, 8), K); rag(m, y0+4, y1+4, 1, 4)
        body(s, b2, TE, band=.24, gap=9, wide=13, dim=.05); m = L(s.w, s.h); m.poly(curve(q, 8), INK); rag(m, 66, 84, 5, 4); s.add(m); s.line(curve(q[:4], 8), TE[4]); s.line(curve(q[7:], 8), TE[3])
        for i, r in enumerate((30, 23, 16, 9)): s.ring(cx, 66, r, r*.62, TE[1+i], 185, 355, 1, 4)
        s.ell(cx, 64, 1.6, 1.6, TE[5]); rings(s, cx, 58, (66, 58), TE[3], 160, 200); rings(s, cx, 58, (66, 58), TE[3], -20, 20)
    else:
        def b2(m): m.poly(curve(v, 8), K); rag(m, y0, y1+2, 1, 4)
        body(s, b2, TE, band=.24, gap=9, wide=11, dim=.05); [s.line(curve(z, 6), TE[1]) for z in ([(cx-8, 40), (cx-9, 54), (cx-13, 66)], [(cx+8, 42), (cx+9, 54), (cx+14, 66)])]; s.poly(curve([(cx, 39), (cx-3, 43), (cx, 50), (cx+3, 43), (cx, 39)], 5), INK)
    for d in (-1, 1): s.line(curve([(cx+d*4, 27), (cx+d*8, 29), (cx+d*11, 32)], 5), INK, 2); s.line([(cx+d*9, 33), (cx+d*9, 37)], TE[5])      # shut eyes, one tear each
    return s
# ================================================ SMELL: something pure, kept too long
def wick(t):                                              # a robe carrying the last clean breath under glass. the glass comes off
    s = L(120, 118); cx = 60; g = 110; floor(s, cx, g, 20, '#0a1614'); u = -9 if t else 0
    def b(m):
        m.poly(curve([(cx-10, 44), (cx-17, 58), (cx-17, 82), (cx-21, 112), (cx+21, 112), (cx+17, 82), (cx+17, 58), (cx+10, 44)], 8), K)
        for d in (-1, 1): m.poly([(cx+d*10, 50), (cx+d*27, 57+u), (cx+d*36, 64+u*2.6), (cx+d*37, 72+u*2.4), (cx+d*35, 60+u), (cx+d*33, 80+u*.5), (cx+d*28, 92), (cx+d*25, 74), (cx+d*17, 70)], K)
        rag(m, 86, 110, 2)
    body(s, b, SM, band=.22, gap=7)
    [s.line(curve(q, 6), SM[0], 2) for q in ([(cx-6, 56), (cx-4, 76), (cx-9, 98)], [(cx+7, 58), (cx+6, 78), (cx+11, 96)])]; holes(s, [(cx-14, 78, 3, 8), (cx+12, 70, 2, 6), (cx+1, 88, 2, 7)], SM[0])
    y = 42; body(s, lambda m: m.poly(curve([(cx-17, y), (cx-20, y+7), (cx-14, y+13), (cx, y+16), (cx+14, y+13), (cx+20, y+7), (cx+17, y), (cx, y+3), (cx-17, y)], 5), K), SM, band=.25, gap=4)      # the dish
    if t:
        for d in (-1, 1): fire(s, [(cx+d*8, y+1), (cx+d*17, y+10), (cx+d*14, y+26), (cx+d*20, y+44), (cx+d*15, y+58)], 4.5, GF, GF[1])
        fire(s, [(cx, y+3), (cx-6, y-9), (cx+5, y-20), (cx-3, y-31), (cx+3, y-39)], 9, GF, GF[1]); glow(s, cx, y-12, 26, GF[1], .6)
        dx, dy, a = cx+31, 24, .5
    else: dx, dy, a = cx, y, 0
    m = L(s.w, s.h); R = lambda x, q: (dx + x*math.cos(a) - q*math.sin(a), dy + x*math.sin(a) + q*math.cos(a)); dome = [R(13.5*math.cos(k*math.pi/16), -23*math.sin(k*math.pi/16)) for k in range(17)]; m.poly(dome, '#10302c'); m.outline(INK); s.add(m)
    if not t: fire(s, [(cx, y-1), (cx-2, y-7), (cx+1, y-12), (cx, y-16)], 4, GF); glow_on(s, cx, y-7, 13, GF[1])
    s.line(dome + dome[:1], '#7db8a0'); s.line([R(-8, -5), R(-8, -11), R(-5, -17)], '#f8ffe6', 2); s.px(*R(0, -24), '#d2eec6'); return s
def glow_on(s, x, y, r, c):
    for j in range(-r, r+1):
        for i in range(-r, r+1):
            if math.hypot(i, j) < r and s.on(x+i, y+j) and BAYER[(y+j) % 4][(x+i) % 4] < (1 - math.hypot(i, j)/r) * 12 and s.im.getpixel((x+i, y+j))[:3] == (16, 48, 44): s.px(x+i, y+j, c)
def drape(t):                                             # cloth that kept the shape of whoever wore it. it only wants someone in it again
    s = L(136, 116); cx = 68; g = 108; floor(s, cx, g, 26 if t else 15, '#0a1614'); k = 1 if t else .42; top = 10 if t else 20
    P = [(cx-54*k, top+34), (cx-52*k, top+8), (cx-42*k, top), (cx-28*k, top+12), (cx-13*k, top+7), (cx, top-4), (cx+13*k, top+7), (cx+28*k, top+12), (cx+42*k, top), (cx+52*k, top+8), (cx+54*k, top+34), (cx+42*k, 78), (cx+25, 108), (cx-25, 108), (cx-42*k, 78)] if t else [(cx-19, 48), (cx-20, 30), (cx-13, 22), (cx-6, 27), (cx, 17), (cx+6, 27), (cx+13, 22), (cx+20, 30), (cx+19, 48), (cx+15, 78), (cx+19, 106), (cx-19, 106), (cx-15, 78)]
    def b(m): m.poly(curve(P + P[:1], 6), K); rag(m, 74 if t else 92, 108, 4, 4 if t else 3)
    body(s, b, SM, band=.22, gap=7)
    if t:
        q = [(cx, 15), (cx-14, 25), (cx-28, 30), (cx-43, 20), (cx-45, 42), (cx-36, 70), (cx-22, 92), (cx, 96), (cx+22, 92), (cx+36, 70), (cx+45, 42), (cx+43, 20), (cx+28, 30), (cx+14, 25), (cx, 15)]; m = L(s.w, s.h); m.poly(curve(q, 6), INK); rag(m, 68, 100, 9, 5); s.add(m); s.line(curve(q[:5], 6), GF[4]); s.line(curve(q[10:], 6), GF[2])
        for y in range(116):                                    # a green evening, a long way in
            for x in range(136):
                if m.on(x, y) and BAYER[y % 4][x % 4] < (1 - math.hypot((x-cx)/42, (y-94)/46)) * 15: s.px(x, y, GF[1] if BAYER[(y+2) % 4][x % 4] > 5 or y < 70 else GF[2])
        for i, (x, y, r) in enumerate(((-24, 46, 2), (15, 40, 2), (-7, 56, 3), (28, 58, 1.6), (6, 74, 3.4), (-20, 72, 1.6), (18, 84, 1.6))): eclipse(s, cx+x, y, int(r+1), .5 if i % 2 else .9, GF[4], GF[2])
    else:
        q = curve([(cx, 27), (cx-3, 44), (cx-4, 66), (cx, 92), (cx+3, 66), (cx+3, 44), (cx, 27)], 6); s.poly(q, INK); s.line(q, SM[4]); eclipse(s, cx, 50, 1, .9, GF[4], GF[2]); [s.line(curve(z, 6), SM[0]) for z in ([(cx-12, 32), (cx-10, 60), (cx-13, 90)], [(cx+12, 34), (cx+10, 60), (cx+14, 90)])]
    return s
def fog(s, cx, cy, rx, ry, ph=0, k=.9):                    # stench is only ever glowing haze
    for y in range(int(cy-ry), int(cy+ry)+1):
        for x in range(int(cx-rx), int(cx+rx)+1):
            r = math.hypot((x-cx)/rx, (y-cy)/ry) + .14 * math.sin(x * .31 + ph + y * .4)
            if r < 1 and BAYER[y % 4][x % 4] < (1-r) * 20 * k: s.px(x, y, GF[4] if r < .22 else GF[3] if r < .42 else GF[2] if r < .7 else GF[1])
def breath(t):                                            # a spirit with one breath left. it has been holding it for a very long time
    s = L(150, 112); cx = 48; g = 104; floor(s, cx+2, g, 27, '#0a1614'); o = 5 if t else 0
    def b(m): m.poly(curve([(cx-39-o, 104), (cx-33-o, 80), (cx-28-o, 58), (cx-25, 34), (cx-18, 18), (cx-10, 22), (cx, 11-o), (cx+11, 20), (cx+20, 16), (cx+27, 34), (cx+29+o, 58), (cx+34+o, 80), (cx+41+o, 104)], 8), K); rag(m, 82, 105, 6)
    body(s, b, BO, band=.2, gap=9, wide=15); [s.line(curve(q, 6), BO[k], 2) for q, k in (([(cx-15, 60), (cx-17, 78), (cx-24, 98)], 1), ([(cx-3, 74), (cx-3, 86), (cx-7, 100)], 2), ([(cx+11, 70), (cx+14, 84), (cx+13, 98)], 0), ([(cx+21, 54), (cx+22, 74), (cx+28, 92)], 0))]; holes(s, [(cx-23, 70, 3, 6), (cx+17, 86, 2, 6)], INK)
    fx = cx + 2
    for d in (-1, 1):
        s.line(curve([(fx+d*5, 34-o), (fx+d*9, 37-o), (fx+d*14, 35-o)], 5), INK, 2)
    if t:
        m = L(s.w, s.h); m.poly(curve([(fx, 40), (fx-7, 45), (fx-8, 60), (fx, 70), (fx+8, 60), (fx+7, 45), (fx, 40)], 7), INK); s.add(m)
        for i, (x, y, rx, ry) in enumerate(((fx+2, 58, 9, 9), (fx+19, 60, 17, 11), (fx+43, 57, 21, 15), (fx+72, 62, 24, 20), (fx+54, 82, 26, 13))): fog(s, x, y, rx, ry, i)
        for i, (x, y) in enumerate(((66, 52), (80, 70), (52, 80))): eclipse(s, fx+x, y, 2, .4, GF[5], GF[2])      # what it was holding in
    else: s.ell(fx, 47, 2, 2, INK); s.px(fx, 47, GF[3]); glow_belly(s, fx, 70, 17)
    return s
def glow_belly(s, x, y, r):                                 # the breath, seen through it
    for j in range(-r, r+1):
        for i in range(-r, r+1):
            d = math.hypot(i, j*.7) / r
            if d < 1 and s.on(x+i, y+j) and BAYER[(y+j) % 4][(x+i) % 4] < (1-d) * 15: s.px(x+i, y+j, GF[3] if d < .3 else GF[2])
# ================================================ TASTE: locals. nothing here is a sign or a shop; they are just out tonight
def moth(t):                                              # it came for the lights, and it has been wearing them ever since
    s = L(196, 140); cx = 98
    def disc(s, x, y, r): [s.ell(x, y, r*k, r*k*.92, c) for k, c in ((1, EM[1]), (.84, EM[2]), (.66, EM[4]), (.46, INK))]; s.ring(x, y, r*.6, r*.55, CR, 200, 290)
    if not t:                                               # shut, it is a long dark cloak standing in the street
        for d in (1, -1): body(s, lambda m: m.poly(curve([(cx, 34), (cx+d*14, 40), (cx+d*25, 70), (cx+d*31, 112), (cx+d*20, 124), (cx+d*12, 118), (cx+d*6, 128), (cx, 116)], 8), K), VR, band=.18, gap=9); [s.line(curve([(cx+d*3, 44), (cx+d*q, 80), (cx+d*q*1.5, 116)], 6), VR[1]) for q in (7, 14)]
        for d in (-1, 1): [s.ell(cx+d*x, y, r, r*1.5, EM[2]) or s.ell(cx+d*x, y, r-1, r*1.5-1, EM[4]) for x, y, r in ((10, 66, 2), (18, 88, 3), (9, 98, 2), (22, 108, 2))]
        hy = 30
    else:
        for d in (-1, 1):
            low = [(cx, 72), (cx+d*24, 78), (cx+d*50, 92), (cx+d*56, 112), (cx+d*42, 120), (cx+d*38, 134), (cx+d*25, 122), (cx+d*12, 108), (cx, 88)]; up = [(cx, 54), (cx+d*22, 34), (cx+d*56, 12), (cx+d*88, 10), (cx+d*92, 28), (cx+d*82, 46), (cx+d*80, 64), (cx+d*64, 76), (cx+d*38, 84), (cx, 78)]
            for P, wd in ((low, 14), (up, 17)):
                m = L(s.w, s.h); m.poly(curve(P, 8), K); o = lit(m, VR, band=.2, gap=9, stars=.004, wide=wd); q = L(s.w, s.h)
                [q.line(curve([(cx+d*4, 62), (cx+d*a*.6, 62+(e-62)*.5), (cx+d*a, e)], 6), VR[1]) for a, e in ((90, 14), (90, 34), (80, 60), (58, 82), (54, 108), (36, 130))]; q.clip(m); o.add(q); s.add(o.outline(INK))
            for x, y, r in ((84, 20, 3), (85, 34, 3), (78, 52, 3), (66, 68, 3), (50, 104, 3), (38, 120, 3)): s.ell(cx+d*x, y, r, r, EM[2]); s.ell(cx+d*x, y, r-1, r-1, EM[4]); s.px(cx+d*x, y, CR)
            disc(s, cx+d*56, 40, 15); disc(s, cx+d*33, 98, 8)
        hy = 50
    body(s, lambda m: m.poly(curve([(cx-7, hy+6), (cx-10, hy+22), (cx-7, hy+44), (cx, hy+58), (cx+7, hy+44), (cx+10, hy+22), (cx+7, hy+6)], 7), K), EM if t else MG, band=.3, gap=5)
    def ruff(m): [m.poly([(cx+q-3, hy+3), (cx+q+3, hy+3), (cx+q*1.5, hy+17-abs(q)*.55+(q % 4))], K) for q in range(-11, 12, 3)]
    body(s, ruff, (EM[0], '#4a2c3c', '#8c6470', '#c8a898', '#ecd8c0', CR), band=.1, gap=4); body(s, lambda m: m.ell(cx, hy, 9, 8, K), VR, band=.1)
    for d in (-1, 1):
        a = curve([(cx+d*4, hy-6), (cx+d*12, hy-18), (cx+d*25, hy-24 if t else hy-22)], 8); s.line(a, VR[4]); [s.line([p, (p[0]+d*1, p[1]+5-i*.15)], VR[3]) for i, p in enumerate(a[3::2])]; eclipse(s, cx+d*4, hy, 3, 1 if t else .4, GO, EM[1])
    return s
def queue(t):                                             # five small people waiting in line. nobody can tell you what for. there is one of them
    s = L(176, 150); g = 142; Q = [(EM, 0), (MG, 1), (IN, 2), (VR, 3), (GRR, 4)]
    def hood(x, y, z, ramp, tilt=0, awake=True):
        def b(m): m.poly(curve([(x-11*z, y+15*z), (x-12*z, y), (x-6*z, y-13*z), (x+3*z+tilt, y-18*z), (x+10*z, y-9*z), (x+12*z, y+2*z), (x+11*z, y+15*z), (x, y+18*z), (x-11*z, y+15*z)], 7), K)
        body(s, b, ramp, band=.2, gap=6); f = [(x-9*z, y+1), (x-5*z, y-7*z), (x+2*z, y-9*z), (x+6*z, y-1*z), (x+4*z, y+7*z), (x-4*z, y+8*z), (x-9*z, y+1)]; s.poly(curve(f, 6), INK); s.line(curve(f[:4], 6), ramp[4])
        for q in (-5.4, 0.6): (s.ell(x+q*z, y, 1.8*z, 2*z, GO), s.px(x+q*z, y, CR)) if awake else s.line([(x+q*z-1, y+1), (x+q*z+1, y+1)], GO)
    if not t:
        s.ell(88, g, 78, 4, '#120a20')
        for ramp, i in Q[::-1]:
            x = 30 + i * 29; h = (38, 50, 43, 56, 40)[i]
            def b(m): m.poly(curve([(x-9, g-h+12), (x-13, g-14), (x-15, g), (x+15, g), (x+13, g-14), (x+9, g-h+12)], 6), K)
            body(s, b, ramp, band=.24, gap=7); [s.rect(x+q, g-7, 3, 3, ramp[4 if q % 2 else 1]) for q in range(-11, 11, 5)]; s.rect(x-13, g-3, 26, 1, ramp[4]); hood(x, g-h, .85, ramp, 0, i != 3)
        return s
    s.ell(98, g, 70, 6, '#120a20'); P = curve([(150, 138), (122, 134), (112, 116), (132, 96), (140, 72), (118, 58), (92, 66), (70, 64), (58, 44)], 16); n = len(P)
    for i in range(5):                                       # one long robe, and they were the lumps in it
        a, c = int(n*i/5), int(n*(i+1)/5)+1; ramp = Q[4-i][0]; r = 9 + i * 2.2
        body(s, lambda m: [m.ell(x, y, r + (k-a)/(c-a)*2.2, r + (k-a)/(c-a)*2.2, K) for k, (x, y) in enumerate(P[:c]) if k >= max(0, a-3)], ramp, band=.24, gap=8, ph=i)
        x, y = P[c-2]; s.ring(x, y, r+1.5, r+1.5, ramp[4], 0, 360, 1, 3)
    for i, (k, dx, dy) in enumerate(((.16, 2, -14), (.40, 12, -9), (.60, 5, -15), (.78, 0, -16))): x, y = P[int(n*k)]; hood(x+dx, y+dy, .62, Q[4-i][0], 0, True)
    def cape(m): m.poly(curve([(40, 50), (30, 66), (12, 84), (4, 112), (20, 104), (34, 118), (46, 104), (62, 116), (72, 98), (88, 100), (84, 78), (74, 58), (40, 50)], 8), K); rag(m, 88, 120, 4, 5)
    body(s, cape, EM, band=.26, gap=9, wide=13); [s.line(curve(z, 7), EM[1], 2) for z in ([(46, 62), (34, 80), (22, 100)], [(56, 66), (50, 84), (46, 102)], [(68, 66), (68, 80), (72, 94)])]      # its coat, dragging
    hood(54, 36, 1.7, EM); return s
def brim(t):                                              # it eats lights. it is not hungry, it just can't drift past one
    s = L(150, 146); cx = 75; g = 138; s.ell(cx, g, 40 if t else 18, 4, '#120a20'); r = 54 if t else 24; cy = 62 if t else 92; import random; R = random.Random(11 if t else 4); cs = (EM, MG, EM, GRR, EM, IN)
    for i in range(9 if t else 6):                           # ribbons, trailing
        u = (i + .5) / (9 if t else 6) * 2 - 1; x = cx + u * r * .84; ln = (30 if t else 20) + (i * 7) % 12; body(s, lambda m: m.limb(curve([(x, cy + r*.42), (x + 3*math.sin(i*2), cy + r*.42 + ln*.5), (x - 4*math.cos(i*3), cy + r*.42 + ln)], 7), 3, .8, K), VR, band=.1, dim=.1)
    bell = curve([(cx-r, cy+r*.42), (cx-r*1.02, cy), (cx-r*.8, cy-r*.6), (cx-r*.3, cy-r*.9), (cx+r*.3, cy-r*.9), (cx+r*.8, cy-r*.6), (cx+r*1.02, cy), (cx+r, cy+r*.42), (cx+r*.6, cy+r*.58), (cx+r*.3, cy+r*.46), (cx, cy+r*.62), (cx-r*.3, cy+r*.46), (cx-r*.6, cy+r*.58), (cx-r, cy+r*.42)], 9)
    m = L(s.w, s.h); m.poly(bell, K); o = lit(m, VR, band=.2, gap=9, stars=0, wide=12 if t else 8); k = .8                 # skin you can see through: inside it is night, and the lights are a long way in
    n = L(s.w, s.h); n.poly([(cx + (x-cx)*k, cy + (y-cy)*k + r*.02) for x, y in bell], '#07050f'); o.add(n)
    for i in range(130 if t else 30): x, y = cx + R.uniform(-1, 1)*r, cy + R.uniform(-1, .6)*r; n.on(int(x), int(y)) and o.px(x, y, R.choice(('#4a1478', '#6a35cc', VR[4], EM[2], CR)))
    done = []
    for i in range(500):
        q = (R.choice((8, 7)) if len(done) < 4 else R.choice((4, 5)) if len(done) < 11 else R.choice((2, 3))) if t else (4 if len(done) < 2 else 2); x, y = cx + R.uniform(-.76, .76)*r, cy + R.uniform(-.2, .42)*r
        if len(done) >= (22 if t else 5) or math.hypot((x-cx)/(r*.78), (y-cy)/(r*.6)) > 1 - q/r or any(math.hypot(x-a, y-c) < q + e + 2 for a, c, e in done): continue
        done.append((x, y, q)); c = cs[len(done) % 6]; w = L(s.w, s.h); w.ell(x, y, q, q, c[2 if q > 3 else 1]); w.halo(c[1], 4 if q > 3 else 1, .8); w.ell(x, y, q*.7, q*.7, c[3 if q > 3 else 2]); q > 3 and (w.ell(x, y, q*.4, q*.4, c[4]), w.px(x-q*.4, y-q*.4, CR)); w.clip(n); q > 3 and w.line([(x, y-q), (x, cy-r*.35)], c[1]); w.clip(n); o.add(w)
    s.add(o.outline(INK)); s.line(bell[9:32], VR[5]); [eclipse(s, cx+d*(13 if t else 7), cy-r*.5, 5 if t else 3, .9 if t else .4, GO, EM[1]) for d in (-1, 1)]
    if t: [s.star(x, y, GO, 1, CR) for x, y in ((12, 24), (138, 34), (120, 8), (28, 8))]
    return s
ALL = dict(listener=listener, hush=hush, wail=wail, wick=wick, drape=drape, breath=breath, moth=moth, queue=queue, brim=brim)
if __name__ == '__main__':
    for n in sys.argv[1:] or ALL: ALL[n](False).im.save(f'{OUT}{n}-rest.png'); ALL[n](True).im.save(f'{OUT}{n}-rise.png')
