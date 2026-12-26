"""HEARING in Ashah's five styles (26 Dec). LIGHT: fire skulls, dark until they ring, and that's when you can hit them. SHADOW: flat black, only seen when something else lights up.
The ones Ashah already kept, drawn again; the old drawings are untouched. python3 hearing.py -> frames/"""
import os, sys
from kit import *
H = os.path.dirname(os.path.abspath(__file__)); os.makedirs(H+'/frames', exist_ok=True)
# ---------------------------------------------------------------- the light. t = 0 dark, 1 ringing
def flame(t):                                               # the smallest: a head and nothing else
    s = Pic(33, 40, LIT if t else OUT); x, y = 16, 28
    if t: s.fire(x, y, 8.5, 22, 3); s.fill(ell(x, y, 5.6, 5.4), 'T'); skull(s, x, y+1, 7); sound(s, x, y, 14, -.6, .6); sound(s, x, y, 14, 2.54, 3.74)
    else: skull(s, x, y+1, 7, shut=True); s.px(x, y-6, 'M'); s.px(x, y-7, 'D')
    return s.i
def wheel(t):                                               # seven heads, one ring, nothing in the middle
    s = Pic(140, 140, LIT if t else OUT); c = 70; R = 31 if t else 24; n = 7; P = [(c+math.cos(i/n*6.283-1.57)*R, c+math.sin(i/n*6.283-1.57)*R) for i in range(n)]
    if t:
        for i, (x, y) in enumerate(P):                       # every flame leans the same way round and thins to nothing
            a = i/n*6.283-1.57; on = set()
            for k in range(30): b = a+k*.028; q = 7.5*(1-k/30); on |= ell(c+math.cos(b)*(R+k*.62), c+math.sin(b)*(R+k*.62), max(.7, q))
            for p in on: d = math.hypot(p[0]-x, p[1]-y); s.px(*p, 'M' if d < 9 else 'L' if d < 17 else 'W')
        [sound(s, c, c, r, 0, 6.28, q) for r, q in ((R-9, 'T'), (R-15, 'M'), (R-21, 'L'))]; s.fill(ell(c, c, 1.6), 'W')
    else: s.body(ell(c, c, R+4)-ell(c, c, R-4), 'N', 'M')
    [skull(s, x, y, 11, t, not t) for x, y in P]; return s.i
