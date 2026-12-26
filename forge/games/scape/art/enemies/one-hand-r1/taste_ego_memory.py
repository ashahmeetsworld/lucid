from hand import *
T = dict(K='08040f', D='1c1140', d='33206e', M='8f2a86', L='ff5cab', A='38e6f5', W='fff0fa')
E = dict(K='06060f', D='171c4a', d='2b3684', M='9a6a24', L='ffd555', A='7cc4ff', W='fffbe6')
Y = dict(K='0c0410', D='34113d', d='5a1d57', M='b5432c', L='ffa23f', A='2fe3cc', W='fff3d6')
T1 = dict(K='05050f', D='101238', d='1f2766', M='2b6f9a', L='5fe3ff', A='ff5cab', W='f4fdff')
T3 = dict(K='0a0416', D='5a2fb8', d='8450ea', M='b03a8f', L='ff8fd0', A='7dfcff', W='fff0fa')
E2 = dict(K='0a0508', D='3d1030', d='6b1a42', M='a8672a', L='ffcf6b', A='8fd3ff', W='fffbe6')
E3 = dict(K='07081a', D='2f49b8', d='4f74ea', M='b87a24', L='ffd95e', A='8fe6ff', W='fffbe6')
Y1 = dict(K='0a0614', D='2a1444', d='472273', M='a8387a', L='ffab4a', A='35e0d0', W='fff3d6')
Y3 = dict(K='14060f', D='c2452e', d='ee7434', M='8f2457', L='ffd98a', A='3fe6d0', W='fff6e0')
def mantis():                                               # TASTE. it stands very still by the only light in the room and holds out something small and bright. it's never been in a hurry
    a = Ink(190, 186, T1)
    for l in (((104, 108), (132, 80), (146, 164)), ((96, 112), (120, 96), (118, 172)), ((84, 110), (64, 90), (62, 162)), ((92, 114), (76, 104), (76, 174))): a.part(bones(4, *l), 0); fingers(a, l[2][0], l[2][1], (10, 170), 7, k='D')
    ab = blob((92, 108), (116, 96), (148, 104), (176, 126), (182, 140), (158, 142), (122, 132), (96, 122)); a.part(ab, 6); [a.crease((108+i*13, 100+i*5), (114+i*12, 116+i*4), (106+i*13, 129+i*2), w=3, on=ab) for i in range(5)]; wg = blob((94, 104), (118, 90), (156, 98), (184, 120), (150, 116), (116, 112)); a.part(wg, 4); a.line((100, 104), (124, 98), (160, 106), k='M', on=wg); a.line((106, 107), (130, 104), (160, 110), k='M', on=wg)
    th = tidy(tube([(98, 114), (92, 88), (80, 62), (76, 46)], 9, 6)); a.part(th, 0); a.panel((84, 60), (90, 72), (96, 92), (90, 90), (82, 70), k='M', on=th)
    hd = blob((46, 28), (58, 22), (78, 20), (98, 24), (108, 30), (100, 42), (84, 56), (74, 64), (66, 58), (54, 42)); a.part(hd, 5); a.fill(blob((46, 30), (56, 25), (62, 32), (58, 42), (50, 38)) & hd, 'L'); a.fill(blob((90, 26), (102, 27), (106, 32), (96, 42), (88, 36)) & hd, 'L'); a.cut(set(bones(2, (50, 37), (59, 28))) | set(bones(2, (92, 28), (101, 37)))); a.crease((62, 26), (72, 31), (82, 26), w=2); a.crease((74, 44), (74, 52), (74, 61), w=2)
    for p in ([(70, 24), (62, 10), (42, 4), (26, 10)], [(84, 23), (94, 8), (114, 4), (128, 12)]): q = set(pen(p)); a.fill(q, 'M'); a.body |= q
    for l, root in ((((92, 78), (112, 96), (70, 74), (56, 100)), (92, 78, 9)), (((82, 74), (92, 108), (42, 84), (34, 112)), (84, 74, 9))): a.part(bones(7, *l[:3]), 0, root=root); a.part(bones(4, l[2], l[3]), 0); [a.fill(R(l[2][0]+8+i*7, round(l[2][1]+4+i*3), 2, 3), 'L') for i in range(3)]
    dr = oval(46, 122, 7, 8); g = dr | flat((43, 116), (46, 106), (50, 116)); a.fill(ring(g), 'K'); a.fill(g, 'A'); a.fill(R(43, 119, 2, 3), 'W')
    a.light(hot=((78, 24, 20), (170, 122, 20)), motes=((34, 124, 2, 'A'), (58, 130, 1, 'A'), (40, 136, 1, 'A'), (30, 116, 1, 'A'))); return a
