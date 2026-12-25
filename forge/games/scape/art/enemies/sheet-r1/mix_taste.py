"""TASTE, five more (26 Dec). Two of Ashah's reference pictures crossed for each, in this dungeon's own rule: a small neon sign you'd walk up to, and the huge dream it throws on the street.
Same material and calm as the wish and the kite. Never demonic. python3 mix_taste.py [name]"""
import os, sys, math
from taste_beasts import *
import taste_beasts as TB
OUT = os.path.dirname(os.path.abspath(__file__)) + '/mix/'; os.makedirs(OUT, exist_ok=True)
MG = ('#14081e', '#3e1040', '#8a1c68', '#e23c8c', '#ff9cc8', '#fff0f4'); IN = ('#070814', '#10183a', '#1e3468', '#2f64a8', '#58b4e8', '#d8f8ff'); EM = ('#1c0c2c', '#571838', '#b23a2e', '#f07a2c', '#ffc650', '#fff0d4'); VD = (N0, N0, '#240a38', '#3a1260', '#4a1478', '#6a35cc')
Pc = lambda pts, n=8: curve(pts + pts[:1], n)
def shp(s, pts, ramp, n=8, **k): skin(s, lambda m: m.poly(Pc(pts, n) if n else pts, K), ramp, **k)
def lmb(s, pts, a, b, ramp, **k): skin(s, lambda m: m.limb(curve(pts, 14), a, b, K), ramp, **k)
def half(s, x, y, r, o=.34): eclipse(s, x, y, r, o, PKL, PKD)
def rest(s, x, gy, c, cd, w, draw): pool(s, x, gy, 33, 7, c, cd); wrong(s, x, gy, w, cd); half(s, x+17, gy+1, 4, .4); draw(s, x, gy-3)
# ------------------------------------------------ the menu: everything you ever wanted, and it has read you too
def menusign(s, x, y):
    a, b = [(x, y-4), (x-15, y-9), (x-15, y-30), (x, y-25)], [(x, y-4), (x+15, y-9), (x+15, y-30), (x, y-25)]
    sign(s, [(a, CY, CR, 1), (b, CY, CR, 1), ([(x, y-25), (x, y-4)], CYD, CY, 1)] + [([(x+d*4, y-20+q*5), (x+d*11, y-22.5+q*5)], (PK, GO, GR)[q], CR, 9) for d in (-1, 1) for q in range(3)], CYK, [a, b])
