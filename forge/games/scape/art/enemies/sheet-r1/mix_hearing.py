"""HEARING, five more (26 Dec). Ashah: "find ways to mix and match the styles and ideas into unique ideas that feel cohesive across the game but individualised for the dungeon itself".
Each one is two of Ashah's reference pictures crossed, drawn in one of the two locked styles: fire skull, or flat shadow. Rest, then attack. Never demonic. python3 mix_hearing.py [name]"""
import os, sys, math, random
from families import *
from families import F, P, D, G
OUT = os.path.dirname(os.path.abspath(__file__)) + '/mix/'; os.makedirs(OUT, exist_ok=True)
def quad(on, pts):                                        # fill a polygon into a set of pixels
    from PIL import Image as I, ImageDraw as Dr
    x0, y0 = int(min(p[0] for p in pts)) - 1, int(min(p[1] for p in pts)) - 1; w, h = int(max(p[0] for p in pts)) - x0 + 2, int(max(p[1] for p in pts)) - y0 + 2
    im = I.new('1', (w, h)); Dr.Draw(im).polygon([(round(x-x0), round(y-y0)) for x, y in pts], fill=1); on |= {(a+x0, b+y0) for a in range(w) for b in range(h) if im.getpixel((a, b))}
def paint(s, on, pal, base='S', dark='s', edge='k', lit=None, shade=None):      # bone: one light side, one dark side, one edge line
    for x, y in on: s.px(x, y, pal[dark] if (x+1, y) not in on or (x+2, y) not in on or (x, y+1) not in on or (shade and shade(x, y)) else pal[lit] if lit and (x-1, y) not in on else pal[base])
    for x, y in on:
        for a, b in F.N4: (x+a, y+b) not in on and s.px(x+a, y+b, pal[edge])
def hymnal(t):                                            # a book of one song. nobody opens it. it opens
    s = P.S(140, 124); pal = HOT if t else FL; r = random.Random(4); cx = 70; g = 116
    if not t:
        on = set(); licks(on, [(cx+q, 63) for q in range(-17, 20, 5)], r, (4, 9), 2.2, 2); quad(on, [(cx-20, 62), (cx+21, 62), (cx+21, 66), (cx-20, 66)]); F.burn(s, on, pal, 66, 52)
        pg = set(); quad(pg, [(cx-17, 63), (cx+23, 63), (cx+23, g-2), (cx-17, g-2)]); paint(s, pg, pal); [s.rect(cx+q, 66, cx+q, g-4, pal['s']) for q in (19, 21)]
        cv = set(); quad(cv, [(cx-24, 60), (cx+16, 63), (cx+16, g), (cx-24, g)]); paint(s, cv, pal, 't', 'd', 'k', 'm'); [s.rect(cx-20, y, cx-19, y+4, pal['m']) for y in range(66, g-6, 10)]
        for x, y in ((-14, 67), (10, 69), (-14, g-6), (10, g-6)): [s.px(cx+x+a, y+b, pal['l']) for a in range(3) for b in range(3) if a+b != 4]
        skull(s, cx-2, 88, 10.5, pal, 0, 0, 'shut'); [s.rect(cx+q, 103, cx+q+1, 103+k, pal['g']) for q, k in ((-9, 2), (-5, 4), (-1, 5), (3, 4), (7, 2))]; return finish(s, 5, pal, cx, g+1, 24, (3, 50, 92, 40, 52))
    on = set(); heads = [(cx, 26, 11, 0), (cx-30, 40, 9, -.5), (cx+30, 38, 9, .5), (cx-50, 62, 7, -.8), (cx+50, 60, 7, .8)]
    for x, y, q, l in heads: d = (x > cx) - (x < cx); limb(on, [(cx+d*3, 98), (cx+(x-cx)*.35 - d*6, 80), (x - d*(7 if abs(x-cx) < 40 else 2), (y+90)/2+4), (x, y+6)], 6 if not d else 4.5, 4); blob(on, x, y-1, q+2.5, q+1.5); [F.tongue(on, x+a, y-q*.6, h, 2.2, a*.3 + d*3, .6) for a, h in ((-5, 8), (0, 15 if q > 8 else 11), (5, 9))]
    licks(on, [(cx+q, 97) for q in range(-34, 35, 6)], r, (6, 13), 2.4); quad(on, [(cx-36, 94), (cx+36, 94), (cx+20, 104), (cx-20, 104)]); F.burn(s, on, pal, 106, 26)
    for d in (-1, 1):
        cv = set(); quad(cv, [(cx, g), (cx+d*50, 101), (cx+d*48, 95), (cx, g-7)]); paint(s, cv, pal, 't', 'd', 'k', 'm')
        pg = set(); quad(pg, [(cx, g-5), (cx+d*20, 100), (cx+d*46, 94), (cx+d*44, 89), (cx+d*20, 95), (cx, g-14)]); paint(s, pg, pal); [s.px(cx+d*(q), int(g-12 - q*.42 + (q-22 if q > 22 else 0)*.2)+3, pal['s']) for q in range(6, 42) if q % 7 > 1]
    for i, (x, y, q, l) in enumerate(heads): skull(s, x, y, q, pal, 6 if q > 8 else 4, l, 'lit', l*.12, i+2)
    arcs(s, cx, 28, (19, 24), pal, 205, 335); return finish(s, 7, pal, cx, g+1, 36, (5, 20, 120, 0, 40))