def drummer(t):                                             # nobody is wearing it. the chest is the drum, and below that it's only fire
    s = Pic(132, 132, LIT if t else OUT); c = 66; hy = 32 if t else 42; cy = 74
    tail = set()
    for k in range(44): f = k/44; tail |= ell(c+math.sin(f*5)*7*f, 86+k, max(.8, 17*(1-f)**.8), 2)
    body = tail | poly((c-19, 56), (c+19, 56), (c+17, 88), (c-17, 88)) | limb([(c, hy+4), (c, 56)], 2.6, 3.4)
    A = [[(c+d*18, 58), (c+d*42, 56), (c+d*50, 34), (c+d*36, 18)] if t else [(c+d*18, 58), (c+d*36, 70), (c+d*38, 92), (c+d*31, 106)] for d in (-1, 1)]; [body.update(limb(a, 4.2, 2.2)) for a in A]; s.body(torn(body, 3, .12, lambda a, b: b > 100))
    if t:
        for q, z in ((0, 'T'), (5, 'M')): s.fill({p for p in tail if p[1] > 101+q*3+(p[0]*5 % 7) and (p[0]+1+q//4, p[1]) in tail and (p[0]-1-q//4, p[1]) in tail}, z)
    for d, a in zip((-1, 1), A):
        x, y = a[-1]; e = (x-d*15, y-9) if t else (x-d*4, y+15); s.bone(limb([(x, y), e], 1.1, 1.1) | ell(*e, 3.4)); s.bone(hand(x, y, (-1.57-d*.9) if t else 1.57, 4, 3, .5, 2.4)); s.bone(limb([(c+d*10, 55), (c+d*18, 51), (c+d*27, 56)], 2.4, 1.4))
    for i in range(3): [s.bone(limb([(c+d*20, cy-10+i*9), (c+d*(27-i*2), cy-7+i*9), (c+d*(25-i*2), cy-1+i*9)], 1.6, .8)) for d in (-1, 1)]     # ribs hold the drum
    s.fill(ell(c, cy, 21), 'M'); s.fill(ell(c, cy, 19), 'T'); s.fill(ell(c, cy, 16.5), 'K')
    if t: [sound(s, c, cy, r, 0, 6.28, q) for r, q in ((13.5, 'M'), (9, 'L'), (4.5, 'W'))]; s.fill(ell(c, cy, 1.6), 'W'); [sound(s, c, cy, r, a-.42, a+.42, q) for r, q in ((34, 'L'), (39, 'M'), (44, 'T')) for a in (0, 3.14)]; s.fire(c, hy-1, 11, 25, 5)
    skull(s, c, hy, 17, False, not t); return s.i
def bell(t):                                                # the great one. it wore the bell so long there's no telling them apart. it rings by lifting its head
    s = Pic(156, 168, LIT if t else OUT); c = 78; hy = 34 if t else 50; g = 150; sw = 8 if t else 0
    L = [(7, hy+10), (17, 56), (22, 70), (26, 90), (32, 112), (42, 130), (54, 140)]; robe = poly(*[(c-x, y) for x, y in L], *[(c+x, y) for x, y in L[::-1]]); r = random.Random(4)
    for i in range(18): x = c-52+i*6.1; robe |= poly((x-4, 136), (x+4, 136), (x+(x-c)*.08, 141+r.randint(2, 12)))                     # the hem is rags
    arms = [[(c+d*16, 62), (c+d*42, 57), (c+d*63, 74), (c+d*66, 104)] if t else [(c+d*16, 62), (c+d*36, 84), (c+d*50, 112), (c+d*56, 144)] for d in (-1, 1)]
    if t: s.fire(c, hy-2, 15, 30, 8, tips=(.5, .8, 1, .7, .45))
    for a, d in zip(arms, (-1, 1)):
        on = limb(a, 4.4, 2); s.body(on); s.bone(hand(*a[-1], 1.57, 5, 9, .34, 2.8))
    s.body(robe)
    hole = poly((c-13, 78), (c, 66), (c+13, 78), (c+22, 112), (c+34, 141), (c-34, 141), (c-22, 112)); s.fill(rim(hole), 'M' if t else 'D'); s.fill(hole, 'K')      # open down the front, and hollow
    for i in range(6):                                       # ribs, wider and wider, like the waves off a bell
        y = 80+i*10; w = 11+i*3.6
        for d in (-1, 1): s.fill(limb([(c+d*w, y), (c+d*w*.62, y+5), (c+d*3.5, y+3)], 1.3, .7) & hole, ('W' if i > 3 else 'L' if i > 1 else 'M') if t else 'T')
    s.fill({(x, y) for x, y in robe-hole if abs(x-c) > 14 and y in (92, 95, 124, 127)}, 'T' if t else 'D')
    cord = limb([(c, 70), (c+sw*.4, 100), (c+sw, 122)], .9, .9); s.fill(cord, 'B'); skull(s, c+sw, 129, 11, t, not t)
    skull(s, c, hy, 17, t, not t)
    if t: [sound(s, c, hy, q, a-.5, a+.3, z) for q, z in ((27, 'L'), (34, 'M'), (41, 'T')) for a in (-.1, 3.34)]
    return s.i
# ---------------------------------------------------------------- the shadow. t = 0 waiting, 1 reaching
def clean(on, least=5):                                   # a bit that breaks off is a small clump, never a speck
    left, keep = set(on), set()
    while left:
        q = [left.pop()]; g = set(q)
        while q:
            x, y = q.pop()
            for a in (-1, 0, 1):
                for b in (-1, 0, 1):
                    if (x+a, y+b) in left: left.discard((x+a, y+b)); g.add((x+a, y+b)); q.append((x+a, y+b))
        if len(g) >= least: keep |= g
    return keep
def black(w, h, on, eyes, seed, cut=(), amt=.1, where=None):
    s = Pic(w, h); s.fill(clean(torn(on, seed, amt, where)-set(cut)), SH); s.fill(set(eyes), WH); return s.i
R = lambda x, y, w, h: {(a, b) for a in range(x, x+w) for b in range(y, y+h)}
def drips(x, y, w, seed): r = random.Random(seed); return {(x-w+i*3+a, y+b) for i in range(w*2//3) for a in (0, 1, 2) for b in range(r.randint(2, 11))}   # no feet: it runs down into the floor
def grunt(t):                                               # low, all head and hands
    if not t:
        on = ell(24, 25, 13, 11) | limb([(30, 27), (44, 27), (52, 38), (50, 46)], 9, 5) | limb([(50, 40), (57, 47), (56, 55)], 4, 2.4) | limb([(46, 42), (43, 49), (45, 55)], 3.6, 2.4) | R(53, 54, 8, 3) | R(41, 54, 7, 3)
        for a, n in ((((26, 34), (12, 42), (9, 54)), 1), (((34, 34), (28, 44), (29, 54)), 1)): on |= limb(a, 3, 2) | hand(a[-1][0], a[-1][1]-1, 1.9, 4, 4, .5)
        for x, y, h in ((36, 19, 9), (43, 20, 10), (50, 25, 9), (55, 32, 7)): on |= poly((x-2, y+4), (x+4, y-h+6), (x+3, y+5))
        return black(72, 64, on, R(13, 25, 6, 2) | R(23, 26, 4, 2), 4)
    on = ell(40, 30, 14, 12) | limb([(48, 32), (64, 30), (80, 36)], 10, 6) | limb([(78, 34), (94, 34), (106, 42)], 5, 2.2) | limb([(76, 40), (80, 52), (90, 60)], 4.6, 2.4) | limb([(106, 42), (108, 47)], 2, 1.6) | limb([(90, 60), (97, 61)], 2.2, 1.6)    # it goes long
    for a, an in ((((44, 24), (30, 10), (16, 12)), 3.3), (((46, 40), (34, 52), (19, 48)), 3.0)): on |= limb(a, 4, 2.4) | hand(*a[-1], an, 4, 7, .45, 2.8)
    for x, y, q in ((56, 24, 11), (65, 23, 12), (74, 26, 10), (82, 31, 8)): on |= poly((x-3, y+5), (x+q, y-6), (x+4, y+6))
    return black(110, 66, on, R(28, 29, 8, 3) | R(40, 30, 5, 3), 6)
def juggler(t):                                             # it sits perfectly still in the dark and keeps its heads in the air
    c = 60; lap = limb([(c-4, 92), (c-26, 88), (c-36, 97), (c-10, 101)], 5, 4) | limb([(c+4, 92), (c+26, 88), (c+36, 97), (c+10, 101)], 5, 4) | poly((c-10, 84), (c+10, 84), (c+22, 102), (c-22, 102)); eyes = set()
    on = lap | limb([(c, 54), (c+1, 70), (c, 90)], 5, 8); H = [(c-41, 48), (c-24, 23), (c, 12), (c+24, 23), (c+41, 48)]
    if not t:
        on |= limb([(c, 56), (c, 47)], 3.6, 1.6)
        for d in (-1, 1): on |= limb([(c+d*3, 58), (c+d*20, 78), (c+d*41, 68)], 3.6, 2) | hand(c+d*41, 68, -1.57, 4, 5, .55)
    else:                                                    # every neck was always there
        for i, (x, y) in enumerate(H): k = i-2; on |= limb([(c+k*1.5, 60), (c+k*(9 if abs(k) == 2 else 5), 48-abs(k)*1), (x-(k and k/abs(k))*2, y+7)], 3.4, 1.8)
        for d in (-1, 1): on |= limb([(c+d*4, 66), (c+d*28, 80), (c+d*50, 70)], 3.6, 2) | hand(c+d*50, 70, -.5 if d > 0 else 3.64, 5, 7, .42, 2.4)
    on = torn(on, 9, .1)
    for i, (x, y) in enumerate(H): on |= poly((x-8, y-6), (x-4, y-10), (x+4, y-10), (x+8, y-6), (x+6, y+5), (x, y+11), (x-6, y+5)); eyes |= (R(x-5, y-3, 3, 4) | R(x+2, y-3, 3, 4)) if t else (R(x-5, y-1, 4, 1) | R(x+2, y-1, 4, 1))
    return black(120, 106, on, eyes, 1, amt=0)
def hollow(t):                                              # its face opens and there's no back to its head. someone small is in there
    if not t:
        on = ell(26, 32, 15, 17) | limb([(34, 40), (48, 46), (52, 62), (50, 74)], 11, 9) | limb([(30, 48), (18, 62), (16, 78)], 3.6, 2.2) | limb([(56, 52), (66, 64), (66, 78)], 3.6, 2.2) | hand(16, 78, 1.57, 4, 5, .45) | hand(66, 78, 1.57, 4, 5, .45); on |= drips(50, 74, 12, 5)
        return black(82, 88, on, R(18, 32, 3, 3), 3, amt=.1)
    c, y = 52, 34; o = ell(c, y, 31, 32); r = random.Random(6); n = 26; V = [(18.5+(i % 2)*4.5+r.uniform(-1.5, 1.5)) for i in range(n)]; h = poly(*[(c+math.cos(i/n*6.283)*v*.92, y+math.sin(i/n*6.283)*v) for i, v in enumerate(V)]); on = o-h; on |= limb([(c+6, 56), (c+9, 66), (c+6, 78)], 11, 8) | ell(c, 40, 4.6, 5) | poly((c-2, 43), (c+2, 43), (c+8, 60), (c-8, 60)) | drips(c+6, 78, 12, 8)
    for a, an in ((((46, 66), (30, 76), (14, 72)), 3.5), (((66, 64), (88, 60), (98, 42)), -1.3)): on |= limb(a, 4, 2.4) | hand(*a[-1], an, 5, 7, .42, 2.4)
    return black(114, 92, on, R(c-3, 40, 2, 1) | R(c+1, 40, 2, 1), 5, amt=.1, where=lambda a, b: (a-c)**2+(b-y)**2 > 28**2)
def hanging(t):                                             # the boss. grown down out of the roof, upside down
    W, HH = 150, 150; c = 75; on = set(); r = random.Random(2)
    for i, x in enumerate((8, 26, 42, 56, 70, 82, 95, 110, 126, 143)): on |= limb([(x, 0), (x+(c-x)*.35, 12+abs(4.5-i)), (c+(x-c)*.24, 34), (c+(x-c)*.2, 46)], 3.4 if i % 2 else 2.4, 3)
    on |= limb([(c, 34), (c, 60)], 15, 24) | ell(c, 78, 32, 30)
    for i in range(23):                                      # hair, straight down, uneven
        x = c-32+i*2.9; L = r.randint(18, 40)+(12 if 6 < i < 17 else 0)
        if t: k = (i-11)/11; e = (c+k*62, 108+r.randint(0, 22)+(1-abs(k))*10); on |= poly((x-2.4, 84), (x+2.4, 84), (x+k*10+2, 100), (e[0]+.8, e[1]), (e[0]-.8, e[1]), (x+k*10-2, 100))
        else: w = 3 if i % 3 else 2; X = round(x); on |= R(X, 84, w, L-6) | R(X, 84, max(1, w-1), L)
    ey = set()
    if t: y = 82; q = poly((c-23, y+3), (c-14, y-6), (c-3, y-9), (c+9, y-8), (c+22, y-1), (c+15, y+8), (c+3, y+12), (c-12, y+10)); ey = q-ell(c+1, y-1, 8.5, 9)-poly((c-24, y-12), (c+24, y-12), (c+23, y-3), (c+6, y-6), (c-10, y-4), (c-23, y+1)); ey |= ell(c+1, y+1, 2.4, 2.4)
    else: ey = R(c-20, 84, 13, 2) | R(c+8, 84, 13, 2)
    return black(W, HH, on, ey, 7, amt=.3, where=lambda a, b: 48 < b < 90)
LIGHT = [('the skull-flame', flame), ('the wheel', wheel), ('the drummer', drummer), ('the bell, mini boss', bell)]; DARK = [('the grunt', grunt), ('the juggler', juggler), ('the hollow', hollow), ('the hanging one, boss', hanging)]
if __name__ == '__main__':
    fr = {f.__name__: [f(0), f(1)] for _, f in LIGHT+DARK}; [i.save(f'{H}/frames/{n}-{q}.png') for n, v in fr.items() for q, i in zip(('rest', 'attack'), v)]
