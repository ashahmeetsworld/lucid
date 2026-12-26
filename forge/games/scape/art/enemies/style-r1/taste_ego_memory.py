from kit34 import *
from hearing_smell import shape
NEON = dict(K='0b0614', N='1a0c2e', n='2e1548', P='ff3f8e', Q='ffa6c9', V='5a2f9e', v='8a55d6', C='3fe0e6', Y='ffd23f', W='fff6ea', S='050509')
GOLD = dict(K='0a0a1c', D='2a2a72', B='4b49b8', b='7c79e6', C='8fe6f2', G='c98a2c', Y='ffd15c', W='fbfbff', S='050509', E='7a4a20')
SUN = dict(K='1c0a1e', N='2b1030', n='46194a', O='ff7a2f', o='c9472f', Y='ffc93f', W='fff3d6', P='e0418a', T='1fa89a', t='14707a', d='0f4550', V='6b3fb5', R='8c2f3a', L='8be0c0', v='8f5ad6')
def cat():                                                  # glow. too tall for the street. the neon only catches its edge
    a = Art(134, 156, NEON); a.fill(oval(72, 142, 52, 11), 'N'); a.fill(dash(72, 142, 52, 11, 12, 4), 'P'); a.fill(dash(72, 142, 36, 7, 7, 5, 3), 'V')
    far = [tube([(66, 52), (64, 90), (67, 131)], 3, 2), tube([(89, 50), (89, 90), (90, 132)], 3, 2)]; near = [tube([(56, 54), (50, 94), (54, 142)], 4.2, 2.2), tube([(78, 56), (76, 98), (80, 146)], 4, 2.2), tube([(101, 54), (103, 98), (100, 145)], 4, 2.2), tube([(114, 48), (121, 88), (118, 139)], 4, 2.2)]
    for f in far: a.fill(ring(f), 'V'); a.fill(f, 'K')
    tail = tube([(112, 40), (126, 28), (124, 10), (110, 6), (106, 16), (114, 20)], 4.6, 1.8); body = blob((44, 40), (54, 28), (76, 25), (100, 27), (116, 36), (117, 50), (100, 60), (74, 61), (52, 58)); neck = tube([(56, 42), (40, 42), (30, 54), (28, 70)], 10, 8); head = tidy(blob((14, 72), (18, 64), (30, 62), (40, 66), (43, 76), (36, 87), (28, 91), (19, 86)) | flat((15, 72), (11, 52), (25, 63)) | flat((32, 62), (43, 51), (43, 74)))
    for m, bl, sp in ((tail, ((126, 24, 2.6), (112, 6, 2.4)), ((130, 14, 2), (103, 4, 2), (100, 9, 1), (131, 30, 1))), (near[0], ((50, 100, 2.4),), ((45, 88, 2), (44, 112, 1))), (near[1], ((76, 90, 2),), ()), (near[2], ((97, 104, 2.4),), ((103, 92, 1),)), (near[3], ((121, 84, 3),), ((126, 74, 2), (126, 96, 2), (123, 108, 1)))): swell(m, 'P', a, bl, sp, core='Q', shut=set().union(*[ring(f, N8) | f for f in far+[n for n in near if n is not m]]) | body); a.fill(m, 'N')
    bn = tidy(body | neck); swell(bn, 'P', a, ((40, 30, 3), (62, 26, 3.8), (94, 26, 2.6), (22, 48, 2.6)), ((50, 18, 2), (56, 22, 1), (70, 17, 3), (90, 19, 1), (33, 23, 2), (16, 42, 1)), core='Q'); a.fill(bn, 'N'); a.fill((blob((56, 32), (76, 28), (100, 30), (110, 38), (90, 42), (66, 41))) & bn, 'n'); [a.fill(m & R(0, 40, 140, 24) & body, 'N') for m in near]
    for x, y in ((66, 48), (84, 52), (100, 46), (74, 36), (92, 35), (108, 52), (58, 50)): a.fill(R(x, y, 1, 1), 'v')
    swell(head, 'P', a, ((12, 56, 2), (43, 56, 2)), ((7, 48, 2), (46, 46, 2)), core='Q'); a.fill(head, 'K')
    for x, d in ((17, 0), (30, 1)): a.fill(shape_at('..####.. .######. ######## ######## .######. ..####..', x, 72), 'Y'); a.fill(R(x+3+d, 73, 2, 4), 'K'); a.fill(R(x+2, 73, 1, 1), 'W')
    a.fill(R(27, 83, 3, 1) | R(28, 84, 1, 1), 'P'); return a