def drummer(t):                                           # a suit of bone walking about with a drum. there's no one in it, just the beat
    s = P.S(132, 124); pal = HOT if t else FL; r = random.Random(6); cx = 66; g = 116; on = set(); hy = 26 if t else 33
    limb(on, [(cx, 44), (cx, 70), (cx, 92)], 17, 15); [limb(on, [(cx+d*11, 90), (cx+d*14, 102), (cx+d*15, 112)], 7, 5) for d in (-1, 1)]; el = [(cx+d*(38 if t else 34), 44 if t else 68) for d in (-1, 1)]; hd = [(cx-40, 17), (cx+44, 23)] if t else [(cx-27, 86), (cx+28, 84)]
    [limb(on, [(cx+d*17, 47), el[i], hd[i]], 6, 4) for i, d in enumerate((-1, 1))]; [F.tongue(on, cx+q, 40, h, 3, q*.3, .8) for q, h in ((-14, 11), (-7, 15), (7, 15), (14, 11))]; blob(on, cx, hy, 13, 12); [F.tongue(on, cx+q, hy-7, h, 2.6, q*.5, .7) for q, h in ((-7, 10), (0, 18), (7, 11))]; F.burn(s, on, pal, 114, 24)
    for d in (-1, 1):                                        # bone plates, floating a little apart
        for pts in ([(cx+d*7, 109), (cx+d*22, 109), (cx+d*27, 116), (cx+d*7, 116)],): q = set(); quad(q, pts); paint(s, q, pal)
        i = d > 0; [F.tongue(on := set(), el[i][0]+d*k, el[i][1]+4, 11, 2.2, d*4, .6) or F.burn(s, on, pal, 80, 20) for k in (0, 5)]
        q = set(); blob(q, cx+d*22, 47, 12, 9.5); q = {p for p in q if p[1] < 52}; paint(s, q, pal); [s.px(cx+d*22+a, 50, pal['s']) for a in range(-8, 9, 3)]
    # the sticks
    for i, d in enumerate((-1, 1)):
        x, y = hd[i]; q = set(); limb(q, [(x-d*2, y+4), (x-d*(16 if t else 15), y-(-14 if not t else 12))] if t else [(x, y), (x-d*6, y+14)], 1.3, 1.3); blob(q, *((x-d*17, y-13) if t else (x-d*6, y+16)), 3.4); paint(s, q, pal); q = set(); blob(q, x, y, 5, 4.6); paint(s, q, pal); [s.px(x+a, y+1, pal['s']) for a in (-2, 0, 2)]
    # the drum: it has a skin, and behind the skin
    R = 20; q = set(); blob(q, cx, 78, R+4, R+4); paint(s, q, pal, 't', 'd', 'k', 'm'); q = set(); blob(q, cx, 78, R, R); paint(s, q, pal, 'S' if not t else 'k', 's' if not t else 'k', 'k')
    for i in range(10): a = i/10*6.283+.2; [s.px(cx+math.cos(a)*(R+2)+u, 78+math.sin(a)*(R+2)+v, pal['l']) for u in (0, 1) for v in (0, 1)]
    if t: [[s.px(cx+math.cos(a/36*6.283)*k, 78+math.sin(a/36*6.283)*k, pal[c]) for a in range(36) if a % 6] for k, c in ((17, 'm'), (18, 't'))]; skull(s, cx, 74, 12, pal, 7, 0, 'lit'); arcs(s, cx, 78, (30, 36, 42), pal, -28, 28); arcs(s, cx, 78, (30, 36, 42), pal, 152, 208)
    else: [s.rect(cx-9, 76+k, cx-3, 76+k, pal['s']) or s.rect(cx+3, 76+k, cx+9, 76+k, pal['s']) for k in (0,)]; [s.px(cx+a, 86, pal['s']) for a in range(-4, 5, 2)]
    skull(s, cx, hy, 11, pal, 5 if t else 0, 0, 'lit' if t else 'shut', .1 if t else 0); return finish(s, 9, pal, cx, g+1, 30, (4, 30, 100, 2, 20))