def spill():                                                # TASTE. somebody's reflection, climbing out. it'd like its face back
    a = Ink(200, 170, T); c = 100
    pu = blob((12, 142), (40, 126), (92, 122), (150, 124), (190, 138), (180, 156), (130, 166), (60, 165), (20, 156)); a.fill(ring(pu), 'L'); a.fill(pu, 'M'); a.fill(pu & move(pu, 3, 6), 'D'); [a.fill(ring(oval(c, 146, r_, r_*.2)) & pu, k) for r_, k in ((62, 'L'), (74, 'M'), (50, 'A'))]; a.fill(R(28, 144, 9, 1) | R(162, 152, 12, 1) | R(150, 156, 5, 1), 'A')
    b = blob((82, 58), (118, 58), (134, 76), (136, 100), (128, 122), (134, 146), (100, 152), (66, 146), (72, 122), (64, 100), (66, 76)); a.part(b, 7); [a.crease((x, 104), (x+(x-c)*.12, 122), (x+(x-c)*.3, 144), w=3, on=b) for x in (80, 92, 108, 121)]; a.panel((72, 78), (80, 70), (84, 86), (76, 104), (70, 94), k='M', on=b, kt='L')
    for s, l in ((1, ((126, 74), (170, 54), (164, 132))), (-1, ((74, 74), (30, 48), (32, 134)))): lm = tidy(tube([l[0], l[1]], 9, 6)) | tidy(tube([l[1], l[2]], 6, 5)); a.part(lm, 4, root=(l[0][0]-s*2, l[0][1]+2, 13)); a.body -= set(); [a.fill(set(bones(2, (l[2][0], l[2][1]-2), (l[2][0]+u, l[2][1]+2), (l[2][0]+round(u*1.5), l[2][1]+v))), 'L') for u, v in ((-11, 9), (-6, 13), (0, 14), (6, 13), (11, 8))]
    hd = blob((78, 36), (86, 20), (104, 16), (120, 24), (124, 44), (116, 64), (102, 76), (88, 68), (78, 52)); a.part(hd, 0, k='K', edge=None); m = blob((84, 42), (98, 38), (112, 42), (112, 58), (101, 71), (90, 64)); a.fill(m, 'M'); a.fill(m-move(m, 3, 0), 'L'); a.cut(R(87, 50, 7, 2) | R(101, 50, 8, 2) | R(94, 62, 7, 1) | R(97, 52, 1, 5)); a.fill(R(89, 50, 2, 1) | R(103, 50, 2, 1), 'W'); a.fill(R(90, 53, 1, 9) | R(105, 53, 1, 5), 'A')
    for x0, x1, y1 in ((86, 64, 96), (90, 74, 112), (96, 84, 88), (112, 120, 104), (118, 130, 116), (120, 138, 86)): h = tidy(tube([(x0+4, 24), ((x0+x1)/2+(4 if x0 > c else -4), 46), (x1, y1)], 5, 1.6)); a.part(h, 0, edge='M')
    cp = blob((78, 40), (82, 22), (100, 13), (120, 22), (126, 42), (112, 40), (102, 30), (92, 40)); a.part(cp, 5); [a.crease((101+i*2, 16), (101+i*8, 22), (101+i*11, 34), w=2, on=cp) for i in (-2, -1, 1, 2)]
    a.light(hot=((102, 22, 20), (32, 52, 14), (168, 58, 13)), shut=pu); return a
