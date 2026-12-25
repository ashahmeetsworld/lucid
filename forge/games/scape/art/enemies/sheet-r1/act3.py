"""EGO (dungeon 7) and MEMORY (dungeon 8), developed from Ashah's comments. The archer is locked and copied as it is. Everything in Ego now speaks the archer's language: night for a body, starlight for the joints."""
import os, sys, math
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE + '/../deities-r1')
from kit import *
import ego as E, memory as M
from ego import N0, N1, N2, N3, N4, CY, CD, WH, M0, M1, M2, M3, M4, G0, G1, G2, G3, G4, frame, glass, better_boy
K = '#07071a'; NK = '#0a0a2c'
def night(s, m, b, seed=3, k=23):                           # look into the cloth and it is sky
    for y in range(s.h):
        for x in range(s.w):
            if m.on(x, y) and ((x * 73856093) ^ (y * 19349663) ^ (seed * 83492791)) % 997 < 420 // k: s.px(x, y, (CY, N4, WH, N3)[(x * 7 + y * 3 + b) % 4])
def starline(s, P, c=N3, b=0):
    s.line(P, c); [s.star(x, y, CY, 1 + (i + b) % 2, WH) for i, (x, y) in enumerate(P)]
# ---------------------------------------------------------------- EGO · boss: the judge
def judge(f):                                               # the scales are not in her hands, they are her halo. she already knows what you weigh
    s = L(170, 214); b = int(f == 'idle1'); t = f == 'tell'; cx = 85; y = 76 + b; n = L(170, 214)
    # hair: the whole night coming off her head
    h = L(170, 214)
    for d in (-1, 1):
        for i, (ox, ln, sw, r, c) in enumerate(((6, 92, 40, 8, NK), (8, 74, 46, 7, N0), (4, 104, 26, 8, N0), (9, 54, 44, 5, N1), (3, 84, 17, 5, N1))):
            h.limb([(cx + d * (ox + sw * (q / 10) ** .75 + math.sin(q * .95 + i * 1.4 + b * .8 + (d > 0)) * 3), y + 2 + ln * q / 10 - (10 * (q / 10) ** 2 if t else 0)) for q in range(11)], r, .8, c)
    h.rim(N2, -1, 0, lambda x, q: x < cx); h.outline(K); s.add(h); night(s, h, b, 5, 17)
    # the beam and pans behind her head
    k = 9 if t else 2 * b - 1; by = y - 8; HW = 58; L0, R0 = (cx - HW, by - k), (cx + HW, by + k)
    s.line([L0, (cx, by - 3), R0], K, 6); s.line([L0, (cx, by - 3), R0], N4, 3); s.line([L0, (cx, by - 3), R0], CY); s.ring(cx, y + 4, 21, 22, N3, 180, 360); s.ring(cx, y + 4, 23, 24, CY, 180, 360, dash=3)
    for d, (px, py) in ((-1, L0), (1, R0)):
        dr = 34; [s.line([(px, py), (px + q, py + dr)], CD) for q in (-13, 13)]; s.star(px, py, CY, 3, WH); q = L(170, 214); q.poly([(px-16, py+dr), (px+16, py+dr), (px+10, py+dr+7), (px, py+dr+10), (px-10, py+dr+7)], N1); q.poly([(px-16, py+dr), (px-2, py+dr), (px-6, py+dr+8), (px-10, py+dr+7)], N3); q.outline(K); s.add(q); s.rect(px-16, py+dr, 33, 1, CY)
        if d < 0: q = L(170, 214); better_boy(q, px-8, round(py+dr)-14, t, N3); q.halo(CD, 2, .7); s.add(q)                # you
        else: s.ell(px, py+dr-9, 5, 5, CY); s.ell(px, py+dr-9, 3, 3, WH); s.star(px, py+dr-9, CY, 10 if t else 7 + b, WH)       # what you could have been
    # the gown
    n.poly([(cx-12, y+46), (cx+12, y+46), (cx+20, y+78), (cx+40, 212), (cx-40, 212), (cx-20, y+78)], N0); n.poly([(cx-12, y+46), (cx-4, y+46), (cx-10, y+80), (cx-22, 212), (cx-40, 212), (cx-20, y+78)], N1); n.poly([(cx-12, y+48), (cx-9, y+48), (cx-16, y+80), (cx-32, 212), (cx-40, 212), (cx-20, y+78)], N2)
    for q in (-3, 5, 11): n.line([(cx+q, y+52), (cx+q*3, 212)], K)
    n.poly([(cx-22, y+24), (cx-8, y+19), (cx+8, y+19), (cx+22, y+24), (cx+13, y+38), (cx+12, y+48), (cx-12, y+48), (cx-13, y+38)], N1); n.poly([(cx-22, y+24), (cx-8, y+19), (cx-2, y+20), (cx-6, y+48), (cx-12, y+48), (cx-13, y+38)], N2); n.rect(cx-4, y+13, 9, 8, N1)
    n.rim(N4, -1, 0, lambda x, q: x < cx - 6); n.fade(182, 216, b); n.outline(K); s.add(n); night(s, n, b, 11, 13)
    # shoulders: two broken crescents of light
    for d in (-1, 1): q = L(170, 214); q.poly([(cx+d*8, y+21), (cx+d*22, y+17), (cx+d*33, y+22), (cx+d*30, y+29), (cx+d*20, y+25), (cx+d*10, y+27)], N3 if d < 0 else N2); q.rim(N4, 0, -1); q.outline(K); s.add(q)
    # face: nothing under the blindfold but dark
    n = L(170, 214); n.poly([(cx-13, y+6), (cx-9, y-6), (cx, y-11), (cx+9, y-6), (cx+13, y+6), (cx+12, y+19), (cx+7, y+24), (cx-7, y+24), (cx-12, y+19)], N2); n.poly([(cx+2, y-10), (cx+9, y-6), (cx+13, y+6), (cx+12, y+19), (cx+8, y+22), (cx+9, y+4)], N1); n.rim(N4, -1, -1, lambda x, q: x < cx); n.outline(K); s.add(n)
    s.poly([(cx-8, y+2), (cx-4, y-3), (cx+4, y-3), (cx+8, y+2), (cx+7, y+14), (cx+1, y+21), (cx-1, y+21), (cx-7, y+14)], K)
    if not t:
        s.poly([(cx-10, y+3), (cx+10, y+3), (cx+10, y+8), (cx-10, y+8)], CY); s.rect(cx-10, y+4, 17, 2, WH); s.line([(cx+10, y+6), (cx+20, y+11+b), (cx+29, y+7-b)], CY, 2); s.line([(cx+10, y+7), (cx+18, y+17), (cx+25, y+21+b)], CD, 2)
        s.rect(cx-2, y+14, 4, 1, N3)
    else:                                                    # she takes it off
        for d in (-1, 1): s.poly([(cx+d*2, y+6), (cx+d*7, y+3), (cx+d*7, y+7), (cx+d*4, y+8)], WH); s.star(cx+d*5, y+5, CY, 4, WH)
        s.line([(cx+12, y+10), (cx+24, y+22), (cx+30, y+36), (cx+42, y+42)], CY, 2); s.line([(cx+12, y+10), (cx+22, y+22)], WH)
    # the sword
    a = L(170, 214)
    if t:
        a.limb([(cx-24, y+26), (cx-34, y+14), (cx-22, y-6), (cx-5, y-19)], 4.4, 2.2, N2); a.limb([(cx+24, y+26), (cx+34, y+14), (cx+22, y-6), (cx+5, y-19)], 4.4, 2.2, N1); a.rim(N4, -1, 0); a.outline(K); s.add(a); gy = y - 23; s.line([(cx, gy), (cx, 5)], K, 9); s.line([(cx, gy), (cx, 5)], CY, 5); s.line([(cx, gy), (cx, 5)], WH, 3); s.line([(cx-11, gy), (cx+11, gy)], K, 5); s.line([(cx-10, gy), (cx+10, gy)], N4, 3); s.star(cx, gy, CY, 5, WH); s.star(cx, 5, CY, 5, WH)
    else:
        gy = y + 52; s.line([(cx, gy), (cx, 200)], K, 9); s.line([(cx, gy), (cx, 198)], CY, 5); s.line([(cx, gy), (cx, 199)], WH, 3); s.line([(cx, gy-13), (cx, gy)], N4, 3); s.line([(cx-12, gy), (cx+12, gy)], K, 6); s.line([(cx-11, gy), (cx+11, gy)], N4, 3); s.star(cx, 200, CY, 5, WH)
        a.limb([(cx-25, y+26), (cx-29, y+42), (cx-4, gy-8)], 4.4, 2.4, N2); a.limb([(cx+25, y+26), (cx+29, y+42), (cx+4, gy-5)], 4.4, 2.4, N1); a.ell(cx-2, gy-9, 3, 3, N3); a.ell(cx+2, gy-5, 3, 3, N3); a.rim(N4, -1, -1); a.outline(K); s.add(a); [s.line([(cx-6+q, gy-11), (cx-7+q, gy-6)], (N4, WH)[i % 2]) or s.line([(cx+2+q, gy-8), (cx+1+q, gy-3)], (N3, N4)[i % 2]) for i, q in enumerate((0, 2, 4))]; s.line([(cx-9, gy-3), (cx+1, gy-2)], K); s.star(cx, gy-14, CY, 2, WH)
    starline(s, [(cx-20, y+24), (cx-6, y+36), (cx, y+30), (cx+6, y+36), (cx+20, y+24)], N3, b); return s