def vigil(t):                                             # a circle of little candles round a big one. they were lit for somebody. they've started humming
    s = P.S(136, 128); pal = HOT if t else FL; r = random.Random(3); cx = 68; g = 112; n = 9; hy = 34 if t else 42
    if t: C = [(cx+math.cos((i+.5)/n*6.283-1.57)*50, 56+math.sin((i+.5)/n*6.283-1.57)*42) for i in range(n)]
    else: C = [(cx+math.cos(i/n*6.283-1.57)*46, g-6+math.sin(i/n*6.283-1.57)*11) for i in range(n)]
    def small(i):
        x, y = C[i]; x = round(x); y = round(y); on = set()
        if t: blob(on, x, y, 8, 7.5); [F.tongue(on, x+q, y-4, h, 2, q*.4, .5) for q, h in ((-4, 7), (0, 12), (4, 7))]; F.burn(s, on, pal, y+8, y-12); skull(s, x, y, 6, pal, 4, (x-cx)/80, 'lit', 0, i)
        else: F.tongue(on, x, y-9, 9, 2.4, 1, .5); F.burn(s, on, pal, y-7, y-18); q = set(); quad(q, [(x-3, y-8), (x+3, y-8), (x+4, y+3), (x-4, y+3)]); paint(s, q, pal); s.px(x-1, y-3, K); s.px(x+2, y-3, K)
    if t: s.on and [s.px(cx+math.cos(a/90*6.283)*50, 56+math.sin(a/90*6.283)*42, pal['t']) for a in range(90) if a % 5]
    for i in range(n): (t or C[i][1] < g-6) and small(i)
    on = set(); limb(on, [(cx, hy+4), (cx, hy-2)], 12, 11); [F.tongue(on, cx+q, hy-7, h, 2.8, q*.4, .8) for q, h in ((-7, 11), (0, 24 if not t else 18), (7, 12))]; F.burn(s, on, pal, hy+10, hy-20)
    w = set(); quad(w, [(cx-11, hy+7), (cx+11, hy+7), (cx+15, 74), (cx+17, 96), (cx+25, g), (cx-25, g), (cx-17, 96), (cx-15, 74)]); [limb(w, [(cx+q, hy+8), (cx+q*1.4, hy+8+h)], 3, 2.4) for q, h in ((-11, 18), (-5, 30), (10, 26), (13, 14))]; [blob(w, cx+q, g-1, 5, 3) for q in (-24, -14, 2, 16, 26)]
    paint(s, w, pal, shade=lambda x, y: (x-cx > 9 and (x+y) % 2 == 0) or x-cx > 14+(y-60)*.15)
    for q, h, y in ((-7, 34, 62), (3, 40, 58), (9, 22, 80)): [s.px(cx+q+int(1.4*math.sin(k*.2)), y+k, pal['s']) for k in range(h) if y+k < g-2]          # wax runs like cloth
    if t:                                                    # it opens down the front, and it is fire all the way down
        o = set(); quad(o, [(cx-2, 56), (cx+2, 56), (cx+6, 78), (cx+9, 94), (cx+15, g), (cx-15, g), (cx-9, 94), (cx-6, 78)]); F.burn(s, o, pal, 114, 66); [F.tongue(o, cx+q, g, h, 2, 0, 1) for q, h in ((-8, 14), (8, 12))]; [s.px(x+a, y+b, pal['k']) for x, y in o for a, b in F.N4 if (x+a, y+b) not in o]
        for d in (-1, 1): h = set(); limb(h, [(cx+d*13, 60), (cx+d*26, 62), (cx+d*30, 48)], 5, 3); paint(s, h, pal); h = set(); [limb(h, [(cx+d*30, 47), (cx+d*30+q, 38+abs(q)*.4)], 1.6, 1) for q in (-5, 0, 5)]; paint(s, h, pal)
    skull(s, cx, hy, 11, pal, 7 if t else 0, 0, 'lit' if t else 'shut')
    [small(i) for i in range(n) if not t and C[i][1] >= g-6]; return finish(s, 13, pal, cx, g+4, 48 if not t else 26, (4, 30, 104, 0, 24))