shape_at = lambda m, x, y: move(shape(m), x, y)
def umbrella():                                             # shadow. it opens over you. nothing holds the handle
    a = Art(122, 140, NEON); c = 61; top = tidy(fillpoly(spline([(c-50, 52), (c-44, 32), (c-24, 14), (c, 8), (c+24, 14), (c+44, 32), (c+50, 52)]))); on = top | R(c-1, 2, 3, 8)
    for i, w in enumerate((-50, -30, -10, 10, 30)): on |= flat((c+w, 50), (c+w+20, 50), (c+w+17, 57+(i in (1, 2, 3))*3), (c+w+10, 54+(i in (1, 2, 3))*4), (c+w+3, 57+(i in (1, 2, 3))*3))
    for x, L, b in ((-47, 40, -3), (-37, 62, -4), (-28, 50, 0), (-21, 72, -3), (17, 70, 3), (28, 54, 0), (38, 64, 4), (47, 38, 3)): on |= bones(2, (c+x, 54), (c+x+b, 54+L//2), (c+x, 54+L)) | R(c+x-2, 54+L, 4, 4)
    on |= bones(4, (c, 52), (c, 92), (c, 114)) | tidy(tube([(c, 112), (c-2, 121), (c-9, 124), (c-15, 120), (c-16, 113)], 2, 2)); on = shred(on, {16: (2, 0), 17: (5, 1), 18: (0, 3), 19: (7, 2), 20: (7, 2), 21: (-3, 0), 22: (4, 1), 23: (9, 3), 24: (1, 0), 25: (5, 2), 26: (-2, 0), 27: (3, 1)})
    a.fill(on, 'S'); a.cut(set(pen([(c-1, 12), (c-14, 30), (c-19, 50)])) | set(pen([(c+1, 12), (c+14, 30), (c+19, 50)])) | set(pen([(c-6, 12), (c-28, 30), (c-38, 50)])), 'N')
    for x, y in ((c-26, 40), (c-3, 36), (c+22, 40)): a.fill(shape_at('.#####. ####### .#####.', x, y), 'W'); a.fill(R(x+3, y, 2, 2), 'S')
    return a
def rabbit():                                               # cut. it sleeps round the hole you fell down
    a = Art(152, 126, NEON); hole = oval(84, 84, 38, 19); body = blob((28, 82), (34, 60), (56, 46), (88, 42), (122, 50), (143, 70), (145, 92), (128, 110), (92, 119), (54, 116), (34, 102)); a.fill(body, 'V'); a.fill(body & move(body, 0, -14), 'v'); a.fill(body-move(body, -11, -2)-R(0, 0, 80, 130), 'V')
    for p in ([(110, 50), (120, 62), (124, 76)], [(122, 54), (133, 68), (133, 84)], [(134, 64), (140, 78), (137, 92)], [(76, 47), (92, 52), (104, 60)], [(130, 94), (116, 106), (98, 113)], [(136, 98), (122, 111), (108, 116)], [(60, 110), (76, 114), (90, 114)], [(92, 45), (106, 52), (114, 62)], [(48, 106), (62, 113), (72, 118)]): a.cut(set(pen(p)) | (move(pen(p), 0, 1) if p[0][0] in (110, 122, 130) else set()))
    a.fill(ring(hole, N8), 'K'); a.fill(hole, 'K')
    for i, k in enumerate(('V', 'v', 'P', 'P', 'Q')): e = oval(84, 84+i*1.6, 34-i*6.2, 16.4-i*3); q = e-oval(84, 84+i*1.6+1.4, 33-i*6.2, 16-i*3); a.fill({p for p in q if sum((p[0]+x, p[1]+y) in q for x, y in N8) > 0 and p[1] < 86+i*1.6}, k)
    a.fill(oval(84, 91, 4, 2), 'W')
    for pts, f, sh in (([(47, 52), (56, 26), (74, 8), (88, 8), (86, 22), (70, 40), (58, 58)], 'V', 0), ([(36, 54), (32, 28), (40, 6), (52, 2), (57, 16), (54, 40), (50, 56)], 'v', 1)): e = blob(*pts); a.fill(ring(e), 'K'); a.fill(e, f); q = blob(*[(x*.62+(48 if sh else 68)*.38-(1 if sh else 0), y*.7+9) for x, y in pts]) & e; a.fill(q, 'K' if sh else 'n'); a.fill(q-move(q, 2, 0) if sh else set(), 'P')
    head = blob((22, 62), (32, 52), (50, 51), (64, 60), (67, 75), (56, 86), (38, 90), (22, 86), (14, 75)); a.fill(ring(head, N8), 'K'); a.fill(head, 'v'); a.fill(head-move(head, 0, -8), 'V'); a.fill(head-move(head, 1, 5) & R(20, 48, 40, 14), 'C') if 0 else None
    a.cut(set(pen([(37, 70), (44, 74), (52, 71)])) | move(pen([(37, 70), (44, 74), (52, 71)]), 0, 1) | set(pen([(20, 70), (23, 73), (27, 71)])) | move(pen([(20, 70), (23, 73), (27, 71)]), 0, 1)); a.fill(R(25, 78, 5, 2) | R(26, 80, 3, 1), 'P'); a.cut(R(27, 81, 1, 3) | R(23, 84, 4, 1) | R(28, 84, 6, 1)); a.cut(set(pen([(54, 60), (58, 70), (54, 82)]))); [a.fill(set(pen(p, False)), 'C') for p in ([(35, 80), (48, 78)], [(35, 83), (47, 84)])]
    for x, w in ((38, 24), (62, 20)): p = blob((x, 104), (x+4, 98), (x+w-4, 98), (x+w, 105), (x+w-3, 112), (x+3, 112)); a.fill(ring(p), 'K'); a.fill(p, 'v'); a.fill(p-move(p, 0, -5), 'V'); a.cut(R(x+7, 106, 1, 5) | R(x+13, 106, 1, 5)); a.fill(R(x+4, 100, 6, 1), 'C')
    a.fill(set(pen([(84, 43), (98, 45), (112, 49)])) | R(38, 10, 1, 12) | R(30, 58, 8, 1), 'C'); a.fill(R(39, 12, 1, 5) | R(31, 58, 4, 1) | R(90, 44, 5, 1), 'W'); return a
def knight():                                               # block. a carved piece the size of a door, seen from a little above
    a = Art(112, 146, GOLD); c = 56
    b1 = oval(c, 128, 42, 12) | R(c-42, 120, 85, 9) | oval(c, 120, 42, 12); t1 = oval(c, 119, 42, 11); b2 = oval(c, 114, 33, 9) | R(c-33, 106, 67, 9) | oval(c, 106, 33, 9); t2 = oval(c, 105, 33, 8.5); b3 = oval(c, 100, 26, 7) | R(c-26, 95, 53, 6) | oval(c, 95, 26, 7)
    neck = tidy(fillpoly(spline([(c-24, 98), (c-16, 84), (c-14, 70), (c-22, 62)])+spline([(c-22, 62), (c-36, 66), (c-44, 60), (c-44, 50), (c-30, 36), (c-20, 20), (c-8, 12)])+[(c-6, 2), (c+3, 12)]+spline([(c+3, 12), (c+20, 22), (c+30, 44), (c+30, 70), (c+25, 98)])))
    neck |= oval(c, 97, 25, 6) & R(0, 96, 120, 20); mane = set().union(*[flat((c+6+i*5, 12+i*11), (c+17+i*4-(i > 3)*3, 9+i*11), (c+21+i*4-(i > 3)*4, 20+i*11), (c+9+i*4, 26+i*11)) for i in range(6)]); allb = b1 | b2 | b3 | neck | mane; a.fill(ring(allb), 'W')
    a.fill(b1, 'G'); a.fill(R(c-42, 124, 85, 3) & b1, 'E'); a.fill(t1, 'Y'); a.fill(b2, 'D'); a.fill(t2, 'B'); a.fill(b3, 'G'); a.fill(oval(c, 94, 26, 6.6), 'Y')
    a.fill(neck, 'B'); a.fill(neck-move(neck, -11, 0), 'D'); a.fill(neck & flat((c-46, 56), (c-20, 24), (c-6, 14), (c+2, 14), (c-8, 32), (c-26, 50), (c-42, 60)), 'b'); a.fill(ring(mane) & neck, 'D'); a.fill(mane, 'D')
    for i in range(6): m = flat((c+6+i*5, 12+i*11), (c+17+i*4-(i > 3)*3, 9+i*11), (c+21+i*4-(i > 3)*4, 20+i*11), (c+9+i*4, 26+i*11)); a.fill(ring(m) & mane, 'K'); a.fill(m, 'B' if i % 2 else 'b'); a.fill(m-move(m, -4, -2), 'D')
    a.fill(bones(4, (c-34, 38), (c-26, 56), (c-24, 63)) & neck, 'Y'); a.fill(bones(3, (c-28, 50), (c-6, 40), (c+4, 24)) & neck, 'Y'); a.fill(oval(c-24, 51, 4, 4) & neck, 'G'); a.fill(R(c-26, 49, 2, 2), 'W')
    ey = blob((c-17, 32), (c-10, 27), (c-4, 30), (c-10, 35)); a.fill(ring(ey), 'K'); a.fill(ey, 'W'); a.fill(R(c-12, 29, 3, 5), 'K'); a.cut(R(c-41, 53, 3, 2), 'K'); a.cut(pen([(c-43, 60), (c-36, 59), (c-30, 61)]), 'K'); a.cut(pen([(c-13, 72), (c-6, 80), (c-7, 92)]), 'D'); a.cut(pen([(c+2, 66), (c+7, 78), (c+4, 92)]), 'D'); a.fill(flat((c-6, 6), (c-6, 12), (c-2, 12)), 'b')
    for x in range(c-36, c+37, 9): a.fill(R(x, 126+round((1-((x-c)/42)**2)**.5*9)-3, 3, 3) & b1, 'Y')
    return a
def archer():                                               # shadow. it has already let go
    a = Art(112, 112, GOLD); c = 62
    hood = tidy(fillpoly(spline([(c-11, 26), (c-9, 12), (c+2, 5), (c+12, 9), (c+15, 24), (c+12, 32)])+[(c-7, 32)])) | flat((c+8, 8), (c+21, 6), (c+14, 20)); cape = tidy(fillpoly([(c-6, 30), (c+12, 30), (c+18, 44), (c+23, 66), (c+36, 92), (c+27, 90), (c+25, 98), (c+17, 91), (c+11, 101), (c+5, 92), (c-3, 98), (c-6, 88), (c-11, 60), (c-11, 40)]))
    on = hood | cape | bones(5, (c-6, 38), (c-24, 36), (c-41, 36)) | bones(4, (c+9, 46), (c+28, 36), (c+8, 34), (c-3, 35)) | R(c-6, 33, 5, 5) | R(c-45, 33, 5, 7)
    bow = bones(3, (c-34, 2), (c-43, 10), (c-47, 24), (c-44, 36), (c-47, 48), (c-43, 62), (c-34, 71)); on |= bow; on = shred(on, {82: (2, 0), 83: (5, 1), 84: (0, 2), 85: (7, 1), 86: (7, 2), 87: (-2, 0), 88: (4, 1), 89: (9, 3), 90: (3, 1), 91: (6, 2)}, 7)
    a.fill(on, 'S'); a.fill({(c-34+round(i*.94), 2+i) for i in range(34)} | {(c-34+round(i*.94), 70-i) for i in range(34)}, 'C'); a.fill(R(c-58, 35, 60, 1), 'W'); a.fill(flat((c-61, 35), (c-55, 32), (c-55, 38)), 'W'); a.fill(R(c-9+1, 21, 5, 2) | R(c+1, 21, 5, 2), 'W'); return a
def champion():                                             # cut. plates with nobody inside, and the black is what shows between them
    a = Art(108, 126, GOLD); c = 50
    P = lambda k, *p: a.fill(flat(*p), k)
    for d, q in ((-1, 0), (1, -3)):                          # legs: one forward, one back
        x = c+d*11; y = q; P('B' if d < 0 else 'D', (x-8, 78+y), (x+7, 78+y), (x+6, 92+y), (x-6, 92+y)); P('b' if d < 0 else 'B', (x-6, 94+y), (x+6, 94+y), (x+4, 100+y), (x-4, 100+y)); P('B' if d < 0 else 'D', (x-6, 102+y), (x+6, 102+y), (x+7, 114+y), (x-7, 114+y)); P('b' if d < 0 else 'B', (x-9, 116+y), (x+6, 116+y), (x+7, 121+y), (x-12, 121+y)); a.fill(R(x-5, 103+y, 2, 10), 'C' if d < 0 else 'B')
    P('B', (c-20, 66), (c-3, 70), (c-4, 82), (c-23, 79)); P('b', (c-1, 70), (c+7, 70), (c+8, 84), (c-2, 84)); P('D', (c+9, 70), (c+21, 65), (c+24, 77), (c+10, 82)); P('Y', (c-18, 60), (c+18, 60), (c+19, 64), (c-19, 64)); a.fill(R(c-3, 59, 7, 6), 'W'); a.fill(R(c-1, 61, 3, 2), 'G')
    P('b', (c-19, 36), (c-2, 39), (c-2, 57), (c-16, 57)); P('B', (c, 39), (c+18, 36), (c+16, 57), (c, 57)); P('D', (c+10, 38), (c+18, 36), (c+16, 57), (c+10, 57)); a.cut(pen([(c-18, 46), (c-9, 49), (c-2, 47)])); a.cut(pen([(c, 47), (c+8, 49), (c+17, 45)])); a.cut(pen([(c-15, 53), (c-8, 55), (c-2, 53)])); a.fill(R(c-16, 39, 1, 6) | R(c-15, 39, 6, 1), 'W')
    for d in (-1, 1):
        s = blob((c+d*14, 30), (c+d*23, 26), (c+d*33, 32), (c+d*34, 42), (c+d*24, 43), (c+d*16, 38)); a.fill(ring(s, N8), 'K'); a.fill(s, 'B' if d < 0 else 'D'); a.fill(s-move(s, 0, 5), 'b' if d < 0 else 'B'); a.cut(pen([(c+d*17, 37), (c+d*25, 36), (c+d*34, 38)]))
    P('B', (c-32, 46), (c-24, 45), (c-25, 58), (c-33, 58)); P('b', (c-34, 60), (c-25, 60), (c-27, 72), (c-34, 72)); a.draw('..bbbbbb. .bbbbbbbb bbKbbKbbK bbKbbKbbK BBBBBBBB. .BBBBBB..', c-37, 74)
    blade = {(c-35+j, y) for y in range(80, 122) for j in range(4 if y < 116 else max(1, 4-(y-116)))}; a.fill(blade, 'C'); a.fill({p for p in blade if p[0] == c-35}, 'W'); a.fill(R(c-41, 78, 16, 3), 'Y'); a.fill(R(c-34, 82, 1, 32), 'B')
    helm = blob((c-11, 24), (c-12, 12), (c-4, 4), (c+6, 4), (c+13, 12), (c+12, 24), (c+4, 32), (c-5, 32)); a.fill(ring(helm, N8), 'K'); a.fill(helm, 'B'); a.fill(helm-move(helm, 1, 7), 'b'); a.fill(helm-move(helm, -5, 0), 'D'); a.cut(R(c-10, 17, 18, 3) | R(c-2, 19, 2, 11) | R(c-7, 23, 1, 5) | R(c-5, 24, 1, 5) | R(c+3, 24, 1, 5) | R(c+5, 23, 1, 5)); a.fill(R(c-7, 18, 2, 1) | R(c+2, 18, 2, 1), 'W'); a.fill(R(c-7, 8, 5, 1), 'W')
    pl = blob((c, 5), (c+6, -1), (c+18, 2), (c+28, 12), (c+29, 24), (c+22, 16), (c+12, 9), (c+4, 9)); pl = {(x, y+1) for x, y in pl if y >= -1}; a.fill(ring(pl), 'K'); a.fill(pl, 'C'); a.fill(pl & move(pl, 0, 4), 'b'); a.cut(pen([(c+6, 6), (c+16, 9), (c+25, 18)]))
    sh = oval(c+31, 66, 19, 21); a.fill(ring(sh, N8), 'K'); a.fill(sh, 'B'); a.fill(sh-move(sh, 3, 3), 'b'); i_ = oval(c+31, 66, 14, 16); a.fill(ring(i_), 'K'); a.fill(i_, 'D'); a.fill(sh-move(sh, -3, -2), 'D'); st = [(c+24, 57), (c+34, 60), (c+38, 70), (c+29, 76), (c+25, 68)]; a.fill(set(pen(st+[st[0]], False)), 'B'); [a.fill(R(x-1, y, 3, 1) | R(x, y-1, 1, 3), 'W' if k == 1 else 'C') for k, (x, y) in enumerate(st)]
    a.fill(close(set(a.d), 2)-set(a.d), 'K')
    return a
def sun():                                                  # flame. small. it sat down, and the rays are only fire
    a = Art(56, 58, SUN); c, y = 28, 30
    for i in range(20):
        t = i/20*6.2832
        if math.sin(t) > .5: continue                       # it's sitting, so nothing comes out underneath
        L = 23 if i % 2 else 18; dx, dy = math.cos(t), math.sin(t)
        for k in range(12, L): x_, y_ = round(c+dx*k), round(y+dy*k); a.fill(R(x_, y_, 2, 2), 'o' if k < 15 else 'O' if k < 19 else 'Y')
    fire(a, c, y-8, (3, 7, 5, 11, 8, 15, 19, 13, 16, 9, 11, 5, 6, 3), 'OOYW'); a.fill(oval(c, y, 14, 13.5), 'o'); d = oval(c, y, 12, 11.6); a.fill(d, 'Y'); a.fill(d-move(d, -2, -3), 'O'); a.fill(blob((c-8, y-6), (c-2, y-9), (c+3, y-7), (c-3, y-4)), 'W')
    a.fill(R(c-8, y, 5, 1) | R(c-9, y-1, 1, 1) | R(c+1, y, 6, 1) | R(c+7, y-1, 1, 1) | R(c-2, y+5, 4, 1), 'R'); a.fill(R(c-2, y+1, 1, 3), 'O')
    seat = oval(c, 49, 20, 6); a.fill(ring(seat), 'd'); a.fill(seat, 'T'); a.fill(seat-move(seat, 0, -4), 't'); a.fill(oval(c, 45, 10, 2) & seat, 'd'); [a.fill(R(x, 49, 4, 2), 'L') for x in (c-14, c-2, c+10)]
    return a
def dreamer():                                              # block. a tower that lay down inside itself. you see its roof, because you're above it
    a = Art(118, 146, SUN); c = 58
    F = flat((c-26, 40), (c+14, 40), (c+16, 128), (c-28, 128)); S = flat((c+14, 40), (c+30, 32), (c+33, 118), (c+16, 128)); roof = flat((c-34, 41), (c-14, 20), (c+30, 20), (c+40, 32), (c+20, 41)); rf = flat((c-34, 41), (c+20, 41), (c+20, 47), (c-34, 47)); rs = flat((c+20, 41), (c+40, 32), (c+40, 38), (c+20, 47)); cap = flat((c-8, 24), (c+2, 10), (c+16, 10), (c+22, 24))
    A = bones(8, (c-28, 74), (c-44, 74), (c-44, 98)); HA = flat((c-50, 98), (c-38, 98), (c-37, 110), (c-42, 114), (c-50, 110)); B_ = bones(8, (c+32, 70), (c+48, 74), (c+48, 92)); HB = flat((c+43, 92), (c+54, 92), (c+54, 106), (c+48, 108), (c+42, 104)); foot = flat((c-34, 128), (c+18, 128), (c+40, 116), (c+40, 124), (c+20, 138), (c-34, 138))
    allb = F | S | roof | rf | rs | cap | A | HA | B_ | HB | foot; a.fill(ring(allb), 'W'); a.fill(B_, 't'); a.fill(HB, 'T'); a.fill(foot, 'o'); a.fill(flat((c-34, 128), (c+18, 128), (c+40, 116), (c+30, 114), (c+16, 126), (c-30, 126)), 'O'); a.fill(R(c-34, 132, 54, 2) & foot, 'R')
    a.fill(F, 'T'); a.fill(S, 't')
    for r in range(8):                                      # brickwork, one tone darker, and it follows the corner round
        y = 50+r*11; a.cut(R(c-30, y, 45, 1) & F, 't'); a.cut({(x, y-round((x-c-14)*.5)) for x in range(c+15, c+34)} & S, 'd')
        for x in range(c-24+(r % 2)*7, c+14, 14): a.cut(R(x, y-10, 1, 10) & F, 't')
        x = c+20+(r % 2)*6; a.cut({(x, yy) for yy in range(y-13, y-3)} & S, 'd')
    a.fill(roof, 'O'); a.fill(rf, 'o'); a.fill(rs, 'R'); [a.cut(pen([(c-26+k*11, 40), (c-8+k*8, 21)], False), 'o') for k in range(5)]; a.fill(cap, 'Y'); a.fill(flat((c+9, 10), (c+16, 10), (c+22, 24), (c+13, 24)), 'O'); a.fill(R(c+1, 4, 5, 6), 'W')
    fc = flat((c-22, 54), (c+9, 54), (c+9, 80), (c-22, 80)); a.fill(fc, 'L'); a.fill(ring(fc) & F, 'd'); [a.fill(set(pen(p)) | move(pen(p), 0, 1), 'd') for p in ([(c-19, 64), (c-14, 67), (c-9, 64)], [(c-3, 64), (c+2, 67), (c+7, 64)])]; a.fill(R(c-7, 66, 3, 6), 'T'); a.fill(R(c-9, 75, 8, 1) | R(c-10, 74, 1, 1), 'd'); a.fill(R(c-20, 70, 4, 2) | R(c+5, 70, 4, 2), 'O')
    dr = fillpoly([(c-16, 126), (c-16, 104)]+spline([(c-16, 104), (c-12, 95), (c-6, 92), (c, 95), (c+4, 104)])+[(c+4, 126)]); a.fill(ring(dr, N8) & (F | foot), 'Y'); a.fill(dr, 'N'); a.fill(dr & flat((c-16, 126), (c+4, 126), (c, 114), (c-12, 114)), 'P'); m = oval(c-6, 105, 5, 5); a.fill(m, 'W'); a.fill(m & move(oval(c-6, 105, 5, 5), 4, 0), 'Y')
    a.fill(A, 'T'); a.fill(A-move(A, 0, -3)-move(A, -2, 0), 't'); a.fill(HA, 'L'); [a.fill(R(x, 105, 1, 7) & HA, 'T') for x in (c-47, c-44, c-41)]; a.fill(R(c-48, 92, 8, 3), 'Y'); a.fill(R(c+44, 86, 8, 3), 'O'); [a.fill(R(x, 99, 1, 7) & HB, 't') for x in (c+46, c+50)]
    return a
def home():                                                 # glow. a way in, and somebody holding it open
    a = Art(150, 148, SUN); c = 75
    arch = tidy(fillpoly([(c-44, 118)]+spline([(c-44, 118), (c-45, 62), (c-34, 30), (c, 14), (c+34, 30), (c+45, 62), (c+44, 118)])))
    path = flat((c-27, 112), (c+27, 112), (c+50, 142), (c-50, 142)); swell(arch, 'O', a, ((c-45, 70, 4.4), (c-38, 36, 4), (c-12, 15, 3), (c+20, 18, 4.6), (c+42, 48, 3.4), (c+46, 88, 4.4), (c-45, 104, 3)), ((c-56, 60, 3), (c-54, 72, 2), (c-50, 28, 3), (c-44, 22, 1), (c-18, 5, 2), (c-8, 7, 1), (c+28, 7, 3), (c+36, 12, 2), (c+52, 42, 2), (c+56, 50, 1), (c+55, 80, 3), (c+53, 96, 2), (c-55, 96, 2), (c-53, 110, 1), (c+38, 24, 1)), core='Y'); a.fill(arch, 'N'); a.fill(blob((c-38, 60), (c-28, 34), (c, 21), (c+28, 34), (c+38, 60), (c+30, 48), (c, 32), (c-30, 48)) & arch, 'n')
    door = tidy(fillpoly([(c-27, 114)]+spline([(c-27, 114), (c-28, 70), (c-20, 50), (c, 41), (c+20, 50), (c+28, 70), (c+27, 114)]))); e = ring(door); a.fill(e | ring(door | e), 'P'); a.fill(door, 'K'); [a.fill(oval(x, y, r, r)-door, 'P') for x, y, r in ((c-28, 80, 3), (c+17, 46, 3), (c+29, 96, 2.6), (c-16, 46, 2))]
    m = oval(c, 68, 13, 13); a.fill(ring(m), 'O'); a.fill(m, 'W'); a.fill(m-move(m, -4, -3), 'Y'); a.fill(set(pen([(c-8, 66), (c-5, 68), (c-2, 66)])) | set(pen([(c+2, 66), (c+5, 68), (c+8, 66)])) | R(c-2, 74, 5, 1), 'R'); [a.fill(R(x, y, 1, 1), 'W') for x, y in ((c-20, 62), (c+19, 60), (c-17, 88), (c+16, 92), (c+21, 78), (c-22, 98))]
    a.fill(path, 'n')
    ys = [112, 116, 121, 128, 135, 143]
    for r in range(5):
        for y in range(ys[r], ys[r+1]):
            f = (y-112)/30; w = 27+23*f
            for x in range(c-60, c+61):
                q = (x-c+w)/(2*w)*6
                if 0 <= q < 6 and (x, y) in path: a.d[(x, y)] = 'W' if (int(q)+r) % 2 else 'V'
    HD = 'O...O..O. nO.OnOOnO nnOOnOnnO .nnnnnnnO OOnnnnnO. nnnnnnnO. .nnnnnO.. ..nnnnO..'; sides = ((0, 54, 0, (12, 17, 18, 13)), (4, 88, 0, (15, 16, 12, 9)), (2, 66, 1, (9, 15, 19, 16)), (-3, 90, 1, (17, 14, 11, 8)))
    for x, y, d, LN in sides:                                   # fingers come round the frame. lit along one side only
        s = -1 if d else 1; base = c-39-x if not d else c+39+x; back = oval(base, y+8, 7, 9); a.fill(ring(back), 'K'); a.fill(back, 'V'); a.fill(back & oval(base-s*2, y+6, 6, 7), 'v')
        for k, L in enumerate(LN):
            f = tidy(seg((base+s*3, y+k*5), (base+s*(3+L//2), y+k*5-1), 4) | seg((base+s*(3+L//2), y+k*5-1), (base+s*(3+L), y+k*5+1), 4)); f -= {(base+s*(3+L), y+k*5-1), (base+s*(3+L), y+k*5+2)}; a.fill(ring(f), 'K'); a.fill(f, 'V'); a.fill({p for p in f if (p[0]-base)*s > L-1}, 'O'); a.fill({p for p in f if (p[0]-base)*s < L-1 and (p[0], p[1]-1) not in f}, 'v')
    return a
SET = [('Taste', [('the umbrella', umbrella, 'shadow'), ('the cat', cat, 'glow'), ('the rabbit hole', rabbit, 'cut')]), ('Ego', [('the archer', archer, 'shadow'), ('the champion', champion, 'cut'), ('the knight', knight, 'block')]), ('Memory', [('the sitting sun', sun, 'flame'), ('the dreamer', dreamer, 'block'), ('the way home', home, 'glow')])]
if __name__ == '__main__':
    o = Image.new('RGB', (2000, 1980), (18, 26, 40))
    for r, (_, L) in enumerate(SET):
        x = 10
        for n, f, t in L: i = f().img(); i = i.resize((i.width*4, i.height*4), 0); o.paste((200, 110, 150), (x, r*660, x+i.width, r*660+655)) if t == 'shadow' else 0; o.paste(i, (x, r*660+650-i.height), i); x += i.width+60
    o.save('/tmp/ref/t2.png')
