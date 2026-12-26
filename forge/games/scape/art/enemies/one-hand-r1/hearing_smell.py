from hand import *
H = dict(K='05060f', D='141a3a', d='26316a', M='1c8a8c', L='5dffc4', A='ff9d4a', W='f2fff4')
S = dict(K='07080a', D='1f1838', d='3a2a5c', M='5d8f22', L='c6f53a', A='ff5f9e', W='fdffe0')
# the three in each dungeon take the SAME whole hand three ways: mostly in the dark, half lit, and full colour (the body itself wears the colour, the pale line goes round it)
H3 = dict(K='05060f', D='2b3fa6', d='4a6be0', M='1fa3a0', L='7dffd6', A='ff9d4a', W='f6fff8')
S2 = dict(K='07080a', D='17332c', d='24523f', M='6a9a1e', L='d3f53a', A='ff5f9e', W='fdffe0')
S3 = dict(K='0d0712', D='8a2f6d', d='c24a86', M='7f9f2a', L='e6f58a', A='ffb03a', W='fffbe6')
def train():                                                # HEARING, the fire skulls. a long low body going past in the dark; its skulls light one after another, so the sound seems to walk
    a = Ink(200, 150, H); path = spline([(186, 122), (158, 132), (120, 128), (104, 108), (124, 90), (146, 72), (134, 46), (100, 34), (66, 44), (50, 68)], n=30); T = len(path); idx = [int(T*f) for f in (.03, .13, .23, .33, .43, .53, .63, .73, .83, .92)]
    for j, i in enumerate(idx):
        x, y = path[i]; z = 9+j*.75; g = blob((x-z*1.25, y+2), (x-z*.8, y-z*.75), (x, y-z), (x+z*.8, y-z*.75), (x+z*1.25, y+2), (x+z*.8, y+z*.8), (x, y+z), (x-z*.8, y+z*.8))
        if j < 4: [(lambda l: (a.fill(l, 'D'), a.body.update(l)))(bones(2, (round(x+s*z*.8), round(y+4)), (round(x+s*(z+7)), round(y-1)), (round(x+s*(z+10)), round(y+13)))) for s in (-1, 1)]
        else: [(lambda l: (a.fill(l, 'D'), a.body.update(l)))(bones(2, (round(x+s*z*.9), round(y+2)), (round(x+s*(z+9)), round(y+3+j)), (round(x+s*(z+6)), round(y+14)))) for s in (-1, 1)]
        a.part(g, 5)
    for j, i in enumerate(idx[:-1]):
        x, y = path[i]; on = j in (2, 5, 8); skull(a, round(x), round(y+1), 5, 'W' if on else 'M')
        if not on: a.d.update({p: 'M' if a.d[p] in 'WL' else a.d[p] for p in R(x-7, y-7, 15, 15) if p in a.d})
        else: flame(a, round(x), round(y-6), (3, 6, 10, 14, 9, 11, 5) if j < 8 else (4, 8, 12, 9, 16, 10, 6))
    hd = blob((34, 60), (38, 44), (54, 38), (72, 46), (76, 64), (70, 80), (60, 92), (46, 94), (36, 82)); a.part(hd, 6); m = blob((42, 70), (52, 66), (64, 70), (64, 82), (54, 90), (44, 84)); a.cut(m); [a.line((44+i, 74+i*4), (54, 71+i*4), (63-i, 74+i*4), k='ML'[i % 2], on=m) for i in range(4)]
    a.fill(R(42, 58, 6, 2) | R(57, 58, 7, 2), 'W'); a.crease((40, 52), (46, 55), (50, 54)); a.crease((56, 54), (62, 55), (68, 51)); a.light(hot=((50, 66, 34), (146, 74, 13), (112, 112, 12))); return a