def snail():                                                # TASTE. it carries every sign that ever burned out in this street. slow. it doesn't stop for anything, walls included
    a = Ink(200, 160, T3)
    tr = blob((60, 142), (110, 136), (186, 138), (196, 146), (150, 154), (70, 154)); a.fill(tr, 'K'); a.fill(R(150, 148, 22, 1) | R(120, 151, 14, 1) | R(178, 145, 8, 1), 'A')
    ft = blob((18, 138), (24, 118), (36, 98), (50, 92), (64, 104), (76, 122), (120, 128), (162, 126), (190, 140), (150, 146), (60, 149), (26, 147)); a.part(ft, 6); [a.crease((58+i*17, 128+(i == 0)*-4), (62+i*17, 136), (56+i*17, 145), w=3, on=ft) for i in range(7)]
    cx, cy = 112, 72; bk = tidy({(x, y) for x in range(200) for y in range(160) if ((x-cx-20)/46)**2+((y-cy-2)/54)**2 < 1}); a.part(bk, 0, k='D'); [a.fill({p for p in ring(tidy({(x, y) for x in range(200) for y in range(160) if ((x-cx-j)/47)**2+((y-cy-1)/55)**2 < 1})) if p in bk}, 'M') for j in (6, 13)]; sh = tidy({(x, y) for x in range(200) for y in range(160) if ((x-cx)/48)**2+((y-cy)/56)**2 < 1}); a.part(sh, 0, black=0)
    for x, y in sh:                                         # one spiral: dark groove, dim band, and the lit tube along the middle of it
        t = math.atan2((y-cy)/.98, (x-cx)/.84); r_ = math.hypot((x-cx)/.84, (y-cy)/.98); v = (r_/15.5-t/6.283) % 1; w_ = .16+.0008*r_
        if r_ < 56 and r_ > 3: a.d[(x, y)] = 'K' if v < w_ else 'd' if v < .45 else 'L' if .56 < v < .56+.13+.05*math.sin(t*3+r_*.1) else 'D'
    a.fill(oval(cx, cy, 4, 4), 'A'); a.fill(R(cx-1, cy-1, 2, 2), 'W')
    br = flat((128, 14), (142, 22), (136, 34), (146, 44), (130, 42), (122, 52), (120, 36), (108, 30), (122, 26)); a.cut(br); a.fill({p for p in ring(br) if p in sh}, 'A'); a.fill(R(127, 28, 3, 3) | R(133, 25, 1, 1) | R(124, 40, 1, 1), 'W')   # the shell is broken, and it isn't empty
    hd = blob((14, 112), (22, 96), (38, 86), (54, 90), (62, 106), (54, 122), (36, 130), (18, 126)); a.part(hd, 5, root=(60, 116, 13))
    for l in ([(42, 92), (48, 68), (44, 40)], [(28, 96), (22, 74), (12, 54)]): st = tidy(tube(l, 4, 2.4)); a.part(st, 0, root=(l[0][0], l[0][1]+2, 5)); e = oval(l[-1][0], l[-1][1]-3, 7, 6); a.part(e, 0, edge=None); a.fill(oval(l[-1][0], l[-1][1]-2, 5, 3), 'L'); a.cut(R(l[-1][0]-6, l[-1][1]-8, 12, 5) & oval(l[-1][0], l[-1][1]-3, 6, 5)); a.fill(R(l[-1][0]-2, l[-1][1]-3, 2, 3), 'K')
    fh = blob((18, 114), (24, 100), (36, 96), (44, 106), (40, 120), (28, 125)); a.cut(fh); [a.fill(ring(q) & fh, k) for q, k in ((oval(31, 110, 8, 9), 'M'), (oval(31, 110, 4, 5), 'L'))]; a.fill(R(30, 109, 2, 3), 'A'); a.light(hot=((112, 16, 32), (66, 70, 18)), shut=tr); return a
