"""TASTE (dungeon 4). The puddle lurker and the dealer are copied as they were. The cat is redrawn. The shopfront is now our own: the hunger lives in a vending machine."""
import os, sys, math, shutil
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE + '/../deities-r1')
from kit import *
OUT = HERE + '/taste/'; os.makedirs(OUT, exist_ok=True); FR = ('idle0', 'idle1', 'tell'); OLD = HERE + '/../../../dungeon/act2/art/taste/'
K, INK, IN2, PLUM, VIO, LIL = '#0a0714', '#120e1e', '#1f1930', '#33244c', '#523a7c', '#8a66c0'
PK, PKD, PKK, PKL = '#ff2f86', '#a81c60', '#541238', '#ff9cc8'; GO, GOD, CY, CYD, GR, CR = '#ffc650', '#b0702c', '#48e0e8', '#1e6a8c', '#86ee5c', '#fff0d4'
def tube(s, pts, c, cd, on=True, dead=()):                  # a bend of neon: hot core, coloured glass, a stain of light round it
    for i, (a, b) in enumerate(zip(pts, pts[1:])): s.line([a, b], cd if (not on or i in dead) else c)
    if on: [s.px(x, y, CR) for i, (x, y) in enumerate(pts) if i not in dead]
def cat(f):                                                 # a stray made of a dead shop's sign. it's only there where the glass is
    s = L(76, 58); b = int(f == 'idle1'); t = f == 'tell'; n = L(76, 58); on = f != 'idle0'
    if t:                                                   # low, wound up, about to go
        B = [(12, 33), (20, 27), (30, 27), (40, 32), (48, 33)]; hx, hy = 56, 33; legs = [((17, 36), (11, 43), (17, 51)), ((23, 37), (20, 45), (25, 51)), ((44, 37), (50, 44), (60, 50)), ((40, 38), (43, 46), (50, 51))]; T = [(12, 32), (6, 26), (6, 15), (12, 8), (18, 10)]
    else: B = [(16, 27+b), (24, 24+b), (32, 26+b), (41, 24+b), (47, 21+b)]; hx, hy = 55, 17+b; legs = [((18, 30), (14, 39), (16, 51)), ((23, 31), (22, 40), (24, 51)), ((42, 30), (42, 40), (41, 51)), ((46, 28), (48, 39), (47, 51))]; T = [(16, 26+b), (9, 23), (6, 14), (10+b, 6), (16+b, 6)]
    n.limb(T, 1.8, 1.1, IN2); [n.limb(p, 3, 1.4, INK if i % 2 else IN2) for i, p in enumerate(legs)]; n.limb(B, 6.5, 6, IN2); n.limb([(x-1, y-3) for x, y in B[:4]], 2.6, 2, PLUM); n.limb([B[-1], (hx, hy)], 5, 5, IN2)
    n.poly([(hx-8, hy-3), (hx-8, hy-13), (hx-3, hy-7), (hx+3, hy-7), (hx+8, hy-13), (hx+8, hy-3), (hx+9, hy+2), (hx+5, hy+7), (hx-5, hy+7), (hx-9, hy+2)], INK); n.poly([(hx-8, hy-3), (hx-8, hy-11), (hx-4, hy-6), (hx-5, hy+4)], IN2); n.fade(44, 56, b); n.outline(K)
    if on: n.halo(PKK, 2, .8)
    s.add(n); up = lambda P, d: [(x, y+d) for x, y in P]
    tube(s, T, PK, PKD, on); tube(s, up(B, -6), PK, PKD, on, () if t else (2,)); [tube(s, p, PK, PKD, on) for i, p in enumerate(legs) if i in (0, 2)]; tube(s, up(B[1:4], 5), PK, PKD, False)
    tube(s, [(B[-1][0], B[-1][1]-6), (hx-8, hy-1)], PK, PKD, on); tube(s, [(hx-14, hy+6), (hx-8, hy+3)], PK, PKD, on)
    H = [(hx-8, hy-2), (hx-8, hy-12), (hx-3, hy-7), (hx+3, hy-8), (hx+7, hy-13), (hx+8, hy-3), (hx+7, hy+1), (hx+3, hy+6), (hx-4, hy+6), (hx-8, hy+2), (hx-8, hy-2)]; tube(s, H, CY, CYD, on or b == 0)
    for d in (-1, 1): s.rect(hx+d*4-1-(d < 0), hy-2, 3, 2 if not t else 3, GO); s.rect(hx+d*4-(d < 0), hy-2, 1, 2 if not t else 3, K if not t else CR)
    if t: s.rect(hx-4, hy+2, 9, 4, K); [s.rect(hx-4+i*2, hy+2, 1, 2 + (i in (0, 4)), CR) for i in range(5)]; s.rect(hx-2, hy+5, 5, 1, PK)
    else: s.line([(hx-3, hy+3), (hx, hy+2), (hx+3, hy+3)], CY)
    x, y = T[-1]; s.rect(x, y-1, 4, 3, GOD); s.px(x+4, y-1, GO); s.px(x+4, y+1, GO)                                     # the tail ends in its own plug
    if on: s.star(x+7, y, GO, 2 if t else 1, CR); s.px(x+9, y-3, GO); s.px(x+6, y+4, PKL)
    gx, gy = B[2][0]+3, B[2][1]-7
    if not t: s.star(gx, gy, GO, 1 + b, CR)                    # the break in the glass spits
    return s