# ---------------------------------------------------------------- EGO · regular: the champion
def champion(f):                                            # a suit of armour nobody ever wore. starlight holds the pieces up
    s = L(104, 112); b = int(f == 'idle1'); t = f == 'tell'; cx = 48 - (3 if t else 0); y = 30 + b; o = 5 if t else 3 + b; g = L(104, 112)
    A0, A1, A2, A3 = '#141238', '#2b2874', '#5650b4', '#aaa4f0'
    sh, el, hd = ((cx-14, y+18), (cx-25, y+10), (cx-21, y-3)) if t else ((cx-15, y+20), (cx-23, y+30), (cx-19, y+41)); hip = [(cx-7, y+42), (cx+7, y+42)]; kn = [(cx-10, y+56), (cx+9, y+56)]; ft = [(cx-13, 105), (cx+12, 105)]
    for P in ([(cx, y+8), (cx, y+40)], [(cx, y+18), sh, el, hd], [(cx, y+18), (cx+15, y+20), (cx+22, y+31)], [(cx, y+40), hip[0], kn[0], ft[0]], [(cx, y+40), hip[1], kn[1], ft[1]]): g.line(P, CD, 3)
    v = L(104, 112); w = 6 if t else 2 * b; v.poly([(cx-12, y+14), (cx+13, y+14), (cx+19, y+44), (cx+27+w, 106), (cx+16+w, 101), (cx+8+w, 109), (cx-4+w, 102), (cx-14+w, 108), (cx-24+w, 101), (cx-18, y+44)], N0); v.poly([(cx-12, y+14), (cx-6, y+14), (cx-12, y+46), (cx-15+w, 106), (cx-24+w, 101), (cx-18, y+44)], N1); v.fade(84, 112, b); v.outline(K); s.add(v); night(s, v, b, 4, 10)
    g.halo(N3, 2 if not t else 4); s.add(g)
    for P in ([(cx, y+8), (cx, y+40)], [(cx, y+18), sh, el, hd], [(cx, y+18), (cx+15, y+20), (cx+22, y+31)], [(cx, y+40), hip[0], kn[0], ft[0]], [(cx, y+40), hip[1], kn[1], ft[1]]): s.line(P, CY)
    def piece(pts, lit, dk=None):
        n = L(104, 112); n.poly(pts, A2 if lit else A1); m = L(104, 112); dk and (m.poly(dk, A1 if lit else A0), m.clip(n), n.add(m)); n.rim(A3 if lit else A2, -1, -1); n.outline(K); s.add(n)
    for i in (1, 0):
        l = i == 0; (x, q), (X, Y) = kn[i], ft[i]; piece([(x-4, q-8), (x+4, q-9), (x+3, q-2), (x-3, q-1)], l); piece([(x, q+1+o), (x+4, q+5+o), (X+3, Y-6), (X-3, Y-6), (x-5, q+5+o)], l, [(x+1, q), (x+6, q), (X+6, Y), (X+1, Y)]); piece([(X-6, Y-2), (X+4, Y-2), (X+6, Y+2), (X-7, Y+2)], l)
    piece([(cx-8, y+37+o), (cx+8, y+37+o), (cx+11, y+43+o), (cx+4, y+45+o), (cx, y+42+o), (cx-4, y+45+o), (cx-11, y+43+o)], True, [(cx, y+30), (cx+20, y+30), (cx+20, y+60), (cx, y+60)])
    piece([(cx-14, y+14), (cx-5, y+12), (cx+5, y+12), (cx+14, y+14), (cx+11, y+25), (cx+4, y+30), (cx-4, y+30), (cx-11, y+25)], True, [(cx+2, y+10), (cx+20, y+10), (cx+20, y+40), (cx+3, y+40)])
    s.line([(cx-3, y+14), (cx+1, y+20), (cx-3, y+25), (cx+2, y+33)], CY); s.line([(cx+1, y+20), (cx+8, y+23)], CY); s.star(cx+1, y+20, CY, 2 + t, WH)       # cracked, and lit from in there
    for d, l in ((1, False), (-1, True)): x = (sh[0] if d < 0 else cx+15) + d*2; Y = sh[1] if d < 0 else y+20; piece([(x-6, Y+3-o), (x-6, Y-3-o), (x, Y-7-o), (x+6, Y-3-o), (x+6, Y+3-o)], l)
    piece([(el[0]-4, el[1]-2), (el[0]+3, el[1]-3), (hd[0]+3, (el[1]+hd[1])/2+1), (hd[0]-4, (el[1]+hd[1])/2+1)], True)
    # helm: a closed face, and a crest that is a comet
    hy = y - 2 - o; c = L(104, 112); [c.limb([(cx, hy-7), (cx+8+q, hy-11+q*.5), (cx+20+q+(4 if t else 0), hy-7+q*1.6+b*2)], 2.6-q*.4, .5, (WH, CY, CD)[q]) for q in (2, 1, 0)]; c.outline(K); s.add(c)
    piece([(cx-8, hy-3), (cx-4, hy-8), (cx+4, hy-8), (cx+8, hy-3), (cx+7, hy+7), (cx, hy+12), (cx-7, hy+7)], True, [(cx+1, hy-10), (cx+12, hy-10), (cx+12, hy+14), (cx+2, hy+14)]); s.poly([(cx-6, hy), (cx+6, hy), (cx+6, hy+2), (cx+1, hy+3), (cx+1, hy+9), (cx-1, hy+9), (cx-1, hy+3), (cx-6, hy+2)], K); [s.rect(cx+q, hy+1, 3, 1 + t, CY if not t else WH) for q in (-5, 2)]
    # sword of light
    if t: p, q = (hd[0], hd[1]), (hd[0]-17, 1); s.line([p, q], K, 6); s.line([p, q], CY, 4); s.line([p, q], WH, 2); s.line([(p[0]-8, p[1]-1), (p[0]+5, p[1]-6)], A3, 3); s.star(q[0]+1, q[1]+2, CY, 3, WH)
    else: p, q = (hd[0], hd[1]), (hd[0]-8, 106); s.line([p, q], K, 6); s.line([p, q], CY, 4); s.line([p, q], WH, 2); s.line([(p[0]-6, p[1]+3), (p[0]+5, p[1]+5)], A3, 3)
    piece([(hd[0]-3, hd[1]-3), (hd[0]+3, hd[1]-3), (hd[0]+3, hd[1]+2), (hd[0]-3, hd[1]+2)], True)
    # shield: a map of the sky with one star missing
    sx, sy = cx+25-(5 if t else 0), y+32; n = L(104, 112); n.ell(sx, sy, 14, 16, A2); n.ell(sx, sy, 12, 14, A0); n.rim(A3, -1, -1); n.outline(K); s.add(n); Q = [(sx-7, sy-6), (sx, sy-10), (sx+7, sy-3), (sx+3, sy+6), (sx-5, sy+8)]; s.line(Q, N3); [s.star(a, c, CY, 1, WH) for i, (a, c) in enumerate(Q) if i != 2]; s.ring(sx+7, sy-3, 2, 2, N4)
    for i, (a, c) in enumerate(((cx-4, 108), (cx+30, 98), (cx-30, 92), (cx+34, 84))): s.rect(a, c-(b if i % 2 else 0), 2, 2, A2 if i % 2 else A1)
    return s