def peacock():                                              # EGO. it opens and you're in every one of them, looking up
    a = Ink(200, 190, E); c = 100; by = 132
    for ring_, (n, L_, w0, r_) in enumerate(((13, 108, 5, 12), (10, 76, 5, 10))):
        for i in sorted(range(n), key=lambda i: -abs(i-(n-1)/2)):
            t = math.pi+.02+(i+.0)*(math.pi-.04)/(n-1); ux, uy = math.cos(t)*.82, math.sin(t); x, y = c+ux*L_, by+uy*L_*.98; st = tidy(tube([(c+ux*20, by+uy*20), (x, y)], 4, r_*.85)); a.part(st, 0, edge='M'); e = oval(x, y, r_*.86, r_); a.part(e, 0, k='K', edge=None); a.fill(ring(e) & a.body, 'K'); o = oval(x, y, r_*.72, r_*.84); a.fill(o, 'M'); a.fill(o-move(o, 2, 2), 'L'); a.cut(oval(x, y, r_*.52, r_*.62)); mo = oval(x, y, r_*.4, r_*.48); a.fill(mo-move(mo, 2, -1), 'A' if (i+ring_) % 2 == 0 else 'W')
    a.part(bones(3, (92, 150), (90, 164), (88, 178)), 0); a.part(bones(3, (108, 150), (112, 164), (110, 180)), 0); fingers(a, 88, 178, (20, 90, 160), 9, 1, edge=None); fingers(a, 110, 180, (20, 90, 160), 9, 1)
    b = blob((82, 116), (92, 102), (108, 102), (120, 118), (122, 140), (110, 156), (94, 157), (80, 142)); a.part(b, 7)
    for j in range(5): [a.fill(set(pen([(84+i*8+j % 2*4, 120+j*7), (87+i*8+j % 2*4, 123+j*7), (90+i*8+j % 2*4, 120+j*7)])) & b, 'M' if j % 2 else 'L') for i in range(5)]
    nk = tidy(tube([(100, 116), (106, 92), (92, 76), (94, 58)], 11, 6)); a.part(nk, 0, root=(100, 122, 13)); [a.crease((104, 72+i*8), (98, 75+i*8), (93, 72+i*8), w=1, on=nk) for i in range(3)]
    [(lambda q: (a.fill(q, 'L'), a.fill(oval(94+i*5, 33+abs(i)*2, 1.8, 1.8), 'W' if i == 0 else 'L')))(set(pen([(94+i*2, 44), (94+i*4, 38), (94+i*5, 34+abs(i)*2)]))) for i in (-2, -1, 0, 1, 2)]; hd = blob((82, 48), (90, 42), (102, 44), (106, 54), (98, 64), (86, 62)); a.part(hd, 3); bk = flat((85, 52), (72, 60), (87, 60)); a.part(bk, 0, k='L', edge=None); a.fill(R(89, 51, 6, 2), 'W'); a.fill(R(90, 51, 2, 2), 'K'); a.crease((87, 49), (92, 48), (98, 50), w=1)
    a.light(hot=((100, 26, 30), (26, 84, 13), (174, 84, 13))); return a
def bishop():                                               # EGO. very tall. it only moves in slants. it's already decided about you
    a = Ink(170, 200, E2); c = 86
    for l in (((76, 140), (60, 164), (66, 190)), ((98, 140), (112, 162), (104, 193))): a.part(bones(5, *l), 0); a.part(flat((l[2][0]-22, l[2][1]+6), (l[2][0]-3, l[2][1]-4), (l[2][0]+3, l[2][1]-4), (l[2][0]+4, l[2][1]+3), (l[2][0]+1, l[2][1]+6)), 2)
    cl = blob((74, 76), (98, 76), (116, 98), (130, 132), (138, 164), (118, 158), (104, 166), (86, 156), (70, 167), (54, 158), (36, 164), (44, 130), (58, 98)); a.part(cl, 7); ins = flat((86, 92), (102, 128), (112, 160), (104, 166), (86, 156), (72, 166), (62, 160), (72, 126)); ins = ins & cl; a.cut(ins); st = ((84, 108), (92, 122), (78, 130), (88, 142), (100, 150), (72, 152)); [a.line(p, q, k='A', on=ins) for p, q in zip(st, st[1:])]; [a.fill((R(x-1, y, 3, 1) | R(x, y-1, 1, 3)) & ins, 'W') for x, y in st]; a.fill({p for p in ring(ins) if p in cl and p[1] < 158}, 'L')
    for x in (60, 50, 112, 122): a.crease((86+(x-86)*.6, 100), (x, 126), (x+(x-86)*.12, 158), w=3, on=cl-ins)
    a.panel((62, 104), (68, 98), (60, 130), (50, 150), (52, 128), k='M', on=cl-ins, kt='d')
    a.part(R(77, 62, 18, 18), 0); [a.fill(R(77, y, 18, 1), 'L') for y in (68, 73)]
    for w_, y, h in ((33, 82, 9),): e = oval(c, y, w_, h); a.part(e, 0, edge=None); a.fill(e-move(e, 0, 2), 'L'); a.fill({p for p in e if p[1] > y+1 and p[0] % 5 == 0}, 'M')
    hd = blob((68, 46), (72, 30), (80, 16), (88, 8), (98, 18), (106, 34), (108, 50), (100, 62), (86, 66), (74, 61)); a.part(hd, 5); a.part(oval(88, 7, 4, 4), 0, k='L', edge=None); f = tidy(tube([(70, 56), (86, 42), (106, 30)], 5, 3.6)) & hd; a.cut(f); a.fill(ring(f) & hd, 'L'); a.fill(R(78, 47, 5, 2) | R(91, 38, 6, 2), 'W'); a.crease((76, 34), (80, 24), (86, 17), w=2, on=hd)
    for s, l in ((-1, ((62, 92), (22, 116), (74, 118))), (1, ((110, 92), (152, 118), (98, 118)))): a.part(bones(6, *l), 0, root=(l[0][0]-s*2, l[0][1]+2, 9)); [a.fill(R(l[2][0]+s*(6+i*3), l[2][1]-4, 1, 7), 'L') for i in range(2)]; [(lambda q: (a.cut(ring(q)), a.fill(q, 'd'), a.fill({p for p in q if (p[0], p[1]-1) not in q}, 'L')))(set(bones(2, (l[2][0]-s*1, l[2][1]-3+i*3), (l[2][0]-s*(7+i), l[2][1]-9+i*4), (86+s*1, l[2][1]-20+i*7)))) for i in range(4)]
    a.light(hot=((88, 12, 17), (26, 114, 13), (148, 116, 13))); return a