def vend(f):                                                # the last machine on a dead street. pick something. it already has
    s = L(74, 86); b = int(f == 'idle1'); t = f == 'tell'; x0, y0 = 16, 13; W, HH = 40, 58; n = L(74, 86)
    p = L(74, 86); p.ell(36, 77, 27, 5, INK); [p.limb([(36+q*8, 72), (36+q*14, 76), (36+q*(17+(i+b) % 2*3), 79+(i % 2)*2)], 3, 1, IN2) for i, q in enumerate((-1.4, -.6, .5, 1.5))]; p.fade(76, 86, b); s.add(p)          # it stands in its own shadow, and the shadow has feet
    n.rect(x0, y0, W, HH, PLUM); n.rect(x0, y0, 4, HH, VIO); n.rect(x0+W-7, y0, 7, HH, IN2); n.rect(x0, y0, W, 2, LIL); n.rect(x0, y0+HH-3, W, 3, INK)
    n.outline(K); s.add(n); a = L(74, 86)
    for i in range(-22, 22):                                 # one torn strip of awning: what's left of the shop
        for j in range(6 if (i // 6) % 3 else 4): a.px(x0+W/2+i, y0-3+j, (CR if j < 3 else '#cdbfa2') if (i // 6) % 2 else ('#2f8a94' if j < 3 else '#1c5a6a'))
    a.outline(K); s.add(a); sg = L(74, 86); sg.rect(x0+9, y0-12, 22, 8, INK); sg.outline(K); s.add(sg); s.rect(x0+9, y0-12, 22, 1, PK if not t else PKD); s.rect(x0+9, y0-5, 22, 1, PK if not t else PKD); s.rect(x0+9, y0-12, 1, 8, PK if not t else PKD); s.rect(x0+30, y0-12, 1, 8, PK if not t else PKD)
    [s.rect(x0+12+i*4, y0-9, 2, 3, (CR, PKL)[(i+b) % 2] if not t else PKK) for i in range(4)]
    wx, wy, ww, wh = x0+5, y0+6, 24, 32; s.rect(wx-1, wy-1, ww+2, wh+2, K); s.rect(wx, wy, ww, wh, '#1a5a78' if not t else '#0c0a1a')      # the window
    if not t: s.rect(wx, wy, ww, 2, CR); s.rect(wx, wy+2, ww, 2, CY)
    cs = (PK, GO, GR, CY, '#ff8a3a', PKL)
    for r in range(3):
        yy = wy + 12 + r * 10; s.rect(wx, yy, ww, 1, '#0c2c44')
        for i in range(4):
            c = cs[(i * 2 + r * 3) % 6]; X = wx + 2 + i * 6
            if t and r == 1 and i in (1, 2): continue
            s.rect(X, yy-6, 4, 6, c if not t else PLUM); s.rect(X+1, yy-8, 2, 2, c if not t else PLUM); s.px(X, yy-5, CR if not t else VIO); s.rect(X, yy-3, 4, 1, CR) if not t and i % 2 else None
    if not t:                                                # something is standing behind the bottles, and it's looking at you
        for d in (0, 1): s.rect(wx+7+d*7, wy+15, 3, 2, K); s.px(wx+8+d*7+b, wy+15, GO)
    else:
        for d in (-1, 1): s.poly([(wx+12+d*2, wy+16), (wx+12+d*8, wy+12), (wx+12+d*8, wy+17), (wx+12+d*4, wy+19)], GO); s.rect(wx+12+d*5, wy+15, 1, 3, K)
        s.line([(wx+3, wy+4), (wx+8, wy+9), (wx+5, wy+13)], VIO)
    s.rect(x0+31, y0+8, 5, 9, INK); [s.px(x0+32+(i % 2)*2, y0+9+(i//2)*2, (GR, GO)[i % 2] if (i+b) % 3 else PK) for i in range(6)]; s.rect(x0+32, y0+20, 3, 1, GO); s.rect(x0+32, y0+24, 3, 4, INK); s.px(x0+33, y0+25, GO)         # buttons, coin slot
    fx, fy = x0+5, y0+43; hgt = 12 if t else 8               # the slot is the mouth
    s.rect(fx-1, fy-1, 32, hgt+3, K); s.rect(fx, fy, 30, hgt+1, PKK if t else INK); [s.rect(fx+1+i*4, fy, 3, 3 + (i % 2), CR) for i in range(7)]; [s.rect(fx+3+i*4, fy+hgt-1-(i % 2), 2, 2+(i % 2), CR) for i in range(6)] if t else s.rect(fx, fy+7, 30, 2, PKD if not b else PK)
    if t:                                                    # the arm comes out with the thing you wanted in its hand
        m = L(74, 86); m.limb([(46, fy+5), (52, fy+14), (60, fy+11), (62, fy+3)], 3, 2, IN2); m.limb([(46, fy+4), (52, fy+12), (59, fy+9)], 1.2, .8, PLUM); [m.limb([(62, fy+3), (58+i*4, fy-1), (59+i*3.4, fy-6)], 1.2, .7, IN2) for i in range(3)]; m.outline(K); s.add(m); g = L(74, 86); g.rect(60, fy-14, 6, 9, GO); g.rect(61, fy-17, 4, 3, GO); g.rect(60, fy-11, 6, 2, CR); g.halo(GOD, 4, .8); s.add(g); s.star(63, fy-19, GO, 2, CR)
    if not t:                                                # the only light on the street
        for y in range(73, 82):
            for x in range(6, 60):
                if BAYER[y % 4][x % 4] < 5 - (y-73)*.5 and abs(x-32) < 14 + (y-73)*1.4: s.px(x, y, CYD)
    return s
if __name__ == '__main__':
    for n, fn in (('cat', cat), ('vend', vend)):
        for f in FR: fn(f).im.save(f'{OUT}{n}-{f}.png')
    for n in ('lurk', 'dealer'):
        for f in FR: shutil.copy(f'{OLD}{n}-{f}.png', f'{OUT}{n}-{f}.png')