def menu(t):
    W, H = 280, 262; s = L(W, H); gy = 246; x = 40
    if not t: rest(s, x, gy, CY, CYD, [[(x-22, gy+1), (x-10, gy-4), (x+3, gy+3), (x+14, gy-3)], [(x-14, gy+4), (x+2, gy-1)]], menusign); return s
    cx = 166; pool(s, cx-10, gy, 108, 12, CY, CYD); pool(s, x, gy, 26, 5, CY, CYD); T_ = (cx, 150)
    for d in (-1, 1):                                        # covers, then pages thick as mattresses
        shp(s, [(cx, 246), (cx+d*92, 226), (cx+d*92, 146), (cx, 172)], VR, 0, band=.12, gap=13, wide=26, dim=.1 if d < 0 else .22); s.line([(cx+d*88, 151), (cx+d*88, 223)], CYD)
        for q in (8, 5, 2): shp(s, [(cx, 236), (cx+d*30, 224-q*.4), (cx+d*82-d*(8-q), 214), (cx+d*82-d*(8-q), 138+q), (cx+d*30, 148+q*.6), (cx, 164)], (N0, N1, N2, N3, VIO, LIL), 0, band=0, dim=.3 if q > 2 else 0, stars=0 if q > 2 else .02, wide=9)
        for q in range(6):                                   # the prices are in no money you know
            y0 = 176+q*9; a = L(W, H); c = (CY, CYD, PK, CYD, GO, CYD)[q]; a.line([(cx+d*10, y0-1), (cx+d*30, y0-10), (cx+d*(52+(q*13) % 17), y0-15)], c); s.add(a); q % 2 == 0 and s.ell(cx+d*73, y0-19, 2, 2, c)
    s.line([(cx, 166), (cx, 244)], N0, 3); glow(s, cx, 40, 34, GOD, .6)
    # the lines get up off the page, and go looking for whoever's hungry
    for i, (p, w, r) in enumerate((([(cx-18, 186), (cx-34, 176), (cx-14, 146), (cx-26, 112), (cx-14, 82), (cx-22, 66)], 5, IN), ([(cx+18, 188), (cx+36, 174), (cx+16, 138), (cx+28, 104), (cx+16, 78), (cx+24, 68)], 5, IN), ([(cx-20, 200), (cx-44, 182), (cx-28, 138), (cx-50, 98), (cx-44, 50), (cx-22, 38)], 6, MG), ([(cx+20, 200), (cx+44, 184), (cx+30, 142), (cx+54, 104), (cx+50, 56), (cx+26, 40)], 6, MG), ([(cx-34, 212), (cx-62, 204), (cx-74, 160), (cx-68, 118), (cx-78, 66), (cx-70, 30), (cx-46, 22)], 5, EM), ([(cx+34, 212), (cx+62, 204), (cx+74, 162), (cx+68, 120), (cx+80, 70), (cx+74, 34), (cx+50, 24)], 5, EM))): lmb(s, p, w, 1.4, r, band=.12, gap=6, ph=i); X, Y = p[-1]; [s.line([(X+(1 if X < cx else -1)*(3+k*5), Y-k), (X+(1 if X < cx else -1)*(5+k*5), Y-k)], r[4]) for k in range(3)]
    s.ell(cx, 36, 14, 14, N0); eclipse(s, cx, 36, 12, 1); menusign(s, x, gy-3); return s
# ------------------------------------------------ the waiter: it has too many hands and it won't let you go hungry
def domesign(s, x, y):
    d = [(x-14, y-8)] + curve([(x-14, y-8), (x-11, y-19), (x, y-24), (x+11, y-19), (x+14, y-8)], 6); sign(s, [(d, GO, CR, 6), ([(x-18, y-8), (x+18, y-8)], GO, CR, 1), ([(x-9, y-4), (x+9, y-4)], GOD, GO, 1), (curve([(x-2, y-24), (x, y-29), (x+2, y-24)], 5), PK, PKL, 5), (curve([(x-9, y-12), (x-6, y-18), (x, y-20)], 4), GOD, CR, 9)], CS['go'][0], [d])