def ear():                                                  # HEARING, the shadows. it lies with its ear to the floor. you only find it by where your own steps stop echoing
    a = Ink(200, 140, H)
    for p, q in (((70, 58), (150, 18)), ((92, 54), (168, 30))): pass
    a.part(bones(7, (128, 74), (168, 28), (184, 112)), 0); a.part(bones(6, (100, 66), (126, 14), (150, 104)), 0)     # far legs, knees high above its back
    bod = blob((62, 88), (72, 66), (98, 54), (128, 58), (146, 76), (140, 98), (112, 106), (80, 104)); a.part(bod, 9)
    for i in range(6): a.crease((82+i*9, 62-(i in (2, 3))*3), (86+i*9, 76), (80+i*9, 96), w=3, on=bod)
    a.panel((86, 60), (104, 55), (122, 59), (104, 63), k='M', on=bod)
    a.part(bones(7, (136, 90), (160, 58), (166, 126)), 0, root=(134, 90, 13)); a.part(bones(7, (78, 82), (40, 34), (18, 104)), 0, root=(80, 84, 14)); a.part(bones(7, (96, 90), (116, 70), (102, 124)), 0, root=(95, 90, 12))
    for x, y, t in ((184, 112, (20, 60, 100, 140)), (150, 104, (30, 80, 130)), (166, 126, (0, 40, 90, 150, 180)), (18, 104, (0, 40, 90, 140, 180)), (100, 124, (0, 35, 90, 140, 180))): fingers(a, x, y, t, 11)
    hd = blob((36, 104), (44, 92), (62, 88), (80, 94), (86, 108), (76, 120), (54, 124), (38, 118)); a.part(hd, 5); a.crease((74, 98), (80, 106), (76, 116), on=hd)
    a.fill(R(46, 102, 2, 6) | R(47, 112, 2, 6), 'W'); a.cut(R(60, 104, 1, 10) | R(61, 103, 1, 3)); er = blob((54, 98), (48, 82), (54, 68), (70, 62), (84, 70), (84, 86), (74, 98), (64, 102)); a.part(er, 4); a.cut(blob((59, 92), (55, 82), (61, 73), (72, 70), (78, 77), (76, 88), (68, 95))); [a.line(*p, k='A') for p in ([(60, 86), (60, 78), (68, 73), (75, 78), (73, 87), (66, 91)], [(65, 84), (67, 78), (71, 81), (68, 87)])]
    rings(a, 62, 122, (34, 50, 68)); a.light(hot=((66, 72, 20), (40, 36, 14))); return a
def caller():                                               # HEARING, both. it bends down and opens. there's a skull a long way back in there and it's been calling you by name
    a = Ink(190, 180, H3)
    a.part(bones(8, (118, 96), (138, 126), (126, 164)), 0); a.part(bones(8, (104, 100), (90, 130), (98, 168)), 0); fingers(a, 126, 164, (0, 40, 140, 180), 10); fingers(a, 98, 168, (0, 40, 140, 180), 10)
    b = tidy(tube([(112, 112), (134, 88), (142, 56), (118, 30), (88, 28)], 17, 11)); a.part(b, 5)
    for i, (x, y) in enumerate(((130, 104), (146, 84), (152, 64), (146, 44), (130, 27), (112, 20))): a.crease((x+3, y+3), (x-9, y-1), (x-20, y+3-(i > 3)*-8), w=3, on=b)
    a.part(bones(6, (138, 74), (166, 98), (150, 142)), 0, root=(137, 73, 11)); fingers(a, 150, 142, (50, 90, 120, 160), 13); a.part(bones(6, (118, 82), (92, 112), (48, 120)), 0, root=(119, 80, 12)); fingers(a, 48, 120, (120, 155, 190, 230), 13)
    bell = blob((92, 14), (74, 14), (48, 26), (28, 46), (24, 72), (38, 92), (62, 98), (84, 86), (98, 62), (104, 36)); a.part(bell, 6); a.crease((92, 20), (74, 22), (58, 32), w=3, on=bell); a.crease((98, 36), (94, 56), (84, 74), w=3, on=bell)
    for i, k in enumerate(('L', 'K', 'M', 'K', 'd', 'K', 'M', 'K')): a.fill(oval(56+i*1.1, 64-i*1.4, 31-i*3, 32-i*3.2), k)
    skull(a, 64, 56, 6); flame(a, 64, 48, (2, 5, 8, 6, 3)); a.fill(R(60, 55, 2, 2) | R(66, 55, 2, 2), 'K'); a.fill(R(60, 55, 2, 1) | R(66, 55, 2, 1), 'A')
    a.light(hot=((34, 60, 34), (60, 98, 16)), motes=((12, 74, 3, 'L'), (8, 60, 1, 'M'), (16, 90, 2, 'L'), (6, 84, 1, 'L'))); return a
