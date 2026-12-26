"""HEARING, ten NEW beings (26 Dec), same flat kit as hearing.py. Added to the sheet, nothing replaced. python3 more.py -> frames/"""
from hearing import *
def limb(p, w0, w1): c = curve(p, 48); return set().union(*[ell(x, y, max(.6, w0+(w1-w0)*i/len(c))) for i, (x, y) in enumerate(c)])      # long bones need closer steps
# ---------------------------------------------------------------- the light. t = 0 dark, 1 ringing
def ferry(t):                                               # it walks ahead of you with a light on a crook. it isn't lighting the way for you
    s = Pic(136, 150, LIT if t else OUT); g = 144; r = random.Random(5)
    robe = limb([(58, 40), (50, 60), (46, 90)], 7, 12) | poly((36, 84), (58, 84), (66, 118), (72, g-4), (22, g-4), (32, 112)); robe |= set().union(*[poly((x-3, g-6), (x+4, g-6), (x+r.randint(-2, 2), g+r.randint(0, 5))) for x in range(25, 71, 6)])
    pole = limb([(80, g), (78, 90), (77, 40), (82, 16), (98, 8), (112, 14), (113, 25)], 1.3, 1.3); s.fill(rim(pole), 'K'); s.fill(pole, 'b')
    s.body(robe); s.fill({(x, y) for x, y in robe if (x-y//7) % 9 == 0 and y > 74 and (x+1, y) in robe and (x-1, y) in robe}, 'D')
    arm = limb([(56, 50), (62, 72), (77, 66)], 4, 2); s.body(arm); s.bone(hand(77, 66, 0, 3, 4, .6, 2.6))
    hood = ell(64, 32, 14, 13) | poly((52, 26), (76, 30), (80, 40), (60, 48), (48, 44)); s.body(hood); s.fill(ell(69, 35, 8, 8), 'K'); s.fill(limb([(113, 25), (113, 40 if t else 44)], .6, .6), 'b')
    if t: s.fire(113, 57, 14, 34, 11); s.fill(ell(113, 57, 9.5), 'T'); skull(s, 113, 57, 11); [sound(s, 113, 57, q, a-.5, a+.5, z) for q, z in ((20, 'M'),) for a in (0, 3.14)]; s.fill({(66, 35), (71, 35), (72, 35), (67, 35)}, 'L')
    else: skull(s, 113, 54, 11, shut=True)
    return s.i
def wave(t):                                                # a spine that is a sound wave. it lights one bone at a time
    s = Pic(210, 100, LIT if t else OUT); A = 30 if t else 9; y0 = 50 if t else 74; P = []; x = 32.; Y = lambda x: y0+math.sin((x-32)/168*11.5)*A*(1-(x-32)/168*.62)
    while x < 200:
        f = (x-32)/168; P.append((x, Y(x), 1-f)); n = 6.2-f*3; q = x
        while math.hypot(q-x, Y(q)-Y(x)) < n: q += .2        # even steps along the curve
        x = q
    for i, (x, y, f) in enumerate(P[1:], 1):
        dx, dy = x-P[i-1][0], y-P[i-1][1]; a = math.atan2(dy, dx); L = (13 if t else 9)*f+3
        for d in (-1, 1): rib = limb([(x, y), (x+math.cos(a+d*1.57)*L*.6, y+math.sin(a+d*1.57)*L*.6), (x+math.cos(a+d*1.05)*L, y+math.sin(a+d*1.05)*L)], 1.3, .6); s.fill(rib, ('W' if i < 8 else 'L' if i < 15 else 'M' if i < 24 else 'T') if t else 'B')
    for i, (x, y, f) in enumerate(P[1:], 1): s.bone(ell(x, y, 1.6+f*2.2))
    if t: s.fire(25, y0-1, 14, 30, 6, 1.5, (.5, .8, 1, .6)); [sound(s, 22, y0, q, 2.6, 3.7, z) for q, z in ((18, 'L'),)]
    skull(s, 25, y0, 17, t, not t); return s.i
def gather(t):                                              # sixty small heads. when they all ring at once, they are one big one
    s = Pic(150, 170, LIT if t else OUT); c = 75; r = random.Random(8)
    big = ell(c, 66, 56, 52) | poly((c-37, 100), (c+37, 100), (c+32, 158), (c-32, 158)); holes = ell(c-24, 76, 15, 16) | ell(c+24, 76, 15, 16) | poly((c, 92), (c+8, 107), (c-8, 107)) | set().union(*[R(c+k-1, 128, 3, 31) for k in (-20, -7, 7, 20)])
    spots = [(c-66+i*11+(j % 2)*5.5, 21+j*10.2) for j in range(13) for i in range(13)]; spots = [(x, y) for x, y in spots if all((round(x+a), round(y+b)) in big and (round(x+a), round(y+b)) not in holes for a, b in ((-3, -3), (3, -3), (-3, 4), (3, 4)))]
    if t:
        s.fire(c, 50, 47, 46, 3, tips=(.4, .75, 1, .8, .5), base=30); s.fill(rim(big), 'L'); s.fill(big, 'T'); s.fill(rim(holes) & big, 'M'); s.fill(holes, 'K'); [skull(s, x, y, 7) for x, y in spots]
    else:
        P = sorted(((c+(a := r.triangular(-1, 1, 0))*60, 163-r.random()*34*(1-abs(a))) for _ in spots), key=lambda p: p[1]); [skull(s, x, y, 7, shut=True) for x, y in P]
    return s.i
def moth(t):                                                # the wings are the sound it makes
    s = Pic(180, 136, LIT if t else OUT); c = 90; y = 58
    for d in (-1, 1):
        if t: up_ = poly((c+d*4, 56), (c+d*18, 30), (c+d*48, 10), (c+d*80, 6), (c+d*86, 22), (c+d*74, 46), (c+d*50, 64), (c+d*6, 70)); lo = poly((c+d*5, 66), (c+d*44, 66), (c+d*58, 82), (c+d*50, 104), (c+d*38, 126), (c+d*30, 108), (c+d*8, 84))
        else: up_ = poly((c+d*2, 40), (c+d*14, 50), (c+d*26, 92), (c+d*28, 124), (c+d*18, 118), (c+d*3, 96)); lo = poly((c+d*2, 80), (c+d*14, 112), (c+d*12, 132), (c+d*3, 118))
        for on, (ex, ey, R) in ((lo, (c+d*37, 88, 22)), (up_, (c+d*56, 34, 30))):
            on = torn(on, 4+d, .2); s.body(on)
            if t: [s.fill({(a, b) for a, b in on if k-1 <= math.hypot(a-ex, b-ey) < k+.6 and int(math.atan2(b-ey, a-ex)*8) % 7}, z) for k, z in ((R, 'D'), (R-6, 'T'), (R-12, 'M'), (R-18, 'L'))]
            else: s.fill({(a, b) for a, b in on if (b-abs(a-c)) % 11 == 0}, 'D')
    b = limb([(c, 60), (c, 84), (c, 108)], 6, 1.4); s.body(b); [s.fill({(a, 70+k*7) for a in range(c-5+k, c+6-k)} & b, 'L' if t else 'D') for k in range(5)]
    if t: s.fire(c, 48, 11, 25, 9)
    for d in (-1, 1): f = limb([(c+d*4, 38), (c+d*12, 24), (c+d*22, 20)], .8, .6); s.fill(f, 'L' if t else 'B'); s.fill({(c+d*(10+k*2), 27-k-(q)) for k in range(7) for q in (0, 2, 3)}, 'M' if t else 'b')
    skull(s, c, 50, 17, False, not t); return s.i
def heron(t):                                               # it stands on one leg in black water, listening
    s = Pic(150, 160, LIT if t else OUT); g = 152
    if t: nk = [(84, 74), (62, 70), (50, 52), (60, 34), (48, 24)]; hx_, hy = 44, 26
    else: nk = [(84, 74), (68, 78), (62, 62), (72, 46), (66, 32)]; hx_, hy = 64, 32
    wing = poly((78, 66), (102, 62), (128, 78), (146, 100), (124, 96), (130, 108), (110, 100), (112, 112), (90, 98), (76, 84)); [s.bone(limb(p, 1.4, 1)) for p in ([(94, 94), (95, 124), (93, g)], [(88, 94), (82, 116), (96, 126)])]; [s.fill(limb([(93, g), q], .9, .6), 'B') for q in ((80, g+3), (104, g+3), (90, g+5))]
    if t: tail = [s.fire(x, y, w, h, i, 2.4, (.7, 1)) for i, (x, y, w, h) in enumerate(((104, 72, 10, 26), (122, 86, 9, 25), (138, 100, 6, 20)))]
    n = limb(nk, 7, 2.6); s.body(n | torn(wing, 3, .15))
    for i in range(4): s.fill(limb([(86+i*4, 72+i*2), (102+i*6, 82+i*3), (116+i*7, 95+i*2)], .7, .6) & wing, 'T' if t else 'D')
    C = curve(nk); [s.fill(ell(*C[k], 1.4), 'L' if t else 'B') for k in range(6, len(C)-3, 5)]
    if t: s.fire(hx_+3, hy-1, 9, 22, 7, 1.5)
    s.bone(poly((hx_+1, hy), (hx_+1, hy+6), (hx_-42, hy+(16 if t else 30)))); t and s.bone(poly((hx_, hy+6), (hx_+3, hy+10), (hx_-32, hy+34))); skull(s, hx_, hy, 11, False, not t)
    for q, z in ((16, 'M'), (28, 'T'), (40, 'D')): s.fill({(round(93+math.cos(k/40)*q), round(g+3+math.sin(k/40)*q*.14)) for k in range(252) if k//9 % 4}, z if t else 'D')
    return s.i
# ---------------------------------------------------------------- the shadow. t = 0 waiting, 1 reaching
def strider(t):                                             # the legs you took for pillars
    W, HH = 150, 170; g = 164; bx, by = 72, 34 if not t else 62; on = limb([(bx-16, by), (bx, by-4), (bx+18, by)], 9, 8); eyes = set()
    F = [(22, 8, -30), (52, 60, -10), (96, 92, 12), (128, 142, 34)]
    for i, (a, b, k) in enumerate(F): x = b if t else a; kx = bx+k*(1.75 if t else .9); ky = by-22 if t else by+36; on |= limb([(bx+k*.5, by+2), (kx, ky), (x+(kx-x)*.35, (ky+g)/2+4), (x, g)], 3.4, 1.5) | ell(kx, ky, 3.4) | R(round(x)-3, g-1, 7, 2)
    if t: on |= limb([(bx-16, by), (bx-30, by+22), (bx-26, by+48)], 6, 3) | ell(bx-25, by+56, 9, 11); eyes = R(bx-31, by+53, 4, 3) | R(bx-23, by+53, 4, 3)
    else: on |= limb([(bx-16, by), (bx-27, by+4)], 6, 4) | ell(bx-29, by+7, 7, 9); eyes = R(bx-34, by+6, 3, 1) | R(bx-28, by+6, 3, 1)
    return black(W, HH, on, eyes, 11, amt=.06)
def tide(t):                                                # a floor that is made of someone
    W, HH = 196, 140; g = 134; r = random.Random(12); eyes = set()
    if not t:
        on = {(x, y) for x in range(10, 180) for y in range(round(g-9-7*math.sin((x-10)/170*3.14)-4*math.sin(x/9)), g)}
        for x, a in ((40, -1.8), (92, -1.5), (143, -1.2)): on |= limb([(x, g-8), (x+math.cos(a)*10, g-24)], 2.6, 1.8) | hand(x+math.cos(a)*10, g-25, a, 4, 5, .5)
        for x in (28, 64, 78, 116, 160): eyes |= R(x, g-9, 3, 1) | R(x+5, g-9, 3, 1)
        return black(W, HH, on, eyes, 3, amt=.12, where=lambda a, b: b < g-4)
    on = poly(*curve([(186, g-16), (180, 78), (158, 40), (120, 14), (78, 12), (44, 34), (36, 58)]), *curve([(44, 60), (58, 46), (82, 44), (98, 62), (96, 88), (72, 106), (20, g-16)]))
    for x, y, a, n in ((38, 58, 1.9, 0), (52, 42, 2.4, 0), (47, 32, 2.9, 0), (68, 14, -2.3, 0), (96, 11, -1.9, 0), (128, 17, -1.3, 0), (156, 38, -.8, 0)): L = 17 if y > 28 else 11; e = (x+math.cos(a)*L, y+math.sin(a)*L); on |= limb([(x-math.cos(a)*8, y-math.sin(a)*8), e], 3.6, 2) | hand(*e, a, 5, 6, .42, 2.4)
    for x, y in ((112, 34), (132, 54), (112, 66), (146, 80), (122, 92), (156, 102), (88, 28)): eyes |= R(x, y, 4, 3) | R(x+7, y, 4, 3)
    return black(W, HH, {(x, y+16) for x, y in on if y+16 <= g} , {(x, y+16) for x, y in eyes}, 3, amt=.1)
def pair(t):                                                # two of them, leaning on each other so long they grew an arch
    W, HH = 170, 140; c = 85; g = 134; on = set(); eyes = set()
    for d in (-1, 1):
        q = 14 if t else 0
        on |= limb([(c+d*(4+q), 26), (c+d*(24+q), 32), (c+d*(42+q), 58), (c+d*(46+q), 96), (c+d*(42+q), g-4)], 6, 13) | ell(c+d*(9+q*1.1), 30, 12, 14) | poly((c+d*(1+q), 34), (c+d*(-3+q), 38), (c+d*(4+q), 41)) | drips(c+round(d*(42+q)), g-6, 15, 5+d)
        on |= limb([(c+d*(38+q), 56), (c+d*(22+q), 82), (c+d*(6 if not t else 40), 88 if not t else 104)], 4, 2.2)
        if t: on |= hand(c+d*40, 104, 1.57+d*1.2, 5, 7, .42, 2.4); eyes |= R(c+d*(9+q)-(3 if d > 0 else 2), 29, 6, 3)
        else: eyes |= R(c+(d*9)-2, 32, 5, 1)
    if t:                                                    # they come apart, and everything strung between them sounds
        for i in range(9): y = 40+i*9; w = 58-i*1.2 if i > 1 else 36+i*12; on |= limb([(c-w, y), (c-w*.4, y+5+i*1.3), (c+w*.4, y+5+i*1.3), (c+w, y)], .5, .5)
    else: on |= hand(c-5, 88, 0, 3, 5, .5) | hand(c+5, 89, 3.14, 3, 5, .5)
    return black(W, HH, on, eyes, 13, amt=.05)
r_ = lambda i: (i*7) % 5-2
def ray(t):                                                 # it goes over you without a sound. that is how you know
    W, HH = 200, 150; c = 100; on = set(); eyes = set()
    if not t:
        for d in (-1, 1): on |= poly(*[(c, 20), *curve([(c+d*10, 21), (c+d*34, 34), (c+d*66, 30), (c+d*96, 14)]), *curve([(c+d*96, 14), (c+d*70, 46), (c+d*34, 60), (c, 74)])]); eyes |= R(c+d*12-2, 34, 5, 1)
        on |= limb([(c, 66), (c+5, 96), (c-8, 142)], 4, .8); return black(W, HH, on, eyes, 8, amt=.08)
    for d in (-1, 1):                                        # it rears up, and the quiet comes out of the slits underneath
        on |= poly(*[(c, 22), *curve([(c+d*12, 24), (c+d*30, 44), (c+d*58, 30), (c+d*88, 4)]), *curve([(c+d*88, 4), (c+d*84, 44), (c+d*52, 84), (c+d*18, 104), (c, 112)])]); eyes |= R(c+d*12-3, 34, 6, 3)
        for i in range(5): y = 54+i*8; w = 17-abs(i-1.5)*2.4; eyes |= {(round(c+d*(8+k)), round(y+k*.42)+q) for k in range(int(w)) for q in ((0, 1) if 2 < k < w-3 else (0,))}
    on |= limb([(c, 106), (c+18, 122), (c-2, 134), (c-30, 146)], 4, .8); return black(W, HH, on, eyes, 8, amt=.08)
def bow(t):                                                 # you walked past a hill. it was bowing, and not to you
    W, HH = 190, 150; g = 144; eyes = set()
    if not t:
        on = poly((22, g), *curve([(22, g), (34, 118), (66, 92), (110, 80), (146, 96), (166, 126), (172, g)])) | ell(30, g-10, 15, 11); on |= limb([(60, 112), (34, 124), (10, g-3)], 6, 2.6) | hand(9, g-3, 3.14, 4, 5, .3)
        on |= ell(74, 96, 18, 9) | ell(128, 92, 24, 11)                      # shoulders, if you know
        return black(W, HH, on, R(20, g-9, 5, 1) | R(29, g-9, 5, 1), 15, amt=.1, where=lambda a, b: b < g-3)
    on = poly((84, g), *curve([(84, g), (90, 112), (110, 92), (142, 88), (166, 108), (176, g)])) | limb([(112, 104), (106, 70), (82, 48), (56, 44)], 17, 7) | ell(42, 46, 19, 22) | limb([(100, 104), (66, 104), (52, 138)], 8, 4) | hand(50, 139, 2.6, 4, 9, .4, 4) | limb([(150, 100), (170, 116), (180, 140)], 7, 4)
    for i in range(17): x = 26+i*5.4; L = 26+(i*11) % 17+(14 if i > 5 else 0); y = 58 if i < 6 else 60+(i-6)*3; on |= limb([(x, y-8), (x-1, y+L*.5), (x+1, y+L)], 1.7, .8)
    on |= drips(130, g-4, 40, 3); eyes = R(29, 46, 8, 3) | R(43, 46, 8, 3)
    return black(W, HH, on, eyes, 15, amt=.1, where=lambda a, b: b < g-6)
NEWL = [('the ferryman', ferry), ('the long wave', wave), ('the gathering', gather), ('the moth', moth), ('the heron', heron)]; NEWD = [('the strider', strider), ('the tide', tide), ('the pair', pair), ('the ray', ray), ('the bowing one', bow)]
if __name__ == '__main__':
    fr = {f.__name__: [f(0), f(1)] for _, f in NEWL+NEWD}; [i.save(f'{H}/frames/{n}-{q}.png') for n, v in fr.items() for q, i in zip(('rest', 'attack'), v)]