def waiter(t):
    W, H = 300, 280; s = L(W, H); gy = 264; x = 38
    if not t: rest(s, x, gy, GO, GOD, [[(x-22+q*9, gy+3), (x-20+q*8, gy-4)] for q in range(5)], domesign); return s
    cx = 170; pool(s, cx-8, gy, 104, 13, GO, GOD); pool(s, x, gy, 26, 5, GO, GOD)
    def dome(X, Y, r, open_, ramp=EM):
        if open_: glow(s, X, Y-7, r+6, GOD, .8); eclipse(s, X, Y-r*.42, max(4, round(r*.36)), 1)
        k = r*.95 if open_ else 0; shp(s, [(X-r, Y-k), (X-r*.86, Y-k-r*.55), (X-r*.3, Y-k-r*.86), (X+r*.3, Y-k-r*.86), (X+r*.86, Y-k-r*.55), (X+r, Y-k)], ramp, 6, band=.12, gap=6); skin(s, lambda m: m.ell(X, Y-k-r*.92, 2.4, 2.4, K), ramp, band=0); skin(s, lambda m: m.ell(X, Y+1, r+4, 3, K), ramp, band=0)
    # arms, three a side, each one certain you'll like this
    for d in (-1, 1):
        for i, (e, h, w) in enumerate((((60, 190), (92, 160), 9), ((58, 148), (100, 104), 8), ((44, 110), (74, 54), 7))):
            q = [(cx+d*(26-i*5), 178-i*30), (cx+d*e[0], e[1]+12), (cx+d*(h[0]+3), h[1]+24), (cx+d*h[0], h[1]+6)]; lmb(s, q, w, 3.4, VR if d < 0 else VD, band=.14, gap=7, under=(cx+d*h[0], h[1], 44), uc=(CS['go'][0], GOD)); [lmb(s, [(cx+d*h[0], h[1]+8), (cx+d*h[0]+k*1.2, h[1]+6), (cx+d*h[0]+k*1.5, h[1])], 2.6, 1.4, VR, band=0) for k in (-7, 0, 7)]
            dome(cx+d*h[0], h[1]-1, 17-i*2, (i+(d > 0)) % 2 == 0, (EM, MG, IN)[i])
    # the body goes up in covers, each one smaller, like it was built by someone waiting
    for i, (y, w, h) in enumerate(((256, 62, 50), (208, 49, 42), (168, 37, 35), (135, 27, 28))):
        shp(s, [(cx-w, y), (cx-w*.9, y-h*.6), (cx-w*.42, y-h), (cx+w*.42, y-h), (cx+w*.9, y-h*.6), (cx+w, y)], VR, 7, band=.24, gap=12, wide=24, dim=.08+i*.02, stars=.014);  skin(s, lambda m: m.ell(cx, y, w+5, 4, K), EM, band=0, dim=.12); i == 1 and half(s, cx+12, y-h*.5, 6)
    lmb(s, [(cx, 110), (cx+2, 100), (cx, 88)], 7, 6, VR, band=.1); glow(s, cx, 70, 26, GOD, .8); eclipse(s, cx, 71, 10, 1); skin(s, lambda m: m.ell(cx, 87, 25, 4, K), EM, band=0)
    shp(s, [(cx-20, 52), (cx-17, 38), (cx-7, 30), (cx+7, 30), (cx+17, 38), (cx+20, 52)], EM, 6, band=.14, gap=7); skin(s, lambda m: m.ell(cx, 28, 3.4, 3.4, K), EM, band=0); domesign(s, x, gy-3); return s
# ------------------------------------------------ the cake: one slice is missing. it's been looking for whoever had it
def slicesign(s, x, y):
    a = [(x-15, y-6), (x+13, y-3), (x+13, y-15), (x-15, y-19), (x-15, y-6)]; b = [(x-15, y-19), (x+6, y-27), (x+13, y-15)]
    sign(s, [(a, PK, PKL, 1), (b, PK, PKL, 1), ([(x-15, y-13), (x+13, y-9)], CR, CR, 9), (curve([(x+1, y-26), (x-2, y-30), (x+2, y-33), (x+5, y-29), (x+1, y-26)], 4), GO, CR, 5)], PKK, [a, b])