# ---------------------------------------------------------------- EGO · mini boss: the mirror
def mirror(f):                                              # a blaze of mirrors with no face of its own, so it wears yours
    s = L(150, 146); b = int(f == 'idle1'); t = f == 'tell'; cx = 75; cy = 62 + b; w = L(150, 146); n = L(150, 146); BL = [(-71, 52), (-47, 57), (-23, 59), (1, 55), (24, 45)]
    def at(k, d): a, ln = BL[k]; a = 12 if k == 4 and t else -10 if k == 3 and t else a; a = math.radians(a + (-5 if t else 2 * b) * (1 if k < 3 else -1)); return a, ln + (4 if t else 0), math.cos(a) * d, math.sin(a)
    for d in (-1, 1):
        for k in range(5):
            a, ln, ux, uy = at(k, d); vx, vy = -uy, ux; bx, by = cx+ux*12, cy+uy*12
            w.poly([(bx-vx*4, by-vy*4), (cx+ux*ln*.7-vx*7, cy+uy*ln*.7-vy*7), (cx+ux*ln*1.12, cy+uy*ln*1.12), (cx+ux*ln*.7+vx*7, cy+uy*ln*.7+vy*7), (bx+vx*4, by+vy*4)], (N1, N0)[k % 2]); w.line([(bx-vx*4, by-vy*4), (cx+ux*ln*.7-vx*7, cy+uy*ln*.7-vy*7), (cx+ux*ln*1.12, cy+uy*ln*1.12)], N3 if d < 0 else N2); w.line([(bx, by), (cx+ux*ln, cy+uy*ln)], N2)
            ex, ey = cx+ux*ln*.72, cy+uy*ln*.72; frame(w, ex, ey, 6, 7); glass(w, ex, ey, 4, 5, b, t)
    w.outline(K); s.add(w)
    for d in (-1, 1):
        for k in range(5): a, ln, ux, uy = at(k, d); ex, ey = round(cx+ux*ln*.72), round(cy+uy*ln*.72); (s.rect(ex-2, ey, 5, 1, M3) if not t else (s.rect(ex-3, ey-1, 7, 3, WH), s.rect(ex-2, ey-2, 5, 5, WH), s.rect(ex-1, ey-1, 3, 3, K), s.px(ex-1, ey-1, CY))); s.star(cx+ux*ln*1.12, cy+uy*ln*1.12, CY, 1 + (k + b) % 2, WH)
    n.poly([(cx-8, cy+18), (cx+8, cy+18), (cx+15, cy+40), (cx+30, cy+84), (cx-30, cy+84), (cx-15, cy+40)], N0); n.poly([(cx-8, cy+18), (cx-2, cy+18), (cx-7, cy+44), (cx-16, cy+84), (cx-30, cy+84), (cx-15, cy+40)], N1); n.poly([(cx-8, cy+20), (cx-6, cy+20), (cx-13, cy+46), (cx-24, cy+84), (cx-30, cy+84), (cx-15, cy+40)], N2); [n.line([(cx+q, cy+24), (cx+q*3.4, cy+84)], K) for q in (-1, 3, 6)]
    n.poly([(cx-20, cy+22), (cx-6, cy+17), (cx+6, cy+17), (cx+20, cy+22), (cx+11, cy+32), (cx-11, cy+32)], N1); n.rim(N4, -1, 0, lambda x, y: x < cx-5); n.fade(cy+56, cy+86, b); n.outline(K); s.add(n); night(s, n, b, 9, 11)
    s.rect(cx-10, cy+33, 21, 3, G2); s.rect(cx-10, cy+33, 21, 1, G4)
    a = L(150, 146)                                          # long arms. at rest it admires itself; then it wants you
    if t: hs = [(cx-52, cy+40), (cx+52, cy+40)]; [a.limb([(cx+d*17, cy+24), (cx+d*37, cy+20), (cx+d*52, cy+38)], 3.4, 2, N2 if d < 0 else N1) for d in (-1, 1)]
    else: hs = [(cx-20, cy+12), (cx+20, cy+12)]; [a.limb([(cx+d*17, cy+24), (cx+d*33, cy+36), (cx+d*21, cy+14)], 3.4, 2, N2 if d < 0 else N1) for d in (-1, 1)]
    a.rim(N4, -1, -1); a.outline(K)
    n = L(150, 146); frame(n, cx, cy, 17, 20); glass(n, cx, cy, 14, 17, b, t); n.outline(G0); s.add(n); s.add(a)
    if t:                                                    # the cover drops and it's you, but better
        q = L(150, 146); bb = L(16, 16); better_boy(bb, 0, 0, True); u = bb.im.crop(bb.im.getbbox()); u = u.resize((round(u.width * 1.5), round(u.height * 1.5)), Image.NEAREST); q.add(u, cx - u.width // 2, cy - u.height // 2 + 1); q.halo(M2, 3); s.add(q)
        s.line([(cx-14, cy+17), (cx-6, cy+22), (cx+4, cy+20), (cx+14, cy+25)], G3, 3); s.line([(cx-14, cy+16), (cx-6, cy+21), (cx+4, cy+19), (cx+14, cy+24)], G4)
    else: s.rect(cx-15, cy-6, 31, 8, G2); s.rect(cx-15, cy-6, 31, 2, G4); s.rect(cx-15, cy-4, 31, 3, G3); [s.line([(cx+d*16, cy-3), (cx+d*21, cy+3+b)], G3, 2) for d in (-1, 1)]
    for d, (hx, hy) in zip((-1, 1), hs):
        q = L(150, 146); q.ell(hx, hy, 3, 3, M3); [q.limb([(hx, hy), (hx+(d*(2+i*2.4) if t else d*(-3-i*.8)), hy+(9-i if t else -7+i*3.4))], 1.3, .5, M4 if d < 0 else M3) for i in range(4)]; q.outline(K); s.add(q)
    for i, h in enumerate((6, 9, 13, 9, 6)): x = cx-14+i*7; y = cy-19-(i in (1, 2, 3))*2; q = L(150, 146); q.poly([(x-2, y), (x+2, y), (x, y-h)], G3); q.outline(G0); s.add(q); s.star(x, y-h, G4, 1, WH)
    return s
def patched(fn, *reps):                                      # the same drawing with a few words changed
    import inspect; q = inspect.getsource(fn)
    for a, z in reps: assert a in q, a; q = q.replace(a, z)
    g = dict(fn.__globals__); exec(q, g); return g[fn.__name__]
LEAN = patched(E.leaner, ("2, 1.5, M3); p.limb([(cx+lx+7, hy+17), (cx+26, hy+22), (cx+30, hy+33)], 2.2, 1.6, M3)", "1.7, .9, M3); p.limb([(cx+lx+7, hy+17), (cx+25, hy+19), (cx+30, hy+31)], 1.8, .9, M3)"), ("(cx+30+q*1.8, hy+39)], 1, .6, M4) for q in (-2, 0, 2)", "(cx+30+q*1.5, hy+38), (cx+29+q*2, hy+45)], .7, .3, M4) for q in (-3, -1, 1, 2.5)"), ("(cx-18+q*1.6, hy+35)], 1, .6, M4) for q in (-2, 0, 2)", "(cx-18+q*1.4, hy+35), (cx-17+q*1.8, hy+42)], .7, .3, M4) for q in (-3, -1, 1, 3)"))
WAY = patched(M.wayhome, ("(31 if not t else 42)", "(37 if not t else 46)"), ("'#4a30a0' if q < 2 else '#34207c'", "'#8a6cf0' if q < 2 else '#6246c8'"), ("(X, yy)], 2.4, rr, '#231258')", "(X, yy)], 2.8, rr+.8, '#4a30a0')"), ("(X+d*3, yy+9)], 1.2, .8, '#231258')", "(X+d*3, yy+9)], 1.4, .8, '#6246c8')"), ("    h.outline(K)\n", "    h.rim('#c0a8ff', 0, -1); h.outline(K)\n"))
def leaner(f):                                              # kept as it was. new middle frame: it copies your last swing, still safe behind the glass
    if f != 'copy': return LEAN(f)
    s = E.leaner('idle0'); p = L(66, 74); p.limb([(36, 37), (40, 29), (37, 22)], 2.2, 1.6, M3); p.line([(37, 22), (24, 11)], M4, 3); p.line([(37, 22), (24, 11)], WH); p.outline(M0); s.add(p); s.ring(30, 30, 11, 13, M4, 200, 330, dash=3); s.star(24, 12, M3, 2, WH); return s
# ---------------------------------------------------------------- MEMORY
def wayhome(f):                                             # the boss: the way back. now there is a house at the end of the path with a light on, and that is the bait
    s = WAY(f); b = int(f == 'idle1'); t = f == 'tell'; cx, y = 75, 90
    h = L(150, 134); h.poly([(cx-15, y-9), (cx-9, y-17), (cx+10, y-17), (cx+16, y-9)], '#8a1f3c'); h.poly([(cx-15, y-9), (cx-9, y-17), (cx+2, y-17), (cx-2, y-9)], '#e0443c'); h.rect(cx-12, y-9, 25, 11, '#5a2a3c'); h.rect(cx-12, y-9, 12, 11, '#7c3c44'); h.rect(cx+6, y-21, 4, 6, '#5a2a3c'); h.outline(K); s.add(h)
    lit = '#ffd873' if not t else '#0d0826'; [s.rect(cx+q, y-6, 5, 4, lit) for q in (-9, 6)]; s.rect(cx-2, y-6, 5, 8, '#fff4c0' if not t else K)
    if not t: [s.px(cx+q, y-5, '#ffffff') for q in (-8, 7)]; [s.px(cx+8+(i % 2)*(1 if b else -1), y-23-i*2, '#c8a8d8') for i in range(4)]
    else:                                                    # the light goes out, the windows look at you, the path comes up off the floor
        [s.rect(cx+q, y-5, 3, 2, '#ffffff') for q in (-8, 7)]
        for i, (x, yy, w) in enumerate(((44, 104, 7), (104, 99, 7), (34, 88, 5), (117, 84, 5), (58, 112, 9), (92, 113, 9), (27, 104, 4), (124, 101, 4))): q = L(150, 134); q.poly([(x-w, yy), (x, yy-w*.5), (x+w, yy), (x, yy+w*.5)], '#f8edc4' if i % 2 else '#e0b070'); q.poly([(x-w, yy), (x, yy+w*.5), (x+w, yy), (x+w, yy+2), (x, yy+w*.5+2), (x-w, yy+2)], '#8a5a4a'); q.outline(K); s.add(q)
    return s
SM = HERE + '/smell/'; T2 = HERE + '/../../../dungeon/act2/art/taste/'; HR = '/mnt/project-files/scape/art/enemies/d2-d3-v0.2/'
SRC = {'h1-moss': (M.H + '/../master/d1-moss.png',) * 2, 'h2-flame': (HR + 'd2-lure-idle0.png',) * 2, 'h3-mourner': (SM + 'mourner-idle0.png', SM + 'mourner-tell.png'), 'h4-cat': (HERE + '/taste/cat-idle1.png', HERE + '/taste/cat-tell.png')}
def grow(i):                                                # twice the size, corners kept: a small thing gets bigger the longer you remember it
    i = i.crop(i.getbbox()); o = Image.new('RGBA', (i.width * 2, i.height * 2)); g = lambda x, y: i.getpixel((min(max(x, 0), i.width-1), min(max(y, 0), i.height-1)))
    for y in range(i.height):
        for x in range(i.width):
            p, a, b, c, d = g(x, y), g(x, y-1), g(x+1, y), g(x-1, y), g(x, y+1); q = [a if c == a and c != d and a != b else p, b if a == b and a != c and b != d else p, c if d == c and d != b and c != a else p, d if b == d and b != a and d != c else p]
            for k in range(4): o.putpixel((x*2 + k % 2, y*2 + k // 2), q[k])
    return o
def hot(n):
    def go(f):
        a, z = (Image.open(p).convert('RGBA') for p in SRC[n])
        if n in ('h1-moss', 'h2-flame'): a, z = grow(a), grow(z)
        if n in ('h3-mourner', 'h4-cat'): a, z = (Image.merge('RGBA', [c.point(lambda v: min(255, int((v / 255) ** .55 * 255))) for c in i.split()[:3]] + [i.split()[3]]) for i in (a, z))   # they're dark: open them up first or the heat has nothing to bend
        if f == 'tell': return M.truth(z, [])
        s, h = M.heat(a, int(f == 'idle1'), amp=1.6 if n == 'h1-moss' else 2.2); return M.pool(s, h, int(f == 'idle1'))
    return go
ALL = {'ego': {'judge': judge, 'champion': champion, 'mirror': mirror, 'leaner': leaner, 'archer': E.archer}, 'memory': {'sunsit': M.sunsit, 'step': M.step, 'dreamer': M.dreamer, 'wayhome': wayhome, **{n: hot(n) for n in SRC}}}
if __name__ == '__main__':
    for d, A in ALL.items():
        if len(sys.argv) > 1 and d not in sys.argv: continue
        os.makedirs(f'{HERE}/{d}', exist_ok=True)
        for n, fn in A.items():
            for f in ('idle0', 'idle1', 'copy', 'tell') if n == 'leaner' else ('idle0', 'idle1', 'tell'): fn(f).im.save(f'{HERE}/{d}/{n}-{f}.png')
