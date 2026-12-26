"""HEARING'S SHADOWS, drawn clean (26 Dec). Ashah: "sloppy...the pixels feel intentional and none out of place" in the picked picture.
What that picture does, as rules: limbs one width all the way, real elbows and knees, straight runs of even steps, light showing between every limb, small drawn hands, and it breaks apart in ONE place only. Nothing here is random.
python3 shadow.py -> frames/"""
from hearing import SH, WH, R, H, LIGHT
from kit import *
def seg(p, q, w):                                           # one straight bone, even steps, same thickness whatever the angle
    (x0, y0), (x1, y1) = p, q; dx, dy = x1-x0, y1-y0; n = max(abs(dx), abs(dy), 1); L = math.hypot(dx, dy) or 1; k = max(1, round(w*L/n)); on = set()
    for i in range(n+1):
        x, y = x0+dx*i/n, y0+dy*i/n
        for j in range(k): on.add((round(x+1e-6), round(y+1e-6)-k//2+j) if abs(dx) >= abs(dy) else (round(x+1e-6)-k//2+j, round(y+1e-6)))
    return on
def bones(w, *p):                                           # joined at hard elbows
    on = set().union(*[seg(a, b, w) for a, b in zip(p, p[1:])])
    for x, y in p[1:-1]: on |= R(x-w//2, y-w//2, w, w)
    return on
def prof(*k):                                               # a body, as left and right edges down the rows: (y, left, right)
    on = set()
    for (y0, l0, r0), (y1, l1, r1) in zip(k, k[1:]):
        for y in range(y0, y1+1): f = (y-y0)/max(1, y1-y0); on |= {(x, y) for x in range(round(l0+(l1-l0)*f), round(r0+(r1-r0)*f)+1)}
    return on
def tidy(on, n=3):                                          # no lone bumps, no lone nicks
    for _ in range(n):
        c = lambda x, y: sum((x+a, y+b) in on for a, b in N4); on = {p for p in on if c(*p) > 1}; near = {(x+a, y+b) for x, y in on for a, b in N4}-on; on |= {p for p in near if c(*p) > 2}
    return on
def art(m, x, y, flip=False, down=False):
    m = m.split(); m = [l[::-1] for l in m] if flip else m; m = m[::-1] if down else m; return {(x+i, y+j) for j, l in enumerate(m) for i, c in enumerate(l) if c == '#'}
SIDE = '....##... ...##.... .######## #####.... #######.. ######.## .##.#.... .#..##... .#...#...'      # wrist on the left, rows 2 to 5
HANG = '..####... ..#####.. .######.. ##.##.##. #..##..#. #.##..##. ..#...#.. ..#...#..'                  # wrist at the top, columns 2 to 5
TINY = '#..#. #.##. .###. .##..'
FOOT = '.####.. ####### #######'
FACE = '...#####... .#########. ########### ########### ########### ########### #oo###oo### ########### .#########. .########.. ..#######.. ...#####...'
def hand(x, y, way):                                        # x, y = the wrist
    if way in 'EW': return art(SIDE, x if way == 'E' else x-8, y-4, way == 'W')
    return art(HANG, x-3, y, x % 2 == 0) if way == 'S' else art(HANG, x-3, y-7, x % 2 == 0, True)
BREAK = '......##.. ..#######. #.######.. ...#####.# .#######.. ##.####... ....###.#. ..####....'
def pic(w, h, on, eyes): s = Pic(w, h); s.fill(on, SH); s.fill(eyes, WH); return s.i
def slits(x, y, gap=5, w=3, h=1): return R(x, y, w, h) | R(x+gap, y, w, h)
def disc(x, y, r, ry=None): return tidy(ell(x+.5, y+.5, r, ry))
mir = lambda on, c: {(2*c-x, y) for x, y in on}
# ----------------------------------------------------------------
def grunt(t):
    head = lambda x, y: art('...######. .########. ########## ########## ########## ########## .########. ..#######. ....####..', x, y)
    if not t:
        on = bones(9, (26, 20), (44, 11), (62, 21)) | head(8, 16) | bones(4, (31, 20), (21, 33), (26, 47)) | bones(4, (42, 16), (48, 32), (42, 47)) | bones(5, (62, 21), (75, 32), (67, 47)) | bones(5, (57, 20), (56, 34), (60, 47))
        for x, f in ((20, 0), (36, 0), (62, 0), (54, 0)): on |= art('..####. ####### #.#.#.#', x, 47)
        return pic(84, 52, on, slits(10, 20, 4, 3, 1))
    on = bones(9, (40, 24), (62, 19), (82, 27)) | head(24, 18) | bones(4, (46, 20), (32, 8), (16, 10)) | hand(16, 10, 'W') | bones(4, (50, 28), (38, 42), (22, 40)) | hand(22, 40, 'W') | bones(5, (82, 27), (96, 20), (112, 30)) | bones(5, (80, 28), (90, 41), (108, 44)) | art('##... ####. ##### .####', 111, 28) | art('####. ##### .####', 107, 43)
    return pic(120, 56, on, slits(26, 21, 4, 3, 3))
def juggler(t):
    c = 56; half = bones(6, (c+4, 76), (c+30, 78), (c+8, 90)) | bones(4, (c+4, 44), (c+18, 60), (c+34, 56)); body = prof((40, c-3, c+3), (45, c-9, c+9), (52, c-8, c+8), (66, c-5, c+5), (80, c-7, c+7), (92, c-8, c+8)); on = body | half | mir(half, c); eyes = set(); P = [(4, 34), (18, 12), (c-5, 2), (84, 12), (98, 34)]
    if not t: on |= hand(c+34, 55, 'N') | mir(hand(c+34, 55, 'N'), c) | art(BREAK, c-5, 31)
    else:
        for (x, y), a, b in zip(P, ((c-7, 46), (c-4, 42), (c, 42), (c+4, 42), (c+7, 46)), ((26, 38), (36, 28), (c, 30), (76, 28), (86, 38))): on |= bones(3, a, b, (x+5, y+10))
        on |= hand(c+34, 56, 'E') | mir(hand(c+34, 56, 'E'), c)
    for x, y in P: on -= {(a+k, b) for a, b in art(FACE.replace('o', '#'), x, y) for k in (-1, 1)}; on |= art(FACE.replace('o', '#'), x, y); eyes |= slits(x+1, y+(6 if not t else 5), 5, 3, 1 if not t else 3)
    return pic(113, 97, on, eyes)
def hollow(t):
    if not t:
        on = disc(24, 24, 16, 17) | bones(11, (34, 34), (52, 40), (58, 58), (56, 74)) | prof((74, 50, 62), (80, 48, 64)) | bones(4, (34, 40), (18, 52), (14, 70)) | hand(14, 70, 'S') | bones(4, (60, 46), (74, 58), (72, 70)) | hand(72, 70, 'S')
        for x, h in ((48, 5), (52, 8), (56, 4), (60, 7), (63, 3)): on |= R(x, 80, 2, h)
        return pic(84, 90, on, R(15, 24, 3, 3))
    c, y = 58, 34; ring = disc(c, y, 31, 32); hole = disc(c, y, 21, 22); on = ring-hole
    on |= art('..###.. .#####. .#####. .#####. ..###.. ...#...', c-3, 35) | prof((41, c-3, c+3), (45, c-7, c+7), (56, c-8, c+8), (74, c-6, c+6), (84, c-9, c+9)) | bones(4, (c-6, 60), (c-28, 74), (c-42, 70)) | hand(c-42, 70, 'W') | bones(4, (c+6, 60), (c+30, 66), (c+42, 52)) | hand(c+42, 52, 'N')
    for i, (x, h) in enumerate(((49, 5), (53, 8), (57, 4), (61, 7), (65, 3))): on |= R(x, 85, 2, h)
    on -= R(c+18, 5, 14, 13); on |= art('###..##.... #######.... ..####.#... ..#######.. #...###.... ...######.. ....####.#. ..#..#####. .....##### ......####. .....##.### ......####. ......#####', c+18, 5)     # it breaks in one place
    return pic(114, 94, on, R(c-2, 37, 2, 1) | R(c+1, 37, 2, 1))
def hanging(t):
    c = 74; on = prof((30, c-12, c+12), (42, c-14, c+14), (54, c-24, c+24), (66, c-30, c+30), (84, c-31, c+31), (92, c-29, c+29))
    for k, x in ((10, 70), (7, 50), (4, 31), (1, 11)): a = bones(5, (c+x, 0), (c+round(x*.52), 16), (c+k, 34)); on |= a | mir(a, c)
    H_ = (22, 34, 27, 42, 31, 46, 36, 50, 38, 44, 29, 37, 24)
    for i, h in enumerate(H_):
        x = c-30+i*5
        if not t: on |= R(x-1, 90, 3, h-8) | R(x, 90, 1, h)
        else: k = i-6; on |= bones(3, (x, 88), (x+k*2, 100), (x+k*5, 100+h//2+8)) | bones(1, (x+k*5, 100+h//2+8), (x+k*6, 104+h//2+8))
    if not t: return pic(149, 142, on, R(c-21, 76, 13, 2) | R(c+9, 76, 13, 2))
    eye = art('.........#########......... ......###############...... ...#####################... .#########################. ########################### .#########################. ...#####################... ......###############...... .........#########.........', c-13, 71); iris = art('..#####.. .#######. ######### ######### ######### ######### .#######. ..#####..', c-4, 69); return pic(149, 142, on, eye-iris | R(c-1, 73, 3, 3))
def strider(t):
    if not t:
        c = 60; on = prof((8, c-14, c+14), (11, c-19, c+18), (18, c-20, c+18), (22, c-14, c+13)) | art(FACE.replace('o', '#'), 30, 16)
        for a, k, f in ((c-15, 30, 22), (c-6, 50, 46), (c+4, 71, 76), (c+13, 90, 100)): on |= bones(3, (a, 20), (k, 84), (f, 150)) | R(f-3, 150, 7, 2)
        return pic(120, 153, on, slits(31, 22, 5, 3, 1))
    c = 66; on = prof((40, c-14, c+14), (43, c-19, c+18), (50, c-20, c+18), (54, c-14, c+13)) | bones(5, (c-16, 48), (c-30, 62), (c-26, 86)) | art(FACE.replace('o', '#'), c-31, 86)
    for a, k, y, f in ((c-15, 18, 12, 4), (c-6, 50, 20, 56), (c+5, 84, 20, 80), (c+14, 116, 12, 130)): on |= bones(3, (a, 44), (k, y), (f, 150)) | R(f-3, 150, 7, 2)
    return pic(136, 153, on, slits(c-30, 91, 5, 3, 3))
def tide(t):
    if not t:
        on = prof((94, 34, 60), (97, 24, 74), (100, 14, 86), (108, 8, 150)) | prof((96, 104, 128), (100, 92, 138), (108, 86, 150)); eyes = set()
        for x, k, y in ((30, 34, 76), (64, 62, 70), (114, 119, 74)): on |= bones(3, (x, 98), (k, y)) | hand(k, y, 'N')
        for x, y in ((22, 103), (44, 101), (74, 104), (104, 101), (126, 104)): eyes |= slits(x, y, 5, 3, 1)
        return pic(160, 109, on, eyes)
    out = poly(*curve([(150, 108), (148, 74), (132, 44), (104, 24), (74, 22), (48, 36), (38, 56)]), (44, 60), *curve([(44, 60), (56, 46), (74, 44), (88, 56), (88, 76), (70, 94), (8, 108)])); on = tidy(out); eyes = set()
    for a, b, w in (((44, 44), (28, 36), 'W'), ((42, 54), (34, 68), 'S'), ((62, 28), (56, 12), 'N'), ((88, 24), (90, 9), 'N'), ((116, 32), (124, 18), 'N'), ((138, 52), (150, 46), 'E')): on |= bones(3, a, b) | hand(*b, w)
    for x, y in ((66, 32), (94, 36), (112, 50), (98, 64), (122, 72), (102, 86), (128, 94)): eyes |= slits(x, y, 5, 3, 2)
    return pic(160, 109, on, eyes)
def pair(t):
    c = 66 if not t else 74; q = 0 if not t else 14; h = art(FACE.replace('o', '#'), c+1+q, 14) | bones(8, (c+10+q, 14), (c+28+q, 24), (c+38+q, 46), (c+40+q, 76)) | prof((76, c+35+q, c+45+q), (112, c+31+q, c+50+q))
    for i, x in enumerate((31, 35, 39, 43, 47)): h |= R(c+x+q, 113, 2, (5, 8, 4, 7, 3)[i])
    if not t: h |= bones(4, (c+32, 48), (c+20, 64), (c+3, 66)) | art('..## #### #### .##.', c, 64)
    else: h |= bones(4, (c+46, 48), (c+34, 66), (c+38, 84)) | hand(c+38, 84, 'S')
    on = h | mir(h, c); eyes = slits(c+2+q, 20, 5, 3, 1 if not t else 3); eyes |= mir(eyes, c)
    if t:
        for i in range(8): y = 27+i*10; w = (24, 36, 45, 48, 50, 50, 48, 48)[i]; on |= seg((c-w, y), (c-10, y+5), 1) | R(c-10, y+5, 21, 1) | seg((c+10, y+5), (c+w, y), 1)
    return pic(2*c+1, 122, on, eyes)
def ray(t):
    c = 90; eyes = set()
    if not t:
        w = poly((c, 14), (c+12, 14), (c+20, 20), (c+34, 27), (c+56, 25), (c+88, 8), (c+70, 36), (c+44, 50), (c+20, 56), (c+8, 64), (c, 68)); on = tidy(w | mir(w, c)) | bones(4, (c, 64), (c, 84)) | bones(2, (c, 84), (c-6, 106), (c+2, 128)); e = R(c+9, 26, 5, 1); return pic(181, 130, on, e | mir(e, c))
    w = poly((c, 20), (c+12, 20), (c+22, 30), (c+40, 34), (c+60, 24), (c+80, 2), (c+80, 34), (c+64, 62), (c+38, 84), (c+14, 98), (c, 102)); on = tidy(w | mir(w, c)) | bones(4, (c, 100), (c, 112)) | bones(2, (c, 112), (c-10, 122), (c-32, 124)); e = R(c+8, 30, 5, 3)
    for i, k in enumerate((14, 17, 15, 12, 8)): y = 46+i*8; e |= seg((c+7, y), (c+7+k, y+5), 2)
    return pic(181, 130, on, e | mir(e, c))
def bow(t):
    if not t:
        on = tidy(poly((20, 88), (30, 74), (50, 60), (62, 44), (84, 36), (104, 42), (112, 38), (132, 46), (148, 66), (156, 88))) | art(FACE.replace('o', '#'), 14, 77) | bones(6, (56, 60), (34, 70), (30, 86)); return pic(160, 90, on | bones(4, (26, 87), (12, 87)) | R(4, 87, 10, 2), slits(15, 83, 5, 3, 1))
    on = tidy(poly((76, 118), (82, 92), (98, 76), (122, 70), (144, 80), (156, 98), (160, 118))) | bones(13, (106, 82), (92, 52), (68, 34), (46, 34)) | disc(34, 36, 15, 17) | bones(6, (90, 90), (62, 86), (50, 108)) | art('..######.... .########... .#########.. ##.##.##.##. ##.##.##..## #..#...#...#', 44, 108)
    for i, h in enumerate((16, 24, 19, 28, 22, 32, 26, 36, 30, 38, 28)): x = 23+i*6; y = 48 if i < 5 else 40+(i-5)*3; on |= R(x, y-4, 2, h+4)
    return pic(164, 120, on, slits(22, 37, 9, 6, 2))
OLDD = [('the grunt', grunt), ('the juggler', juggler), ('the hollow', hollow), ('the hanging one, boss', hanging)]; NEWD = [('the strider', strider), ('the tide', tide), ('the pair', pair), ('the ray', ray), ('the bowing one', bow)]
if __name__ == '__main__': [f(t).save(f'{H}/frames/{f.__name__}-{q}.png') for _, f in OLDD+NEWD for t, q in enumerate(('rest', 'attack'))]