def cake(t):
    W, H = 276, 284; s = L(W, H); gy = 268; x = 38
    if not t: rest(s, x, gy, PK, PKD, [[(x-20, gy+3), (x-20, gy-3), (x-8, gy-3), (x-8, gy+3)], [(x+1, gy+3), (x+1, gy-4), (x+11, gy-4)]], slicesign); return s
    cx = 162; pool(s, cx-8, gy, 104, 13, PK, PKD); pool(s, x, gy, 26, 5, PK, PKD); IC = ('#3e1040', '#8a1c68', '#e23c8c', '#ff7ab4', '#ffb4d6', '#fff0f4')
    def candle(X, Y, h, w=4):
        skin(s, lambda m: m.rect(int(X-w), int(Y-h), 2*w, h+3, K), IN, band=0); [s.line([(X-w+1, Y-h+q+3), (X+w-2, Y-h+q)], IN[5]) for q in range(4, h, 7)]; f = L(W, H); f.limb(curve([(X, Y-h-2), (X-2, Y-h-8), (X+2, Y-h-14), (X, Y-h-20)], 8), w*.95, .6, K); s.add(lit(f, HOTR, at=(-.3, .6), band=.05, stars=0).outline(HOTR[0])); glow(s, X, Y-h-9, 13, GOD, .6)
    tiers = ((258, 80, 62), (196, 60, 50), (146, 42, 42), (104, 25, 30))
    for i, (y, w, h) in enumerate(tiers):
        for d in (-1, 1): candle(cx+d*(w-7), y-h+2, 20-i*2)          # every ledge has its towers
        y0 = y-h; skin(s, lambda m: (m.rect(cx-w, y0, 2*w, h-5, K), m.ell(cx, y-5, w, 6, K)), VR, band=.2, gap=13, wide=30, dim=.12, stars=.016)
        for q in range(-w+10, w-6, 15):                        # windows, or fork holes
            if abs(q) > 14 and i in (0, 2): s.poly(Pc([(cx+q-3, y-13), (cx+q-3, y-22), (cx+q, y-26), (cx+q+3, y-22), (cx+q+3, y-13)], 4), N0); (q//15+i) % 2 == 0 and s.rect(cx+q-2, y-22, 4, 8, GO) or None
        m = L(W, H); m.ell(cx, y0, w+3, 7, K)                    # icing, still running
        for k, q in enumerate(range(-w+2, w, 9)): m.limb([(cx+q+3, y0+2), (cx+q+3, y0+8+(k*7+i*5) % 13)], 4.4, 3.2, K)
        s.add(lit(m, IC, band=.06, dim=.06, stars=0, wide=10).outline(N0))
    candle(cx, 74, 16, 5)
    # where the slice was: it goes back further than a cake does
    p = [(cx-15, 262), (cx-15, 212), (cx, 206), (cx+15, 212), (cx+15, 262)]
    for k, c in ((0, N0), (1, PKK), (2, N0), (4, PKD), (5, N0), (7, GOD), (8, N0)): s.poly([(cx-15+k, 262-k*1.4), (cx-15+k, 212+k*1.4), (cx, 205+k*1.5), (cx+15-k, 212+k*1.4), (cx+15-k, 262-k*1.4)], c)
    eclipse(s, cx, 232, 6, 1); [half(s, cx+d*20, 172, 7) for d in (-1, 1)]
    for d in (-1, 1): lmb(s, [(cx+d*74, 226), (cx+d*98, 214), (cx+d*100, 186), (cx+d*84, 168)] if d > 0 else [(cx-74, 226), (cx-96, 232), (cx-108, 250), (cx-98, 262)], 8, 4, VR, band=.14, gap=6); X, Y = ((cx+84, 166) if d > 0 else (cx-97, 262)); [lmb(s, [(X, Y), (X+k, Y+(-7 if d > 0 else 2)), (X+k*1.3, Y+(-12 if d > 0 else 5))], 2.8, 1.4, VR, band=0) for k in (-6, 0, 6)]
    slicesign(s, x, gy-3); return s
# ------------------------------------------------ the gobstopper: lick it for a hundred years and see what it's been wrapped around
def popsign(s, x, y):
    sp = [(x+math.cos(a*.5)*(12-a*.42), y-24+math.sin(a*.5)*(12-a*.42)) for a in range(0, 27)]; r = [(x+math.cos(a/16*6.283)*12, y-24+math.sin(a/16*6.283)*12) for a in range(17)]; sign(s, [([(x, y-11), (x, y+1)], CR, CR, 9), (r, PK, PKL, 4), (sp, GR, CR, 6)], PKK, [r])
def gobstopper(t):
    W, H = 306, 268; s = L(W, H); gy = 252; x = 36
    if not t: rest(s, x, gy, GR, GRD, [[(x+math.cos(a)*18, gy+math.sin(a)*3) for a in (0, 1, 2, 3, 4)]], popsign); return s
    cx, cy = 166, 126; pool(s, cx-6, gy, 106, 12, GR, GRD); pool(s, x, gy, 26, 5, GR, GRD)
    def moon(a): X, Y = cx+math.cos(a)*118, cy+math.sin(a)*30-math.cos(a)*22; return X, Y, 9+4*math.sin(a)
    def moons(front):
        for i in range(9):
            a = i/9*6.283+.12; X, Y, r = moon(a)
            if (math.sin(a) > 0) == front: skin(s, lambda m: m.ell(X, Y, r, r, K), (MG, GRR, EM, IN)[i % 4], band=.3, gap=5, wide=r); s.ell(X-r*.35, Y-r*.4, 1.4, 1.2, CR); i in (1, 3) and half(s, X, Y+1, max(3, round(r*.45)))
    s.ring(cx, cy, 116, 34, VR[2], 180, 360, 1, 4); moons(False)
    lmb(s, [(cx+4, 180), (cx-2, 214), (cx+2, 250)], 6, 6.6, (N0, '#2a1c5c', '#5a38a8', '#a878ff', '#e0ccff', '#ffffff'), band=0); [s.line([(cx-6, y+4), (cx+6, y)], PK, 2) for y in range(196, 246, 11)]
    R0 = 80; skin(s, lambda m: m.ell(cx, cy, R0, R0-2, K), VR, band=.34, gap=17, wide=62, swirl=cx, dim=.06, stars=.012); [half(s, X, Y, r) for X, Y, r in ((cx-50, cy+40, 8), (cx+20, cy+62, 7), (cx-58, cy-18, 6))]
    # it has been licked open on one side: skin under skin under skin
    ox, oy = cx+12, cy-10
    for i, (r, rp) in enumerate(((58, MG), (50, VR), (43, GRR), (35, VR), (28, EM), (21, MG))):
        j = [(ox+i*1.5+math.cos(q/40*6.283)*r, oy+i*.8+math.sin(q/40*6.283)*r*.95) for q in range(40)]; s.poly(j, N0); m = L(W, H); m.poly([(X+(ox+i*1.5-X)*.03, Y+(oy-Y)*.03) for X, Y in j], K); s.add(lit(m, rp, at=(.6, .65), band=.1, gap=6, wide=9, stars=0, dim=.05))
    X, Y = ox+9, oy+4; s.ell(X, Y, 17, 16, N0); [s.px(X+math.cos(q*2.4)*q*.5, Y+math.sin(q*2.4)*q*.48, (CR, GO, PKL)[q % 3]) for q in range(8, 30)]; eclipse(s, X, Y, 10, 1)
    s.ring(cx, cy, 116, 34, VR[4], 8, 172, 1, 4) if 0 else None; moons(True); popsign(s, x, gy-3); return s
# ------------------------------------------------ the ladle: it stirs the puddle and the puddle remembers being a sea
def bowlsign(s, x, y):
    b = [(x-16, y-15)] + curve([(x-16, y-15), (x-12, y-5), (x-5, y-1), (x+5, y-1), (x+12, y-5), (x+16, y-15)], 5) + [(x-16, y-15)]; sign(s, [(b, EM[3], CR, 6), ([(x-10, y-10), (x-4, y-7), (x+3, y-10), (x+9, y-7)], PK, PKL, 9)] + [(curve([(x+q, y-18), (x+q-3, y-22), (x+q+3, y-27), (x+q, y-32)], 5), CY, CR, 7) for q in (-7, 1, 9)], EM[1], [b])
def ladle(t):
    W, H = 288, 288; s = L(W, H); gy = 272; x = 38; O3, O2 = EM[3], EM[2]
    if not t: rest(s, x, gy, O3, O2, [[(x-22, gy+1), (x-8, gy-3), (x+4, gy+2), (x+4, gy-2), (x+10, gy-3)]], bowlsign); return s
    cx = 184; lx, ly = 78, 196; pool(s, cx-20, gy-6, 112, 18, O3, O2); pool(s, x, gy, 26, 5, O3, O2); [s.ring(lx+10, gy-6, r, r*.18, c, 0, 360, 1, 5) for r, c in ((30, O3), (46, O2), (64, O2))]
    # cloak: poured, not worn
    shp(s, [(cx-12, 92), (cx-44, 116), (cx-52, 160), (cx-58, 216), (cx-74, 262), (cx-44, 268), (cx-20, 262), (cx+14, 270), (cx+44, 262), (cx+82, 266), (cx+60, 216), (cx+52, 160), (cx+46, 118), (cx+14, 92)], VR, band=.27, gap=15, wide=44, dim=.1, stars=.014, under=(lx, 236, 90), uc=('#4a1830', EM[2]))
    for d, q in ((-1, [(cx-20, 128), (cx-28, 180), (cx-44, 240)]), (1, [(cx+18, 126), (cx+26, 184), (cx+34, 244)]), (0, [(cx, 130), (cx-2, 190), (cx-8, 250)])): s.line(curve(q, 12), N0, 2)
    [half(s, X, Y, r) for X, Y, r in ((cx+22, 160, 7), (cx-14, 200, 8), (cx+36, 220, 7))]
    # the hood curls over like steam off a bowl, and there's weather in it
    shp(s, [(cx-34, 112), (cx-44, 80), (cx-36, 48), (cx-14, 30), (cx+2, 12), (cx+24, 6), (cx+42, 18), (cx+34, 32), (cx+24, 26), (cx+22, 40), (cx+38, 62), (cx+42, 92), (cx+32, 114), (cx, 126)], VR, 10, band=.26, gap=11, wide=26, dim=.02)
    f = Pc([(cx-8, 48), (cx-28, 62), (cx-32, 88), (cx-20, 108), (cx-2, 112), (cx+14, 104), (cx+20, 82), (cx+10, 58)], 9); s.poly(f, N0); s.line(f, VR[3]); s.line(f[8:34], O3); [s.ring(cx-6, 82, r, r*1.05, c, a, a+230, 1, 5) for r, c, a in ((19, '#571838', 40), (13, O2, 160))]; eclipse(s, cx-6, 82, 8, 1)
    # the ladle, taller than the street
    top = (62, 40); P1 = curve([(lx, ly+28), (76, 160), (70, 96), top, (70, 24), (82, 26)], 14); m = L(W, H); m.limb(P1, 4, 3, K); s.add(lit(m, EM, band=0, stars=0).outline(N0)); glow(s, lx+4, ly+34, 34, O2, .7)
    skin(s, lambda m: (m.ell(lx+6, ly+34, 24, 18, K),), EM, band=.12, gap=7); s.ell(lx+6, ly+25, 23, 8, N0); s.ell(lx+6, ly+26, 21, 6.4, EM[3]); s.ell(lx+6, ly+27, 17, 4.6, EM[4]); eclipse(s, lx+6, ly+24, 6, .8); [s.line(curve([(lx+6+q, ly+18), (lx+2+q, ly+8), (lx+9+q, ly-4), (lx+4+q, ly-15)], 9), c) for q, c in ((-10, CYD), (0, CY), (11, CYD))]
    for a, h in (([(cx-34, 124), (cx-64, 148), (cx-82, 134), (76, 126)], (75, 126)), ([(cx-36, 146), (cx-62, 184), (cx-80, 178), (82, 168)], (82, 168))): lmb(s, a, 13, 5, VR, band=.18, gap=8); [lmb(s, [(h[0]+7, h[1]+k), (h[0]-2, h[1]+k-1), (h[0]-6, h[1]+k+2)], 2.6, 1.8, VR, band=0) for k in (-5, 0, 5)]
    bowlsign(s, x, gy-3); return s
ALL = dict(menu=menu, waiter=waiter, cake=cake, gobstopper=gobstopper, ladle=ladle)
if __name__ == '__main__':
    for n in sys.argv[1:] or ALL: ALL[n](False).im.save(f'{OUT}{n}-rest.png'); ALL[n](True).im.save(f'{OUT}{n}-rise.png')
