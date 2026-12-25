"""TASTE (dungeon 4). One rule: everything here offers you something. The light is the lure, and the dark behind it is hungry. The attack is when you find out."""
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
def lurk(f):                                                # something sweet is floating over a puddle. the puddle is a hand
    s = L(66, 70); b = int(f == 'idle1'); t = f == 'tell'; cx, cy = 33, 58; g = L(66, 70)
    g.ell(cx, cy, 25, 7, PKK); g.ell(cx, cy, 23, 6, INK); g.ring(cx, cy, 25, 7, PK); g.ring(cx, cy, 25, 7, PKL, 200, 260); g.ring(cx, cy, 28, 9, PKD, dash=3); s.add(g)
    lx, ly = cx, (30 if t else 38) + b * 2
    for i in range(5): q = 9 - i * 2 + (i + b) % 2; s.rect(cx-q//2, cy-3+i*2, q, 1, (GO, CR, GO, GOD, GOD)[i])       # the light lying in the water
    m = L(66, 70)
    if t:                                                    # it closes
        m.poly([(cx-15, cy+3), (cx-17, 46), (cx-12, 38), (cx+12, 38), (cx+17, 46), (cx+15, cy+3)], IN2); m.ell(cx, 43, 14, 8, IN2)
        for q, ln, w in ((-17, 9, 2.6), (-9, 2, 2.6), (0, 0, 2.8), (9, 2, 2.6), (17, 10, 2.6)): f_ = L(66, 70); f_.limb([(cx+q*.8, 42), (cx+q*1.38, 23+ln), (cx+q*1.22, 11+ln), (cx+q*.86, 5+ln)], w, .8, IN2 if q <= 0 else INK); f_.ell(cx+q*1.38, 23+ln, 3, 2.4, PLUM); f_.rim(PKD, -1, -1); f_.outline(K); m.add(f_)
        m.rim(PKD, -1, -1); m.rim(VIO, -1, 0, lambda x, y: y > 20); m.outline(K); m.fade(50, 64, 0); m.halo(PKK, 3, .7); s.add(m)
        for d in (-1, 1): s.poly([(cx+d*3, 46), (cx+d*11, 43), (cx+d*10, 48), (cx+d*5, 49)], PK); s.rect(cx+d*7, 45, 2, 2, CR)
    else:                                                    # only fingertips, if you're looking
        for q in (-19, -11, 12, 20): m.limb([(cx+q, cy+1), (cx+q*.98, cy-5-(b if q > 0 else 0))], 2.2, 1, IN2)
        m.rim(PKD, -1, -1); m.outline(K); m.fade(cy, cy+5); s.add(m); [s.rect(cx+q, cy-1, 3, 1, PK) for q in (-9, 7)]
    s.ell(lx, ly, 5, 5, K); s.ell(lx, ly, 4, 4, GO); s.ell(lx-1, ly-1, 2, 2, CR); [s.poly([(lx+d*5, ly), (lx+d*9, ly-3), (lx+d*9, ly+3)], GO) for d in (-1, 1)]; glow(s, lx, ly, 13 if not t else 9, GOD, .7); s.star(lx+(6 if b else -6), ly-7, CR, 1, '#ffffff'); return s
def cat(f):                                                 # the neon was never the cat. the cat is what the neon is keeping in
    s = L(130, 68); b = int(f == 'idle1'); t = f == 'tell'; o = 0
    def shape(B, T, legs, hx, hy, body=IN2, back=PLUM):
        n = L(130, 68); n.limb(T, 2, 1.1, body); [n.limb(p, 3.4, 1.5, INK if i % 2 else body) for i, p in enumerate(legs)]; n.limb(B, 7, 6.4, body); back and n.limb([(x-1, y-3) for x, y in B[:4]], 3, 2, back); n.limb([B[-1], (hx, hy)], 5.5, 5, body)
        n.poly([(hx-9, hy-3), (hx-8, hy-14), (hx-3, hy-8), (hx+4, hy-8), (hx+9, hy-14), (hx+9, hy-3), (hx+10, hy+2), (hx+5, hy+8), (hx-5, hy+8), (hx-9, hy+2)], INK); return n
    y = 9 + b; B = [(18, 27+y), (27, 23+y), (36, 25+y), (45, 23+y), (52, 20+y)]; hx, hy = 60, 15+y; T = [(18, 26+y), (10, 23+y), (6, 13+y), (10, 4+y), (17, 4+y)]; legs = [((20, 30+y), (15, 48), (17, 62)), ((26, 31+y), (24, 49), (26, 62)), ((47, 29+y), (47, 49), (46, 62)), ((51, 27+y), (54, 48), (53, 62))]
    lit = f != 'idle0' and not t
    if not t:
        n = shape(B, T, legs, hx, hy); n.fade(54, 67, b); n.outline(K); n.halo(PKK if lit else PKK, 4 if lit else 2, .9); s.add(n)
    up = lambda P, d: [(x, q+d) for x, q in P]; a, a2 = (PK, CY) if not t else ('#d0246e', '#2f9ab8')
    H = [(hx-8, hy-2), (hx-8, hy-13), (hx-3, hy-8), (hx+4, hy-8), (hx+8, hy-13), (hx+8, hy-2), (hx+9, hy+2), (hx+4, hy+7), (hx-4, hy+7), (hx-8, hy+2), (hx-8, hy-2)]; on = not t
    for P in (T, up(B, -7), [(B[-1][0], B[-1][1]-7), (hx-8, hy-1)], legs[0], legs[2], up(B[1:4], 6)): s.line(P, a); on and [s.px(x, q, CR) for x, q in P]
    s.line(H, a2); on and [s.px(x, q, CR) for x, q in H]; s.rect(T[-1][0], T[-1][1]-1, 4, 3, GOD); s.star(T[-1][0]+7, T[-1][1], GO, 1 + lit, CR)
    if not t:
        for d in (-1, 1): s.rect(hx+d*4-1-(d < 0), hy-2, 3, 3, GO); s.rect(hx+d*4-(d < 0), hy-2, 1, 3, K)
        s.line([(hx-3, hy+4), (hx, hy+3), (hx+3, hy+4)], CY); s.star(B[2][0]+2, B[2][1]-8, GO, 1 + b, CR)
    else:                                                    # it slips out and leaves its lights standing there
        [s.star(x, q, GO, r, CR) for x, q, r in ((54, 18, 2), (47, 42, 1), (31, 24, 1))]
        B = [(61, 38), (71, 30), (83, 27), (93, 28), (101, 31)]; hx, hy = 112, 26; T = [(61, 38), (55, 44), (47, 45), (41, 39)]; legs = [((64, 41), (57, 50), (48, 55)), ((69, 40), (65, 52), (56, 60)), ((99, 38), (109, 47), (122, 47)), ((94, 39), (100, 51), (113, 57))]
        n = shape(B, T, legs, hx, hy, INK, None); n.ell(98, 35, 9, 9, INK); n.limb([(98, 38), (106, 45)], 5, 3, INK); n.rim(PK, 0, -1); n.rim(VIO, -1, 0); n.line([(93, 41), (98, 44), (104, 42)], VIO); n.outline(K)
        for yy in range(68):
            for x in range(75):
                if BAYER[yy % 4][x % 4] < (73 - x) * .7: n.im.putpixel((x, yy), (0, 0, 0, 0))
        n.halo(PKK, 3, .7); s.add(n)
        for d in (-1, 1): s.poly([(hx+d*2, hy+1), (hx+d*8, hy-4), (hx+d*7, hy+1), (hx+d*4, hy+3)], GO); s.rect(hx+d*5, hy-2, 1, 3, CR)
        for px, py in ((122, 47), (113, 57)): [s.line([(px+1, py-2+q), (px+5, py-1+q*1.6)], CR) for q in (0, 2, 4)]
    return s
def vend(f):                                                # the last machine on a dead street. the front is lovely. the front is a door
    s = L(150, 122); b = int(f == 'idle1'); t = f == 'tell'; x0, y0 = 50, 24; W, HH = 52, 80; cs = (PK, GO, GR, CY, '#ff8a3a', PKL)
    p = L(150, 122); p.ell(76, 107, 42, 8, INK); [p.limb([(76+q*12, 102), (76+q*24, 106), (76+q*(31+(i+b) % 2*4), 111+(i % 2)*3)], 4, 1, INK) for i, q in enumerate((-1.4, -.6, .5, 1.5))]; p.halo(PKK if t else CYD, 3, .6); p.fade(107, 121, b); s.add(p)
    n = L(150, 122); n.rect(x0, y0, W, HH, PLUM); n.rect(x0, y0, 4, HH, VIO); n.rect(x0+W-8, y0, 8, HH, IN2); n.rect(x0, y0, W, 2, LIL); n.rect(x0, y0+HH-4, W, 4, INK); n.outline(K); s.add(n)
    a = L(150, 122)
    for i in range(-30, 30):
        for j in range(9 if (i // 7) % 3 else 6): a.px(x0+W/2+i, y0-5+j, (CR if j < 4 else '#cdbfa2') if (i // 7) % 2 else ('#2f8a94' if j < 4 else '#1c5a6a'))
    a.outline(K); s.add(a); c = PK if not t else GO; sg = L(150, 122); sg.rect(x0+11, y0-19, 30, 12, INK); sg.outline(K); sg.halo(PKK, 4, .8); s.add(sg); s.line([(x0+11, y0-19), (x0+40, y0-19), (x0+40, y0-8), (x0+11, y0-8), (x0+11, y0-19)], c)
    if not t: [bottle(s, x0+17+i*6, y0-11, cs[(i+b) % 6]) for i in range(4)]
    else: s.ell(x0+26, y0-13, 10, 3, GO); s.ell(x0+26, y0-13, 5, 3, CR); s.rect(x0+25, y0-16, 3, 7, K)       # the sign was an eye
    wx, wy, ww, wh = x0+6, y0+10, 32, 48
    def shelves(q, ox, oy, w, dim=False):
        q.rect(ox, oy, w, wh, '#1a5a78'); q.rect(ox, oy, w, 2, CR); q.rect(ox, oy+2, w, 2, CY); n = 5 if w > 26 else 3
        for r in range(4):
            q.rect(ox, oy+15+r*11-1, w, 1, '#0c2c44'); [q.rect(ox+2+i*6, oy+7+r*11, 4, 7, cs[(i*2+r*3) % 6]) or q.rect(ox+3+i*6, oy+5+r*11, 2, 2, cs[(i*2+r*3) % 6]) or q.px(ox+2+i*6, oy+8+r*11, CR) or ((i+r) % 2 and q.rect(ox+2+i*6, oy+10+r*11, 4, 2, CR)) for i in range(n)]
    s.rect(x0+42, y0+14, 6, 12, INK); [s.px(x0+43+(i % 2)*3, y0+16+(i//2)*3, (GR, GO)[i % 2] if (i+b) % 3 else PK) for i in range(6)]; s.rect(x0+42, y0+32, 6, 1, GO); s.rect(x0+42, y0+38, 6, 7, INK); s.star(x0+45, y0+41, GO, 1, CR)
    if not t:
        s.rect(wx-1, wy-1, ww+2, wh+2, K); shelves(s, wx, wy, ww)
        for d in (0, 1): s.rect(wx+9+d*9, wy+24, 5, 4, K); s.rect(wx+10+d*9+b, wy+25, 2, 2, GO)            # two of them aren't bottles
        s.rect(x0+6, y0+64, 32, 9, K); s.rect(x0+7, y0+65, 30, 7, INK); s.rect(x0+7, y0+70, 30, 1, PK if b else PKD); s.rect(x0+18, y0+65, 8, 1, GO)
        for y in range(104, 119):
            for x in range(34, 118):
                if BAYER[y % 4][x % 4] < 9 - (y-104)*.6 - abs(x-72)*.17: s.px(x, y, (CYD, PKD)[(x // 9) % 3 == 0])
    else:                                                    # open: it goes back much further than a machine should
        s.rect(wx-2, wy-3, ww+5, 70, K); [s.rect(wx-2+i*3, wy-3+i*4, ww+5-i*6, 70-i*8, c) for i, c in ((1, PKK), (2, '#2c0c24'), (3, K))]
        for i, (x, y, r) in enumerate(((10, 14, 3), (22, 12, 3), (6, 27, 2), (27, 26, 2), (12, 39, 2), (23, 38, 3))):
            for d in (-1, 1): s.rect(wx+x+d*r-1, wy+y, 2, max(1, r-1), PK if i % 2 else PKD)
        q = L(150, 122); q.poly([(x0-1, y0+4), (x0-24, y0+11), (x0-24, y0+87), (x0-1, y0+78)], PLUM); q.outline(K); s.add(q)                 # the lovely front, swung out on its hinge
        for x in range(18):
            sh = round((19-x) * .3); [s.px(x0-21+x, y0+14+sh-6+y, c) for y in range(52) for c in [('#1a5a78', CR, CY)[1 if y < 2 else 2 if y < 4 else 0]]]
            for r in range(4):
                if x % 6 not in (0, 5): [s.px(x0-21+x, y0+13+sh+r*12+y, cs[(x//6*2+r*3) % 6] if y != 3 else CR) for y in range(7)]
        for i, (P, c) in enumerate(((((73, 63), (96, 53), (116, 56), (124, 44)), GR), (((72, 77), (98, 77), (124, 84), (137, 72)), GO), (((72, 86), (86, 99), (100, 108), (113, 102)), PK))):      # and it's still offering
            m = L(150, 122); m.limb(P, 3.6, 2.2, INK); m.rim(VIO, 0, -1); m.outline(K)
            for yy in range(122):                            # they come out of the dark, they don't start at its edge
                for x in range(66, 86):
                    if BAYER[yy % 4][x % 4] >= (x - 68) * 1.1: m.im.putpixel((x, yy), (0, 0, 0, 0))
            s.add(m); x, y = P[-1]; hand(s, x, y, -1, INK, VIO); bottle(s, x, y-10, c); glow(s, x, y-12, 11, {GR: '#2c6a3a', GO: GOD, PK: PKD}[c], .9)
        for d in (-1, 1): s.poly([(wx+15+d*2, wy+27), (wx+15+d*8, wy+22), (wx+15+d*8, wy+27), (wx+15+d*4, wy+29)], GO); s.rect(wx+15+d*6, wy+24, 1, 3, K)      # the big eyes stay in front of the arms
    return s
def dealer(f):                                              # the drawing Ashah kept, untouched, until he opens his coat
    old = Image.open(f'{OLD}dealer-{f}.png').convert('RGBA')
    if f != 'tell': return L(old.width, old.height).add(old)
    s = L(118, 72); ox, oy = 26, 8; n = L(118, 72); cx = ox+33; y = oy+8; cs = (PK, CY, GR, GO, '#ff8a3a', PKL)
    for d in (-1, 1):
        n.poly([(cx+d*4, y+11), (cx+d*16, y+15), (cx+d*36, y+17), (cx+d*52, y+13), (cx+d*49, y+28), (cx+d*51, y+42), (cx+d*44, y+53), (cx+d*30, y+50), (cx+d*18, y+54), (cx+d*4, y+53)], VIO if d < 0 else PLUM)
    n.outline(K); s.add(n); g = L(118, 72)
    for d in (-1, 1): g.poly([(cx, y+13), (cx+d*16, y+18), (cx+d*35, y+20), (cx+d*48, y+17), (cx+d*46, y+28), (cx+d*47, y+41), (cx+d*42, y+49), (cx+d*30, y+47), (cx+d*18, y+51), (cx, y+51)], K)
    for yy in range(72):
        for x in range(118):
            if g.on(x, yy) and BAYER[yy % 4][x % 4] < (yy-y-30) * .3: g.px(x, yy, PKK)
    s.add(g)
    for r in range(3):                                       # rows and rows of whatever you wanted
        for i in range(-6, 7):
            x, yy = cx+i*7+(r % 2)*3, y+23+r*11-(abs(i) > 5)*0
            if abs(x-cx) > 42 - r*2: continue
            yy -= (r == 2) * 2
            c = cs[(i*2+r*5) % 6]; s.line([(x, yy-4), (x, yy-2)], LIL); k = (i+r) % 3
            if k == 0: s.ell(x, yy+1, 2, 2, c); s.px(x-1, yy, '#ffffff')
            elif k == 1: s.star(x, yy+1, c, 2, CR)
            else: s.poly([(x-2, yy), (x+2, yy), (x, yy+4)], c); s.px(x-1, yy, CR)
    top = old.crop((0, 0, old.width, 25)); [top.putpixel((x, yy), (0, 0, 0, 0)) for yy in range(19, 25) for x in range(old.width) if x < 14 or x > 52 or 24 <= x <= 42 and yy > 22]; s.add(top, ox, oy)          # hat and face as they were
    for d in (-1, 1): hand(s, cx+d*51, y+15, -1, VIO, LIL); q = L(118, 72); s.ell(cx+d*51, y+1, 3, 3, PK if d < 0 else CY); s.px(cx+d*51-1, y, '#ffffff'); glow(s, cx+d*51, y+1, 8, PKD if d < 0 else CYD, .8)
    return s
if __name__ == '__main__':
    for n, fn in (('lurk', lurk), ('cat', cat), ('vend', vend), ('dealer', dealer)):
        for f in FR: fn(f).im.save(f'{OUT}{n}-{f}.png')