def garden():                                               # SMELL, decay turned beautiful. a guard dog that never left its post. what's growing in it looks after it now
    a = Ink(170, 176, S)
    a.part(tidy(tube([(120, 156), (146, 164), (162, 150), (156, 134)], 5, 2)), 0)
    bod = blob((66, 60), (92, 62), (112, 84), (128, 114), (136, 146), (122, 164), (92, 166), (66, 158), (50, 128), (46, 92)); a.part(bod, 8)
    a.part(blob((92, 126), (114, 116), (134, 130), (136, 154), (118, 166), (94, 160)), 7, root=(108, 116, 14)); a.part(blob((82, 166), (92, 157), (118, 158), (124, 170), (86, 173)), 3); [a.crease((x, 162), (x-1, 166), (x-1, 171), w=1) for x in (92, 100)]
    for x, y, t in ((52, 158, 0), (78, 162, 0)): lg = tidy(tube([(x+6, 96), (x+2, 126), (x, y)], 10, 6)); a.part(lg, 0, root=(x+6, 98, 18)); a.part(blob((x-13, y+10), (x-9, y), (x+6, y-1), (x+9, y+10)), 3); [a.crease((x+i, y+3), (x+i-1, y+6), (x+i-1, y+10), w=1) for i in (-6, 0)]
    hol = blob((52, 82), (64, 74), (82, 80), (88, 98), (80, 118), (66, 124), (52, 108)); a.cut(hol)
    for x, y, r_ in ((70, 90, 9), (62, 107, 8), (78, 109, 8)):
        for t in range(5): u = t*1.257-1.57; q = oval(x+math.cos(u)*r_*.62, y+math.sin(u)*r_*.6, r_*.44, r_*.42); a.cut(ring(q) & hol); a.fill(q & hol, 'A')
        a.fill(oval(x+.5, y+.5, 2, 2), 'W')
    a.fill(R(66, 118, 1, 5) | R(71, 98, 1, 6), 'M')
    for y in (84, 97, 110): q = {p for p in tidy(tube([(48, y+2), (56, y-3), (62, y+3)], 1.7, 1)) | tidy(tube([(92, y), (84, y-4), (79, y+2)], 1.7, 1)) if p in hol}; a.cut(ring(q) & hol); a.fill(q, 'L')
    for i in range(0): q = pen([(52+i, 84+i*10), (64, 90+i*10-4), (72, 86+i*10)]), pen([(88-i*2, 86+i*9), (82, 82+i*9), (77, 84+i*10)]); [a.fill((set(l) | move(set(l), 0, 1)) & hol, 'L') for l in q]; [a.cut(move(set(l), 0, 2) & hol) for l in q]
    nk = tidy(tube([(80, 74), (66, 56), (58, 44)], 17, 15)); a.part(nk, 0, root=(80, 78, 13), edge=None); [a.part(flat(*p), 0) for p in (((46, 32), (46, 4), (62, 26)), ((70, 26), (84, 4), (86, 36)))]
    hd = blob((44, 30), (58, 20), (76, 20), (90, 32), (90, 50), (76, 62), (62, 70), (44, 78), (28, 78), (22, 68), (30, 54), (38, 46)); a.part(hd, 6); a.panel((48, 34), (60, 25), (74, 25), (58, 34), (46, 48), k='M', on=hd); sn = blob((22, 66), (34, 52), (52, 54), (56, 66), (42, 78), (26, 78)); a.part(sn, 4, root=(50, 57, 17)); a.cut(R(21, 63, 7, 5)); a.crease((24, 74), (38, 73), (52, 66), (60, 58), w=2)
    a.fill(R(43, 47, 4, 2) | R(62, 45, 7, 2), 'W'); a.crease((40, 44), (44, 42), (49, 45), w=2); a.crease((59, 42), (66, 39), (74, 43), w=2); a.line((65, 47), (67, 52), (65, 57), k='A')
    for x, y, r_ in ((96, 62, 9), (112, 82, 12), (126, 108, 10), (134, 130, 7)): st = R(x-1, y-4, 5, 9); a.part(st, 0); c = {p for p in oval(x+3, y-6, r_, r_*.72) if p[1] < y-3}; a.part(c, 0, k='M', edge=None); a.fill(c-move(c, 2, 2), 'L'); a.fill(R(x+2-r_//3, y-7-r_//3, 2, 1) | R(x+5, y-6-r_//4, 1, 1), 'W'); a.cut({p for p in c if p[1] == y-4 and p[0] % 2})
    a.light(hot=((112, 76, 24), (50, 14, 13))); return a
def toad():                                                 # SMELL, mutation. it swallowed the whole well. the bad light in its back is the well, still looking for a way up
    a = Ink(200, 150, S2)
    for s in (1,): a.part(blob((132, 70), (166, 66), (184, 92), (182, 122), (150, 130), (128, 112)), 8)
    bod = blob((34, 78), (56, 50), (92, 36), (132, 44), (160, 72), (166, 106), (142, 128), (90, 134), (46, 126), (28, 104)); a.part(bod, 10)
    for x, y, r in ((116, 44, 17), (86, 42, 13), (142, 62, 14), (108, 72, 11), (64, 54, 8), (154, 88, 9), (130, 86, 7), (92, 22, 8), (128, 22, 9)):
        o = oval(x, y, r, r*.92); a.part(o, 0, k='K', edge=None); q = oval(x, y, r-2, (r-2)*.92); a.fill(q, 'M'); a.fill(q-oval(x+r*.25, y+r*.3, r*.9, r*.85), 'L'); r > 8 and a.cut(oval(x+1, y+2, r*.5, r*.46)); r > 8 and (lambda q: a.fill(q-move(q, -2, -2), 'A'))(oval(x+1, y+2, r*.42, r*.38)); r > 8 and a.fill(R(x+1, y+1, 2, 2), 'W'); a.fill(R(x-r*.5, y-r*.5, 2+(r > 12), 2), 'W')
    ar = tidy(tube([(66, 106), (52, 116), (50, 132)], 10, 6)); a.part(ar, 0); [a.part(oval(50+i*8, 136, 5, 3.6), 1) for i in (-1.4, 0, 1.4)]
    fc = blob((14, 92), (24, 74), (48, 66), (78, 72), (92, 90), (90, 110), (64, 122), (30, 120), (14, 108)); a.part(fc, 6)
    mo = blob((13, 110), (24, 99), (46, 95), (72, 96), (91, 106), (72, 103), (46, 103), (26, 107)); a.cut(mo); a.fill({p for p in mo & fc if (p[0], p[1]+1) not in mo and p[0] % 7 < 5}, 'L'); a.crease((28, 114), (46, 111), (68, 113), w=1, on=fc)
    for x in (32, 72): a.part(oval(x, 72, 12, 10), 4); e = oval(x-1, 73, 8, 5); a.fill(e, 'L'); a.cut(R(x-8, 67, 16, 4) & oval(x-1, 73, 9, 6)); a.fill(R(x-5, 73, 7, 2), 'K'); a.fill(R(x-6, 74, 1, 1), 'W')
    a.fill(R(48, 88, 2, 2) | R(56, 88, 2, 2), 'K')
    for x, y in ((118, 126),): ar = tidy(tube([(x+14, y-22), (x-2, y-8), (x, y+9)], 9, 5)); a.part(ar, 4, root=(x+14, y-22, 13)); [a.part(oval(x+i*8, y+13, 5, 3.6), 1) for i in (-1.4, 0, 1.4)]
    a.part(blob((146, 118), (170, 100), (188, 118), (190, 138), (164, 142), (144, 134)), 6); [a.part(oval(158+i*9, 140, 6, 3.8), 1) for i in range(3)]
    a.light(hot=((110, 24, 32),)); return a
def spore():                                                # SMELL, both. it bows under a head it grew for shade. everything under that head is dreaming
    a = Ink(190, 190, S3)
    a.part(bones(9, (104, 112), (118, 140), (110, 176)), 0); a.part(bones(9, (88, 114), (74, 142), (82, 180)), 0); [fingers(a, x, y, (15, 60, 115, 165), 13, 2) for x, y in ((110, 175), (82, 179))]
    b = blob((82, 70), (106, 66), (122, 84), (120, 108), (108, 126), (88, 128), (74, 112), (72, 88)); a.part(b, 5); [a.crease((80+i*3, 90+i*9), (94, 95+i*9), (114-i*2, 88+i*9), w=2, on=b) for i in range(4)]
    a.part(bones(6, (116, 86), (142, 118), (132, 156)), 0, root=(114, 84, 11)); fingers(a, 132, 156, (50, 80, 110, 140), 14); a.part(bones(6, (80, 86), (46, 116), (58, 154)), 0, root=(82, 84, 11)); fingers(a, 58, 154, (40, 70, 100, 130), 14)
    un = blob((14, 58), (40, 74), (88, 82), (138, 74), (168, 56), (140, 46), (50, 46)); a.part(un, 0, k='K', edge=None)
    for i in range(27): t = (i-13)/13; a.fill(set(pen([(90+t*20, 76-abs(t)*4), (90+t*72, 60-abs(t)*2)], False)) & un, 'L' if i % 3 == 0 else 'M')
    fc = blob((76, 70), (80, 62), (92, 60), (106, 64), (108, 78), (98, 92), (88, 94), (78, 84)); a.part(fc, 0, k='d'); a.fill(fc-move(fc, 5, 2), 'M'); a.cut(R(80, 77, 6, 1) | R(95, 77, 7, 1) | R(81, 78, 4, 1) | R(96, 78, 5, 1)); a.cut(R(88, 79, 1, 5) | R(86, 88, 6, 1)); a.fill(R(82, 81, 1, 5) | R(98, 81, 1, 3), 'A')
    cap = blob((10, 56), (24, 34), (54, 14), (92, 6), (128, 14), (158, 34), (174, 54), (150, 62), (90, 68), (34, 64)); a.part(cap, 9); a.fill({p for p in cap if (p[0], p[1]+3) not in cap}, 'M')
    for x, h in ((20, 12), (29, 22), (40, 9), (56, 6), (124, 7), (138, 16), (149, 30), (160, 12)): dp = flat((x-4, 56), (x+4, 56), (x+1, 60+h), (x-1, 60+h)); a.part(dp, 0, black=1)
    for q in (blob((40, 40), (52, 26), (70, 20), (62, 32), (50, 44)), blob((88, 30), (108, 18), (128, 24), (118, 34), (104, 32), (96, 42)), blob((126, 48), (142, 40), (150, 48), (138, 54))): a.cut(q & cap); a.fill({p for p in ring(q) if p in cap}, 'L'); a.fill({p for p in q if p[0] % 4 == 1 and p[1] % 3 and (p[0], p[1]-3) in q}, 'A')   # worn right through, and lit from inside
    a.light(hot=((92, 8, 30),), motes=[(x, y, w, k) for x, y, w, k in ((30, 84, 2, 'L'), (38, 96, 1, 'M'), (24, 102, 1, 'L'), (150, 78, 2, 'L'), (158, 92, 1, 'L'), (146, 104, 1, 'M'), (164, 72, 1, 'M'), (44, 82, 1, 'L'), (20, 74, 1, 'M'))]); return a
SET = [('Hearing', [('the long procession', train), ('the ear', ear), ('the caller', caller)]), ('Smell', [('the last guard', garden), ('the well toad', toad), ('the shade', spore)])]
def show(S, out, k=3):
    o = Image.new('RGB', (600*k+40, 200*k*len(S)), (14, 13, 26))
    for r, (_, L) in enumerate(S):
        x = 10
        for _, f in L: i = f().img(); i = i.resize((i.width*k, i.height*k), 0); o.paste(i, (x, 200*k*(r+1)-i.height-6), i); x += i.width+6
    o.save(out)
if __name__ == '__main__': show(SET, '/tmp/ref/h1.png')