def seat(t):                                              # somebody fell asleep in the chair. what they were listening to got up
    on = set(); cut = set(); w = []; cx = 62; g = 122; q = lambda *p: quad(on, [(cx+x, y) for x, y in p])
    q((-22, 122), (-26, 64), (-20, 56), (-17, 60), (-15, 122)); q((22, 122), (26, 64), (20, 56), (17, 60), (15, 122)); q((-25, 66), (25, 66), (24, 106), (-24, 106)); q((-31, 88), (-19, 88), (-19, 94), (-31, 94)); q((31, 88), (19, 88), (19, 94), (31, 94)); q((-29, 94), (-24, 94), (-24, 122), (-28, 122)); q((29, 94), (24, 94), (24, 122), (28, 122))      # the chair
    for y in range(68, 88): cut |= {(cx+d*q_, y) for d in (-1, 1) for q_ in (15, 16)}                                     # slats, so you can see it's a chair
    blob(on, cx-3, 80, 8, 9); cut |= {p for p in on if p[1] < 88 and (10 < math.hypot(p[0]+.5-cx+3, p[1]-81) <= 12.4) and p[1] < 86}; limb(on, [(cx-1, 86), (cx, 100)], 10, 12); [limb(on, [(cx+d*6, 100), (cx+d*11, 106), (cx+d*10, 121)], 4.4, 3) for d in (-1, 1)]; [limb(on, [(cx+d*9, 90), (cx+d*19, 92), (cx+d*27, 90)], 3, 2.4) for d in (-1, 1)]; [hand(on, cx+d*30, 92, 1.57, .8, .4, 4) for d in (-1, 1)]; w = eye(cx-8, 81, 4, 1)+eye(cx-1, 82, 4, 1)
    if t:
        limb(on, [(cx, 88), (cx+3, 66), (cx, 48), (cx, 34)], 6, 10); blob(on, cx, 20, 11, 12); limb(on, [(cx, 34), (cx, 26)], 5, 5)
        for d in (-1, 1):
            for i, (a, e, h, an) in enumerate((((6, 34), (30, 20), (43, 5), -1.1), ((8, 40), (36, 42), (52, 34), -.35), ((6, 48), (32, 60), (49, 64), .3))): limb(on, [(cx+d*a[0], a[1]), (cx+d*e[0], e[1]), (cx+d*h[0], h[1])], 4, 2); hand(on, cx+d*h[0], h[1], an if d > 0 else math.pi-an, 1.05, .45)
        w += eye(cx-7, 17, 5, 4)+eye(cx+2, 17, 5, 4); w = [p for p in w if p not in eye(cx-5, 18, 2, 2)+eye(cx+4, 18, 2, 2)]; w += [(x, y) for x in range(cx-3, cx+3) for y in range(25, 31)]; cut |= {(cx+d*k, y) for d in (-1, 1) for k in (11, 12) for y in range(62, 80)}
    cut |= {(cx+d*q_, y) for d in (-1, 1) for q_ in (18, 19) for y in range(95, 122)}; cut |= {(cx+x, y) for x in range(-15, 16) for y in (107, 108) if abs(x) > 12 or abs(x) < 3}; cut |= {(cx+d*q_, 95) for d in (-1, 1) for q_ in range(19, 32)}
    k = 6; on = {(x, y+k) for x, y in on}; w = [(x, y+k) for x, y in w]; cut = {(x, y+k) for x, y in cut}; im = sh(130, 134, on, 31, t, g+k, cx, 32, w, cut, melt=5, smoke=((cx-4, 58, 12, .3),) if not t else ()); return im
