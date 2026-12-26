from kit34 import *
TEAL = dict(K='070a14', D='0c3f4c', T='12a08c', M='4ff0b0', L='bdfcd2', W='f6fff2', B='e4ecd8', b='9fb8aa', N='131a34', n='1d2a4a', C='2fb9e6')
LIME = dict(K='0b0d12', D='1f3d2c', G='2f6b3c', g='4f9a3f', L='a8e04a', W='f4ffd0', B='e6e2c0', b='a89f78', V='2a1c3a', v='46305c', Y='ffe27a', O='16241e')
SK = '..RRRRRRR.. .RBBBBBBBR. RBBBBBBBBbR RBBBBBBBBbR RKKBBKKKBbR RKKBBKKKBbR RBBKBBBBbbR .RBBBBBBbR. .RBKBKBKbR. ..RRRRRRR..'.replace('R', 'D')
BIG = '...DDDDDDDD... .DDBBBBBBBBDD. .DBBBBBBBBBBD. DBBBBBBBBBBbbD DBBBBBBBBBBbbD DKKKBBBKKKKbbD DKKKBBBKKKKbbD DKKKBBBKKKKbbD DBBBKKBBBBBbbD .DBBBBBBBBbbD. .DBKBBKBBKbbD. .DBKBBKBBKbD.. ..DDDDDDDDDD..'
def wheel():                                                # flame. the ring lies over in 3/4: near heads low and big, far heads high and small, one band of fire joining them
    a = Art(124, 130, TEAL); c, y = 62, 74; pt = lambda t, r=1: (c+math.cos(t)*42*r, y+math.sin(t)*30*r)
    for rx, ry, k in ((46, 13, 'D'), (31, 8.5, 'T'), (16, 4.5, 'M')): a.fill(dash(c, 116, rx, ry, 9, 4), k)
    band = oval(c, y+2, 47, 35)-oval(c, y+2, 37, 25); a.fill(band, 'T'); a.fill(band & move(band, 0, -5), 'D'); a.fill(band-move(band, 0, 3), 'M')
    for i in range(46):                                     # square columns of fire stand up all along the band
        t = i/46*6.2832; q = pt(t, 1.06); h = (3, 5, 9, 14, 8, 4, 0, 0)[i % 8]
        for j in range(h):
            for g in (0, 1): a.d.setdefault((round(q[0])+g, round(q[1])-j), 'MML'[min(2, j//4)])
    HS = ((3, 7, 5, 11, 9, 15, 19, 14, 17, 10, 12, 6, 8, 3), (4, 6, 9, 7, 13, 11, 18, 21, 15, 12, 14, 8, 5, 4), (3, 8, 6, 10, 14, 12, 16, 18, 20, 13, 9, 11, 6, 3))
    for i, t in enumerate(sorted((k/7*6.2832-1.57 for k in range(7)), key=math.sin)):
        x, q = map(round, pt(t)); near = q > y+8; r = 10 if near else 8; a.fill(oval(x, q+1, r, r), 'T'); a.fill(oval(x, q+4, r-1, r-3)-oval(x, q+1, r, r-2), 'C'); fire(a, x, q+1, [v+(5 if near else 0) for v in HS[i % 3]] + ([4, 2] if near else []), stops=(.3, .55, .8)); near and fire(a, x-9, q+2, (3, 7, 4), 'TMMM'); near and fire(a, x+9, q+2, (4, 8, 3), 'TMMM'); a.fill(oval(x, q+1, r-2, r-2), 'T')
        a.draw(BIG if near else SK, x-(7 if near else 5), q-(6 if near else 4))
    return a
def juggler():                                              # shadow. you look down on it a little: the heads go round it, some behind, some in front
    a = Art(118, 104, dict(S='050509', W='f6fff2')); c = 59
    body = tidy(flat((c-4, 38), (c+4, 38), (c+11, 46), (c+9, 62), (c+7, 76), (c-7, 76), (c-9, 62), (c-11, 46)))
    th = tidy(bones(8, (c+3, 78), (c+32, 84))); fr = tidy(bones(7, (c+33, 86), (c-16, 97))); bk = mir(fr, c)-fr-ring(fr, N8); on = tidy(body | th | mir(th, c) | flat((c-9, 72), (c+9, 72), (c+12, 84), (c-12, 84)))-ring(fr | mir(fr, c)) | fr | bk
    arm = tidy(bones(4, (c+7, 49), (c+22, 64), (c+36, 58))) | {(x+c+34, y+51) for x, y in shape('.#..#. .#.##. .##### #####. .####. .###.. ..##..')}; on |= arm | mir(arm, c)
    on |= {(x+c-7, y+26) for x, y in shape('....#######.... ...########..## .###########... ########.#####. ..##########... ....#########.# ###.########### .##########.... ...#########.## ......#####.... .#######.###... .....#######... ......#####....')}            # the one place it comes apart
    a.fill(on, 'S'); F = shape('...######... .##########. ############ ############ ############ ############ ############ ############ .##########. .#########.. ..########.. ...######... ....####....')
    for x, y, d in ((c-6, 0, 0), (c-39, 12, 1), (c+27, 12, -1), (c-53, 41, 1), (c+41, 41, -1)): f = move(F, x, y); a.fill(f, 'S'); a.fill(R(x+2+d, y+6, 3, 2) | R(x+7+d, y+6, 3, 2), 'W')
    return a
def shape(m): return {(i, j) for j, l in enumerate(m.split()) for i, ch in enumerate(l) if ch == '#'}
def bell():                                                 # glow. a dark robe; the light runs along its edge, gathers, and lets go at the hem
    a = Art(134, 156, TEAL); c = 66
    a.fill(dash(c, 142, 50, 11, 11, 5), 'D')
    robe = tidy(fillpoly(spline([(c-9, 42), (c-20, 50), (c-25, 72), (c-31, 100), (c-43, 126), (c-48, 136)])+[(c-40, 141), (c-33, 137), (c-26, 146), (c-17, 141), (c-8, 149), (c+3, 143), (c+13, 149), (c+21, 141), (c+31, 145), (c+38, 137), (c+46, 139)]+spline([(c+46, 136), (c+40, 122), (c+29, 98), (c+24, 72), (c+19, 50), (c+9, 42)])))
    armL = tube([(c-17, 54), (c-36, 62), (c-47, 84), (c-47, 106)], 6, 3.4); armR = tube([(c+17, 54), (c+34, 60), (c+45, 78), (c+49, 100)], 6, 3.4)
    for m, bl, sp in ((armL, ((c-34, 58, 2.4), (c-48, 72, 3.6), (c-52, 90, 2.6)), ((c-52, 62, 2), (c-57, 78, 1), (c-56, 94, 2))), (armR, ((c+32, 56, 2.2), (c+46, 70, 3.4), (c+52, 88, 2.4)), ((c+50, 58, 2), (c+56, 72, 1), (c+57, 90, 2))), (robe, ((c-28, 104, 3), (c-37, 118, 4.2), (c+36, 110, 3.6), (c-45, 134, 3.2), (c+45, 134, 4.2), (c-17, 142, 2.4), (c+21, 142, 2.6), (c+4, 144, 2)), ((c-54, 122, 2), (c-52, 140, 2), (c+53, 122, 2), (c+51, 140, 3), (c-28, 150, 2), (c+4, 152, 1), (c+24, 150, 2), (c+42, 108, 1)))): swell(m, 'M', a, bl, sp, core='L', shut=robe if m is not robe else armL | armR); a.fill(m, 'N')
    a.fill(blob((c-12, 44), (c-20, 51), (c-10, 57), (c, 60), (c+10, 57), (c+19, 51), (c+11, 44)) & robe, 'n'); [a.fill(set(pen([(c+d*21, 58), (c+d*36, 66), (c+d*44, 86)])) | move(pen([(c+d*21, 58), (c+d*36, 66), (c+d*44, 86)]), 0, 1), 'n') for d in (-1, 1)]        # shoulders face up, so they take the lighter tone
    for p in (((c-22, 78), (c-27, 104), (c-35, 134)), ((c+23, 80), (c+29, 106), (c+36, 132)), ((c-19, 100), (c-22, 120), (c-26, 142))): a.cut(set(pen(p)) | move(pen(p), 1, 0), 'n')
    hole = tidy(fillpoly(spline([(c-1, 62), (c-13, 76), (c-18, 104), (c-22, 136)])+spline([(c+20, 137), (c+16, 104), (c+11, 76), (c-1, 62)]))); a.fill(ring(hole) & robe, 'M'); a.fill(hole, 'K')
    for i in range(6):                                      # ribs: each one a flat hook, wider going down, nearer ribs brighter
        y = 74+i*10; w = 9+i*2; k = 'TTMMLL'[i]
        for d in (-1, 1): a.fill((set(pen([(c-1, y), (c-1+d*w*.7, y+1), (c-1+d*w, y+6)])) | set(pen([(c-1, y+1), (c-1+d*w*.7, y+2), (c-1+d*w, y+7)]))) & hole, k)
    a.fill(R(c-2, 70, 2, 56), 'T'); [a.fill(R(c-3, 73+i*10, 4, 3), 'L' if i > 2 else 'M') for i in range(6)]
    H = 'b...b..b. BbB.BB.BB BB.BBB.BB BBBBBBBB. .BBBBBBb. ..BBBBb.. ..BBBb...'; HD = '..BBBb... .BBBBBb.. BBBBBBBb. BB.BB.BBb Bb.BB.bB. B..Bb..B. b..B...b. ...b.....'
    a.draw(HD, c-51, 107); a.draw(HD, c+45, 101, True)
    for i, (dx, h) in enumerate(((-10, 13), (-8, 12), (-6, 20), (-4, 17), (-2, 26), (0, 30), (2, 24), (4, 27), (6, 18), (8, 21), (10, 11))): [a.d.__setitem__((c+dx+g, 30-j), 'TMLW'[min(3, int(j/8+(i % 2)*.4))]) for j in range(h) for g in (0, 1)]
    a.draw('....BBBBBBBBB.... ..BBBBBBBBBBBBb.. .BBBBBBBBBBBBBBb. BBBBBBBBBBBBBBBbb BBBBBBBBBBBBBBBbb BBBBBBBBBBBBBBBbb BBBBBBBBBBBBBBBbb BKKKKBBBKKKKKBBbb KKKKKBBBKKKKKKBbb KKKKKBBBKKKKKKBbb BKKKBBBBBKKKKBBbb BBBBBKBBBBBBBBbb. .BBBKKBBBBBBbbb. ..BBBBBBBBBbbb... ..BKBBKBBKBbb.... ..BKBBKBBKBbb.... ..KKKKKKKKKKb.... ..KKKKKKKKKKb.... ..BKBBKBBKBbb.... ...BBBBBBBbb.....', c-9, 23)
    return a
def doctor():                                               # block. flat colours, one even pale line round the lot, seams a darker green
    a = Art(118, 136, LIME); c = 62
    coat = tidy(fillpoly(spline([(c-15, 50), (c-23, 64), (c-26, 92), (c-34, 122)])+[(c-24, 126), (c-10, 129), (c+8, 129), (c+24, 126), (c+34, 121)]+spline([(c+34, 121), (c+27, 92), (c+23, 64), (c+14, 50)])))
    slv = flat((c-20, 56), (c-13, 60), (c-24, 84), (c-40, 82), (c-41, 74), (c-30, 73)); slr = flat((c+13, 58), (c+20, 56), (c+31, 78), (c+27, 98), (c+17, 97), (c+20, 80))
    crown = flat((c-13, 24), (c-10, 5), (c+12, 5), (c+15, 24)); top = oval(c+1, 6, 11, 4); brim = oval(c+1, 26, 28, 8); head = oval(c, 38, 14, 13); beak = flat((c-6, 30), (c-10, 46), (c-25, 53), (c-44, 62), (c-31, 48), (c-18, 34))
    glove = blob((c-41, 72), (c-49, 74), (c-50, 81), (c-44, 84), (c-39, 82)); boot = flat((c-18, 126), (c-6, 128), (c-6, 134), (c-22, 134), (c-22, 130)) | flat((c+4, 128), (c+16, 126), (c+18, 134), (c+2, 134))
    cape = blob((c-20, 50), (c-26, 62), (c-14, 70), (c, 73), (c+16, 70), (c+26, 61), (c+18, 50)); cens = blob((c-46, 108), (c-53, 112), (c-53, 119), (c-46, 123), (c-39, 119), (c-39, 112)); chain = set(pen([(c-46, 84), (c-46, 107)])); allb = coat | cape | slv | slr | crown | brim | top | head | beak | glove | boot | cens
    a.fill(ring(allb), 'W'); [a.fill({(c-47, y), (c-45, y)} if y % 4 < 2 else {(c-46, y)}, 'Y') for _, y in chain]
    a.fill(boot, 'V'); a.fill(coat, 'G'); a.fill(coat-move(coat, -9, 0), 'D')                             # right side turns away from us
    for y, w in ((72, 1), (88, 1), (104, 1), (118, 1)): a.cut({(x, y+round((x-c)**2/170)) for x in range(c-34, c+35) if (x, y+round((x-c)**2/170)) in coat}, 'D')
    for x0, y0 in ((-14, 74), (6, 74), (-4, 90), (14, 90), (-18, 106), (2, 106)): a.cut({(c+x0, y) for y in range(y0, y0+15)}, 'D')
    a.fill(R(c-3, 58, 3, 68) & coat, 'V'); [a.fill(R(c-8, y, 3, 3), 'Y') for y in (66, 80, 96, 112)]
    cape = blob((c-20, 50), (c-26, 62), (c-14, 70), (c, 73), (c+16, 70), (c+26, 61), (c+18, 50)); a.fill(ring(cape) & coat, 'D'); a.fill(cape, 'g'); a.fill(cape-move(cape, 0, -5), 'G')
    a.fill(slr, 'D'); a.fill(ring(slv) & coat, 'D'); a.fill(slv, 'g'); a.fill(slv-move(slv, 0, -4), 'G'); a.fill(glove, 'B'); a.fill(glove-move(glove, 0, -3), 'b')
    a.fill(head, 'V'); a.fill(beak, 'B'); a.fill(beak-move(beak, 2, -5), 'b'); a.cut(set(pen([(c-9, 40), (c-24, 48), (c-42, 61)], False)), 'V'); a.fill(oval(c-4, 38, 6, 6), 'V'); a.fill(oval(c-4, 38, 4.2, 4.2), 'L'); a.fill(R(c-6, 36, 2, 2), 'W')
    a.fill(brim, 'v'); a.fill(brim-move(brim, 0, -4), 'V'); a.fill(crown, 'V'); a.fill(crown-move(crown, 14, 0), 'O') if 0 else None; a.fill(crown & R(c-14, 17, 32, 5), 'L'); a.fill(top, 'v')
    a.fill(cens, 'Y'); a.fill(cens-move(cens, -4, 0), 'b'); a.cut({(x, 115) for x in range(c-54, c-37)}, 'V'); a.fill(R(c-50, 117, 2, 3) | R(c-46, 117, 2, 3) | R(c-42, 117, 2, 3), 'L')
    return a
def sitter():                                               # cut. no outline; the folds are carved out in black. two greens, one accent, very few whites
    a = Art(126, 134, LIME); c = 63
    lap = blob((c-18, 90), (c-42, 95), (c-56, 108), (c-48, 119), (c-20, 125), (c+8, 126), (c+38, 121), (c+56, 110), (c+44, 96), (c+20, 90)); torso = tidy(fillpoly(spline([(c-7, 50), (c-20, 56), (c-31, 72), (c-36, 92), (c-26, 106)])+[(c, 112)]+spline([(c+26, 106), (c+37, 93), (c+32, 72), (c+21, 56), (c+7, 50)])))
    a.fill(lap, 'G'); a.fill(lap & move(lap, 0, -8), 'g'); a.fill(torso, 'G')
    def fold(*p, k='g'):                                    # the raised cloth is the lighter flat. the black sits on its shadow side only, thick in the middle, thin at the ends
        q = tidy(fillpoly(spline(p, True))) & (torso | lap); sh = (move(q, 1, 0) | move(q, 1, 1))-q; ys = [y for _, y in q]; m, r = (min(ys)+max(ys))/2, (max(ys)-min(ys))/2; a.cut(sh); a.cut({(x+1, y) for x, y in sh if abs(y-m) < r*.45}-q); a.fill(q, k)
    a.cut(ring(torso) & lap); a.cut(ring(ring(torso) | torso) & lap & R(c-14, 0, 29, 140))
    fold((c-9, 52), (c-20, 59), (c-29, 74), (c-33, 92), (c-26, 96), (c-20, 80), (c-11, 62)); fold((c-1, 56), (c-8, 70), (c-13, 88), (c-8, 100), (c-3, 88), (c+3, 70)); fold((c+9, 53), (c+15, 60), (c+11, 76), (c+6, 92), (c+2, 90), (c+6, 72)); fold((c+21, 60), (c+27, 74), (c+30, 92), (c+23, 98), (c+19, 80)); fold((c-19, 60), (c-26, 73), (c-29, 88), (c-26, 86), (c-23, 74), k='L')
    for d in (-1, 1): [a.cut(pen(p)) for p in ([(c+d*50, 106), (c+d*34, 108), (c+d*15, 118)], [(c+d*40, 99), (c+d*28, 103), (c+d*20, 107)])]; a.cut(set(pen([(c+d*50, 107), (c+d*34, 109), (c+d*24, 114)])))
    HN = '......KKKKKKKKKKKKKKK...... ...KKKLLLLLLLKLLLLLLKKK... .KKLLLLLLLLLLKLLLLLLLLLKK. KLLLLLLLLLLLKLLLLLLLLLLLK KLLLLKLLLKLLKLLKLLLKLLLgK KgLLLKLLLKLLKLLKLLLKLLggK .KgLLKLLLKLLKLLKLLLKgggK. ..KKgKgLLKLgKgLKLggKgKK.. ....KKKKKKKKKKKKKKKKK....'; a.draw(HN, c-12, 101)
    neck = R(c-5, 44, 11, 10); a.fill(neck, 'G'); a.fill(R(c-5, 44, 5, 10), 'g'); a.cut(R(c-6, 53, 13, 1)); bowl = blob((c-25, 24), (c-21, 36), (c-10, 46), (c+10, 46), (c+21, 36), (c+25, 24), (c+12, 18), (c-12, 18)); a.fill(bowl, 'G'); a.fill(bowl & move(bowl, -13, 0), 'g'); rimo = oval(c, 22, 26, 8.5); a.fill(ring(rimo) & bowl, 'K'); a.fill(rimo, 'g'); a.fill(rimo-move(rimo, 1, -2), 'L'); hol = oval(c, 22, 21, 5.6); a.fill(hol, 'K'); a.fill(hol & oval(c, 27, 18, 4), 'D')
    a.cut(R(c-15, 35, 9, 1) | R(c+5, 35, 9, 1) | R(c-16, 34, 1, 1) | R(c+14, 34, 1, 1) | R(c-12, 36, 4, 1) | R(c+7, 36, 4, 1)); a.cut(R(c-1, 35, 1, 4) | R(c-2, 39, 2, 1)); a.cut(R(c-3, 42, 5, 1)); a.fill(R(c-15, 32, 8, 1), 'L')
    for x, h in ((c-9, 13), (c, 19), (c+9, 11)): a.fill(R(x, 25-h, 1, h), 'b'); a.fill(R(x, 24-h, 1, 2), 'W')
    a.fill(R(c+1, 3, 1, 2) | R(c, 1, 1, 2) | R(c-22, 19, 6, 1) | R(c-27, 76, 1, 5) | R(c-7, 102, 3, 1), 'W'); return a
def wick():                                                 # flame. small: a breath under glass, and columns of cloth hanging off it
    a = Art(48, 62, LIME); c = 24
    hs = (8, 12, 10, 15, 12, 17, 14, 18, 13, 16, 11, 13, 9, 10)
    for i, h in enumerate(hs):
        for g in (0, 1): [a.d.__setitem__((c-14+i*2+g, 34+j), 'gGGDD'[min(4, int(j/4)+(i > 9))]) for j in range(h)]
    a.fill(oval(c, 35, 14, 5), 'g'); a.fill(oval(c, 34, 11, 3.4), 'D'); dome = oval(c, 24, 11, 13) & {(x, y) for x in range(60) for y in range(35)}; a.fill(ring(dome), 'L'); a.fill(ring(dome | ring(dome)) & {(x, y) for x in range(60) for y in range(35)}, 'g'); a.fill(dome, 'V')
    fire(a, c, 34, (4, 7, 10, 9, 14, 21, 17, 12, 9, 7, 4), 'gLLW', stops=(.12, .4, .72)); a.fill(ring(oval(c, 35, 14, 5)) & R(0, 34, 48, 8), 'L'); a.fill(R(c-7, 15, 2, 5) | R(c-5, 13, 2, 2), 'W'); a.fill(R(c-1, 6, 3, 4), 'g'); a.fill(R(c-1, 6, 1, 3), 'L')
    return a
SET = [('Hearing', [('the wheel', wheel, 'flame'), ('the juggler', juggler, 'shadow'), ('the bell', bell, 'glow')]), ('Smell', [('the wick', wick, 'flame'), ('the doctor', doctor, 'block'), ('the sitter', sitter, 'cut')])]
if __name__ == '__main__':
    import sys
    o = Image.new('RGB', (2000, 1330), (18, 26, 40)); x = y = 10
    for r, (_, L) in enumerate(SET):
        x = 10
        for n, f, t in L: i = f().img(); i = i.resize((i.width*4, i.height*4), 0); o.paste((70, 160, 140), (x, r*660, x+i.width, r*660+660)) if t == 'shadow' else 0; o.paste(i, (x, r*660+650-i.height), i); x += i.width+60
    o.save('/tmp/ref/t1.png')