def lion():                                                 # EGO. it was carved to look like a king. then the king died and nobody told it to stop
    a = Ink(200, 160, E3)
    a.part(tidy(tube([(170, 128), (188, 112), (184, 84), (170, 74)], 5, 3)), 0); tf = blob((158, 62), (168, 56), (178, 64), (176, 78), (166, 80)); a.part(tf, 0, k='M', edge=None); a.fill(tf-move(tf, 2, 2), 'L')
    bod = blob((86, 78), (118, 66), (152, 78), (176, 102), (180, 132), (152, 146), (96, 146), (74, 120)); a.part(bod, 9); hn = blob((132, 108), (156, 98), (176, 112), (178, 138), (156, 146), (132, 142)); a.part(hn, 6, root=(146, 100, 11)); a.part(blob((122, 148), (132, 138), (156, 139), (162, 149)), 3)
    for (x, y), (u, v) in (((112, 82), (126, 104)), ((126, 104), (118, 124)), ((126, 104), (144, 92))): a.line((x, y), ((x+u)/2+2, (y+v)/2-3), (u, v), k='L', on=bod)
    c, y0 = 66, 66; N = 20
    for lay, (r0, r1, k) in enumerate(((34, 58, 'D'), (28, 46, 'd'))):    # the mane: carved rays, stepped like stairs
        for i in range(N): t = i/N*6.283+lay*.157; q = lambda d, o: (c+math.cos(t)*d-math.sin(t)*o, y0+(math.sin(t)*d+math.cos(t)*o)*.96); rr = r1-(i % 2)*7; a.part(flat(q(r0*.5, -5), q(rr*.68, -7), q(rr, 0), q(rr*.68, 7), q(r0*.5, 5)), 0, k=k, edge='L' if lay and i % 2 else 'M')
    for x in (44, 92): a.part(blob((x-12, 126), (x-8, 108), (x+8, 108), (x+12, 128), (x+13, 144), (x-15, 146)), 4, root=(x, 108, 8)); a.part(blob((x-20, 152), (x-15, 138), (x+10, 138), (x+15, 152)), 4); [a.crease((x+i, 143), (x+i-1, 147), (x+i-1, 151), w=1) for i in (-9, -2, 5)]
    f = blob((40, 52), (50, 38), (66, 34), (82, 38), (92, 54), (90, 72), (80, 88), (66, 98), (52, 90), (42, 72)); a.part(f, 0, k='M', edge=None); a.fill(f-move(f, -9, -2), 'M'); a.fill(f & move(f, -9, 0), 'L'); [a.part(oval(x, 38, 7, 7), 3) for x in (44, 88)]
    ms = flat((72, 33), (94, 40), (94, 64), (84, 62), (80, 52), (72, 48)); a.cut(ms & f); a.fill({p for p in ring(ms) if p in f}, 'A'); [a.fill(R(x, y, 1, 1), 'W') for x, y in ((80, 42), (87, 50), (89, 58), (84, 47))]; a.line((80, 42), (84, 47), (87, 50), (89, 58), k='A', on=ms)      # a piece of the face has gone, and there's a night sky in there
    for x, w_ in ((45, 13), (68, 13)): a.cut(flat((x, 61), (x+w_, 58), (x+w_-1, 66), (x+4, 67))); a.fill(R(x+w_//2-1, 62, 4, 1), 'W')
    nz = flat((59, 74), (71, 74), (65, 81)); a.cut(nz); a.crease((61, 58), (60, 66), (59, 73), w=1); a.crease((65, 81), (65, 85), (65, 87), w=1); a.crease((54, 91), (65, 87), (76, 90), w=2); cr = [(84, 62), (80, 70), (84, 76), (79, 86)]; a.cut({(x+i, y) for x, y in pen(cr, False) for i in (0, 1)} & f); a.fill({(x+1, y) for x, y in pen(cr, False) if y % 3 == 0} & f, 'A')
    a.light(hot=((66, 12, 26), (170, 62, 13))); return a
def step(a, cx, top, rows, w0, dw, h, sq=.0):                # stepped stone, seen a little from above: each step has a lit top
    for i in range(rows):
        w_ = w0+dw*i; y = top+i*h; a.part(flat((cx-w_, y), (cx+w_, y), (cx+w_+2, y+h), (cx-w_-2, y+h)), 0, edge=None); a.fill(R(cx-w_, y, w_*2+1, 1), 'L'); a.fill(R(cx-w_, y+1, w_*2+1, 2), 'M'); a.fill({p for p in R(cx+w_*.35, y+3, w_*.65+2, h-3) if p in a.body}, 'K'); [a.fill(R(x+(i % 2)*4, y+4, 1, h-5), 'd') for x in range(int(cx-w_+3), int(cx+w_*.35)-3, 9)]
def serpent():                                              # MEMORY. it's been going round the same day for a thousand years. it doesn't mind if you watch
    a = Ink(200, 184, Y1); W_ = 12
    def coil(p, w0, w1, ph=0):                              # patterned all the way along, in its own bands
        prev = {q: a.d[q] for q in getattr(a, 'sn', set()) if q in a.d}; c = spline(p, n=40); on = tidy(tube(p, w0, w1)); a.part(on, 0); L_ = 0; s_ = 0
        for i, (x, y) in enumerate(c[:-1]):
            L_ += math.hypot(c[i+1][0]-x, c[i+1][1]-y); w = w0+(w1-w0)*i/len(c); dx, dy = c[i+1][0]-x, c[i+1][1]-y; l = math.hypot(dx, dy) or 1; nx, ny = -dy/l, dx/l; u = (L_+ph) % 26
            for j in range(-int(w), int(w)+1):
                v = abs(j)/w; z = abs(u-13)/13; k = 'L' if abs(v-z) < .11 and v < .86 else 'A' if v+(1-z)*1.0 < .42 and v < .5 else 'd' if v < z-.15 and v < .86 else None; q = (round(x+nx*j), round(y+ny*j))
                if k and q in on: a.d[q] = k
        a.cut(ring(on, N8)); [a.d.__setitem__(q, k) for q, k in prev.items() if min(math.hypot(q[0]-p[0][0], q[1]-p[0][1]), math.hypot(q[0]-p[-1][0], q[1]-p[-1][1])) < w0+2]; a.sn = getattr(a, 'sn', set()) | on; return on
    coil([(176, 118), (150, 104), (100, 100), (52, 106), (22, 124)], 10, 11); coil([(150, 78), (128, 68), (100, 66), (70, 70), (50, 84)], 8, 9)
    step(a, 100, 22, 8, 6, 9, 16); dr = R(94, 24, 13, 13); a.cut(R(97, 26, 7, 11)); a.fill(R(99, 29, 3, 8), 'A'); a.fill(R(100, 29, 1, 8), 'W')
    coil([(22, 122), (24, 146), (66, 160), (120, 162), (168, 154), (186, 134), (176, 116)], 12, 11, 8); coil([(48, 82), (44, 98), (70, 112), (108, 114), (144, 106), (160, 88), (150, 77)], 10, 9, 4)
    nk = coil([(66, 74), (46, 66), (34, 48), (42, 28)], 9, 9, 12); hd = blob((14, 30), (24, 18), (42, 10), (58, 16), (60, 30), (48, 40), (30, 42), (16, 40)); a.part(hd, 5, root=(46, 38, 5)); a.fill(R(31, 25, 8, 3), 'L'); a.fill(R(33, 25, 2, 3), 'K'); a.crease((27, 24), (35, 21), (43, 23), w=2); a.crease((16, 37), (30, 36), (44, 33), w=2); a.line((54, 18), (50, 22), (54, 26), (50, 31), k='A', on=hd); tg = set(pen([(14, 37), (6, 42), (2, 40)])) | set(pen([(7, 42), (4, 47)], False)); a.fill(tg, 'A')
    a.light(hot=((38, 14, 20), (100, 24, 13), (184, 136, 15)), shut=ring(tg) | tg); return a
def owl():                                                  # MEMORY. it's awake for every dream anyone has out here. it opens its wings when it finds one of yours
    a = Ink(236, 176, Y); c = 100
    for s in (-1, 1):
        for i in range(8): t = math.radians(100-i*17); L_ = 74+(i > 2)*8-(i > 5)*(i-5)*7; x0, y0 = c+s*(20+i*1.6), 74-i*1.5; q = (x0+s*math.cos(math.radians(62-i*13))*L_, y0+math.sin(math.radians(62-i*13))*L_*.86); f = tidy(tube([(x0, y0), ((x0+q[0])/2, (y0+q[1])/2-3), q], 7, 6)); a.part(f, 0, edge='M'); [a.fill({p for p in f if abs(math.hypot(p[0]-x0, p[1]-y0)-L_*g) < 2.2}, k) for g, k in ((.9, 'L'), (.78, 'A' if i % 2 else 'M'), (.64, 'M'))]
        sh = blob((c+s*14, 62), (c+s*34, 48), (c+s*62, 40), (c+s*76, 44), (c+s*64, 58), (c+s*38, 74), (c+s*20, 88)); a.part(sh, 6); [a.fill(set(pen([(c+s*(24+i*10), 60-i*3), (c+s*(29+i*10), 63-i*3), (c+s*(33+i*10), 57-i*3)])) & sh, 'L') for i in range(4)]
    a.part(blob((86, 134), (114, 134), (120, 158), (108, 172), (92, 172), (80, 158)), 0); [a.crease((92+i*8, 142), (92+i*8, 156), (92+i*8, 170), w=2) for i in range(3)]
    b = blob((82, 60), (118, 60), (128, 88), (126, 118), (114, 142), (100, 148), (86, 142), (74, 118), (72, 88)); a.part(b, 0)
    for i in range(7): y = 80+i*9; w_ = 19-abs(i-2)*2; l = pen([(c-w_-2, y-6), (c-7, y+4), (c+w_-1, y-7)], False); a.fill({(x, yy+j) for x, yy in l for j in range(2)} & b, ('L', 'M', 'A', 'M')[i % 4]); a.cut({(x, yy+2) for x, yy in l} & b)
    [(a.part(bones(5, (x, 140), (x-3, 150)), 0), [a.fill(set(bones(2, (x-3, 150), (x-3+u, 156), (x-3+u, 163))), 'L') for u in (-7, 0, 7)]) for x in (88, 110)]
    hd = blob((68, 40), (76, 22), (100, 15), (124, 22), (132, 40), (126, 62), (100, 74), (74, 62)); a.part(hd, 6)
    for s in (-1, 1):
        a.part(flat((c+s*14, 21), (c+s*31, 6), (c+s*32, 34)), 0, edge='L'); x = 81.5 if s < 0 else 110.5; sq = .8 if s < 0 else 1.05
        for r_, k in ((16, 'K'), (14.5, 'L'), (12.4, 'K'), (10.6, 'M'), (9, 'K'), (7.4, 'L'), (6, 'K')): a.fill(oval(x, 43, r_*sq, r_*.98), k)
        a.fill(R(x-1, 41, 3, 3), 'A'); a.fill(R(x-1, 41, 1, 1), 'W'); 0
    a.part(flat((89, 52), (99, 52), (90, 67)), 0, k='L', edge=None); a.cut(flat((95, 53), (99, 53), (91, 66)))
    a.light(hot=((100, 16, 26), (24, 92, 20), (176, 92, 20))); a.d = {(x+18, y): v for (x, y), v in a.d.items()}; return a
def tortoise():                                             # MEMORY. a city went to sleep on its back. it walks so quietly that nobody's woken up
    a = Ink(200, 170, Y3)
    a.part(tidy(tube([(168, 130), (186, 138), (194, 134)], 5, 1.5)), 0)
    for x in (148, 82): a.part(tidy(tube([(x, 118), (x+3, 148)], 10, 9)), 0)
    b = blob((44, 122), (70, 110), (150, 108), (178, 122), (170, 138), (120, 144), (64, 142)); a.part(b, 0); sh = blob((36, 126), (46, 102), (74, 84), (112, 78), (150, 86), (176, 106), (184, 126), (150, 134), (110, 138), (66, 134)); a.part(sh, 8)
    for x in range(48, 180, 19): a.part(blob((x-9, 124), (x-5, 115), (x+7, 114), (x+11, 124), (x+5, 132), (x-6, 133)), 0, k='d'); a.fill(ring(oval(x+1, 123, 4, 4)) , 'L'); a.fill(R(x, 122, 2, 2), 'A')
    step(a, 112, 34, 5, 12, 11, 13); sd = flat((99, 34), (112, 20), (125, 34)); a.part(sd, 0, edge='L')
    a.cut(R(105, 50, 15, 23) | oval(112, 50, 7.5, 7)); a.fill(ring(R(105, 50, 15, 23) | oval(112, 50, 7.5, 7)) & a.body, 'L'); su = oval(112.5, 56, 5, 5); a.fill(su, 'A'); a.fill(R(110, 54, 2, 2), 'W'); [a.fill(R(107+i*2, 65+i*2, 11-i*4, 1), 'A') for i in range(3)]
    for x, y in ((92, 56), (134, 56), (82, 70), (144, 82), (74, 82), (94, 84), (132, 70)): a.cut(R(x-1, y, 4, 6)); a.fill(R(x, y+1, 2, 4), 'L')
    for x, y in ((62, 136), (134, 140)): lg = tidy(tube([(x+8, y-16), (x-2, y), (x-4, y+20)], 12, 10)); a.part(lg, 5, root=(x+10, y-18, 9)); [a.fill(set(pen([(x-13, y+i*7), (x-3, y+4+i*7), (x+7, y+i*7)])) & lg, 'M') for i in range(2)]; a.part(blob((x-18, y+27), (x-14, y+18), (x+4, y+18), (x+9, y+27)), 3); [a.crease((x+i, y+21), (x+i-1, y+24), (x+i-1, y+27), w=1) for i in (-10, -4, 2)]
    nk = tidy(tube([(60, 122), (42, 112), (32, 94)], 13, 10)); a.part(nk, 0, root=(66, 126, 12)); [a.crease((26+i*7, 100+i*6), (36+i*6, 105+i*4), (46+i*5, 101+i*4), w=2, on=nk) for i in range(4)]
    hd = blob((6, 82), (12, 68), (26, 60), (42, 62), (52, 76), (48, 92), (32, 100), (14, 98)); a.part(hd, 6); a.fill(R(17, 78, 8, 2), 'W'); a.fill(R(18, 78, 2, 2), 'K'); a.crease((13, 75), (21, 72), (30, 76), w=2); a.crease((14, 83), (21, 85), (28, 82), w=1); a.crease((8, 92), (20, 91), (32, 87), (38, 82), w=2); a.line((38, 66), (34, 72), (40, 77), (36, 83), k='A', on=hd); a.fill(R(28, 63, 2, 3) | R(23, 64, 2, 3), 'A')
    a.light(hot=((112, 26, 20), (24, 62, 13), (170, 98, 13))); return a
SET = [('Taste', [('the still one', mantis), ('the spill', spill), ('the slow light', snail)]), ('Ego', [('the many moons', peacock), ('the slant bishop', bishop), ('the carved king', lion)]), ('Memory', [('the long day', serpent), ('the dream keeper', owl), ('the walking city', tortoise)])]
if __name__ == '__main__':
    from hearing_smell import show
    show(SET, '/tmp/ref/h2.png')