def skyline(t):                                           # there's a town on the hill, with a light on. there was never a hill
    on = set(); cut = set(); w = []; W = 150; g = 104; cx = 75
    T = [(-52, 13, 25), (-34, 17, 40), (-12, 20, 56), (13, 17, 45), (32, 15, 31), (50, 12, 22)] if not t else [(-54, 13, 52), (-34, 15, 70), (-11, 18, 90), (13, 16, 78), (34, 15, 62), (54, 12, 46)]
    for i, (x, wd, h) in enumerate(T):
        x += cx; a = wd/2; y = g-h
        if t:                                                # they stand up. the towers were their heads
            quad(on, [(x-a, y), (x+a, y), (x+a-1, y+22), (x-a+1, y+22)]); limb(on, [(x, y+20), (x+(-2, 2)[i % 2], y+30), (x, y+h*.62)], 3.4, 5.6); [limb(on, [(x+d*2, y+h*.6), (x+d*5, y+h*.8), (x+d*3.5, g)], 2.6, 1.8) for d in (-1, 1)]
            if i < 5: nx = cx+T[i+1][0]; ny = g-T[i+1][2]; limb(on, [(x+2, y+30), ((x+nx)/2, max(y, ny)+44), (nx-2, ny+30)], 2, 2)        # holding hands
            if i in (0, 5): d = -1 if i == 0 else 1; limb(on, [(x+d*2, y+29), (x+d*10, y+26), (x+d*13, y+14)], 2, 1.4); hand(on, x+d*13, y+12, -1.57, .8)
            w += eye(int(x-a*.55), y+8, 3, 4)+eye(int(x+a*.55)-2, y+8, 3, 4)+eye(int(x)-1, y+16, 2, 3+i % 2)
        else: quad(on, [(x-a, y), (x+a, y), (x+a+1, g), (x-a-1, g)])
        if i % 2: quad(on, [(x-a-3, y+1), (x, y-13 - (i == 1)*4), (x+a+3, y+1)])
        else: [on.update({(int(x-a)+k+u, y-1-v) for u in range(3) for v in range(4)}) for k in range(0, int(wd)-1, 5)]
    if not t: quad(on, [(cx-70, g), (cx-40, 91), (cx+40, 91), (cx+68, g)]); w = eye(cx-13, 62, 3, 5)+eye(cx-36, 74, 2, 3)+eye(cx+12, 70, 2, 3)+eye(cx+17, 80, 2, 3); w = [p for p in w if p != (cx-12, 64)]
    return sh(W, 112, on, 17, t, g, cx, 62, w, cut, melt=4, smoke=((cx-8, 40, 12, .3), (cx+30, 58, 9, .2)) if not t else ())
ALL = dict(hymnal=hymnal, drummer=drummer, vigil=vigil, seat=seat, skyline=skyline)
if __name__ == '__main__':
    for n in sys.argv[1:] or ALL: ALL[n](False).save(f'{OUT}{n}-rest.png'); ALL[n](True).save(f'{OUT}{n}-rise.png')
