# Cosy house interior v0.4: wide and shallow like the outside house (front 176 : depth 40), dim lamp light, lived in.
def HC(s): return tuple(int(s[i:i + 2], 16) for i in (0, 2, 4))
TOP, WALL0, FLOOR0, FLOOR1, FRONT1 = 22, 28, 74, 140, 147
RX0, RX1 = 16, 304
CAP, CAPHI = HC('1c1418'), HC('3e3036')

def wallpaper(px, x0, x1, y0, y1, base, a, b, motif):
    for y in range(y0, y1):
        for x in range(x0, x1):
            ty = (y - y0) % len(motif); row = (y - y0) // len(motif)
            ch = motif[ty][(x + (row % 2) * 5) % len(motif[0])]
            c = a if ch == 'a' else b if ch == 'b' else base
            k = 1 - .18 * (1 - (y - y0) / (y1 - y0))     # darker near the ceiling
            px[x, y] = tuple(int(v * k) for v in c)

MOTIF = ["....a.....", "...aba....", "..ab.ba...", "...aba....", "....a.....", "..........", ".........."]
MOTIF2 = ["..a...", ".a.a..", "..a...", "......", "......"]

def planks(px, x0, x1, y0, y1, tones, seam):
    rnd = random.Random(3)
    for y in range(y0, y1):
        row = (y - y0) // 5
        for x in range(x0, x1):
            off = (row * 23) % 37
            end = (x + off) % 37 == 0
            pid = (x + off) // 37 + row * 11
            c = tones[(pid * 7 + row) % len(tones)]
            if (y - y0) % 5 == 0 or end: c = seam
            elif (y - y0) % 5 == 1: c = tuple(min(255, v + 10) for v in c)
            px[x, y] = c

def house_room():
    global OBJ
    OBJ = []
    im = Image.new('RGB', (RW, RH), (6, 5, 9)); d = ImageDraw.Draw(im); px = im.load()
    # ---- back wall faces: kitchen (tiles + plaster) | living (olive damask + wainscot) | bedroom (faded rose)
    for y in range(WALL0, FLOOR0):
        for x in range(RX0, 97):
            if y > 48:
                c = HC('d8ccb0') if ((x - RX0) % 6 == 0 or (y - 49) % 5 == 0) else HC('eee2c4')
                if y > 48 and ((x // 6 + (y - 49) // 5) % 7 == 0): c = HC('7a9a94')
            else: c = HC('c8a77c') if (x * 7 + y * 3) % 23 else HC('b8966c')
            px[x, y] = c
    wallpaper(px, 97, 239, WALL0, FLOOR0, HC('3e4a3c'), HC('55634a'), HC('2e382c'), MOTIF)
    for y in range(58, FLOOR0):                                     # wainscot
        for x in range(97, 239): px[x, y] = HC('5a3826') if (x - 97) % 8 == 0 else HC('70462e') if y > 59 else HC('8a5a38')
    wallpaper(px, 239, RX1, WALL0, FLOOR0, HC('7a4e50'), HC('946662'), HC('5e3a3e'), MOTIF2)
    d.rectangle((RX0, FLOOR0 - 2, RX1, FLOOR0 - 1), fill=HC('3a2418'))   # skirting
    # ---- floors: kitchen tiles, plank floor elsewhere
    for y in range(FLOOR0, FLOOR1):
        for x in range(RX0, 97):
            u, v = (x - RX0) % 10, (y - FLOOR0) % 10
            corner = min(u, 9 - u) + min(v, 9 - v) < 3
            px[x, y] = HC('3e6a6a') if corner else HC('bcac8c') if (u in (0, 9) or v in (0, 9)) else HC('d2c2a2')
    planks(px, 97, RX1, FLOOR0, FLOOR1, [HC('7a4e32'), HC('84563a'), HC('6e462c'), HC('8c5e3e')], HC('3a2216'))
    # ---- rug (living), patterned border
    for y in range(102, 134):
        for x in range(120, 216):
            e = min(x - 120, 215 - x, y - 102, 133 - y)
            if e == 0: c = HC('2a1a20')
            elif e < 4: c = HC('d8b070') if (x + y) % 4 == 0 else HC('7a2a2a')
            elif e < 6: c = HC('2a3048')
            else:
                k = (abs(x - 168) // 3 + abs(y - 118) // 2) % 6
                c = [HC('8e3a30'), HC('a44a36'), HC('8e3a30'), HC('2e3a5a'), HC('c89a5a'), HC('8e3a30')][k]
            px[x, y] = c
    # small rug by the bed
    for y in range(116, 130):
        for x in range(258, 292):
            e = min(x - 258, 291 - x, y - 116, 129 - y)
            px[x, y] = HC('2a1a20') if e == 0 else HC('c8b890') if e == 1 else (HC('6a8a9a') if (x // 3 + y // 3) % 2 else HC('5a7686'))
    # ---- thick dark wall caps (the dollhouse cut)
    d.rectangle((RX0 - 6, TOP, RX1 + 6, WALL0 - 1), fill=CAP); d.line((RX0, WALL0 - 1, RX1, WALL0 - 1), fill=CAPHI)
    d.rectangle((RX0 - 6, TOP, RX0 - 1, FRONT1), fill=CAP); d.line((RX0 - 1, WALL0, RX0 - 1, FLOOR1), fill=CAPHI)
    d.rectangle((RX1 + 1, TOP, RX1 + 6, FRONT1), fill=CAP); d.line((RX1 + 1, WALL0, RX1 + 1, FLOOR1), fill=CAPHI)
    d.rectangle((RX0 - 6, FLOOR1, 147, FRONT1), fill=CAP); d.rectangle((173, FLOOR1, RX1 + 6, FRONT1), fill=CAP)
    d.line((RX0, FLOOR1, 147, FLOOR1), fill=CAPHI); d.line((173, FLOOR1, RX1, FLOOR1), fill=CAPHI)
    # window slits in the caps: two on the front (match the facade), one on the right side wall
    for (x0, x1) in ((44, 84), (224, 268)):
        d.rectangle((x0, FLOOR1 + 2, x1, FLOOR1 + 4), fill=HC('9ab4c8')); d.line((x0, FLOOR1 + 3, x1, FLOOR1 + 3), fill=HC('d4e4ee'))
    d.rectangle((RX1 + 2, 92, RX1 + 4, 118), fill=HC('9ab4c8')); d.line((RX1 + 3, 92, RX1 + 3, 118), fill=HC('d4e4ee'))
    # doorway: threshold + mat
    d.rectangle((148, FLOOR1, 172, RH), fill=(6, 5, 9)); d.rectangle((146, 132, 174, 139), fill=HC('6a3a2a'))
    for x in range(147, 174, 2): d.line((x, 133, x, 138), fill=HC('8a5236') if x % 4 else HC('5a2e22'))
    d.rectangle((146, 132, 174, 139), outline=HC('3a2016'))
    # ---- back wall dressing
    # kitchen: shelf of jars, hanging pans, a tea towel
    d.rectangle((50, 38, 90, 39), fill=HC('6a4228')); d.line((50, 40, 90, 40), fill=HC('3a2418'))
    for i, c in enumerate(('c86a3a', 'e8d8a8', '6a8a5a', 'c8a04a', 'a84a3a', 'e8d8a8')):
        d.rectangle((52 + i * 6, 32, 56 + i * 6, 37), fill=HC(c), outline=HC('2a1a14')); d.line((53 + i * 6, 33, 53 + i * 6, 35), fill=(255, 250, 230))
    for i, x in enumerate((60, 70, 80)):
        d.line((x, 42, x, 45), fill=HC('3a3034')); d.ellipse((x - 3, 45, x + 3, 50 - i % 2), fill=HC('2a2a30'), outline=HC('14141a')); d.line((x - 2, 46, x, 46), fill=HC('5a5a66'))
    # living: framed photo of the family, a horseshoe, a calendar
    d.rectangle((150, 34, 168, 50), fill=HC('6a4228'), outline=HC('1c1418')); d.rectangle((152, 36, 166, 48), fill=HC('c8a070'))
    for i, (hx_, hh_) in enumerate(((155, 6), (159, 8), (163, 5))): d.rectangle((hx_ - 1, 47 - hh_, hx_ + 1, 47), fill=HC(('4a3a5a', '5a3a2a', '7a4a3a')[i])); d.point((hx_, 46 - hh_), fill=HC('e8c8a0'))
    d.arc((174, 36, 182, 44), 200, 340 + 360, fill=HC('9a9aa8')); d.arc((174, 37, 182, 45), 200, 340 + 360, fill=HC('5a5a68'))
    d.rectangle((226, 34, 234, 46), fill=HC('e8e0c8'), outline=HC('2a1a14')); d.rectangle((226, 34, 234, 37), fill=HC('a83a2a'))
    for yy in (40, 43): d.line((228, yy, 232, yy), fill=HC('8a8070'))
    # bedroom: a kid's drawing pinned up, hooks with a hat
    d.rectangle((246, 36, 256, 46), fill=HC('f0e8d0')); d.point((251, 36), fill=HC('c83a2a'))
    d.line((248, 44, 254, 44), fill=HC('6a9a4a')); d.ellipse((249, 39, 253, 42), fill=HC('e8b040')); d.line((247, 42, 249, 40), fill=HC('4a6aa8'))
    d.rectangle((292, 40, 300, 41), fill=HC('5a3826'))
    im = im.convert('RGBA')

    def furn(draw_fn, sort, block, occ=True):
        L_ = room_layer(); draw_fn(ImageDraw.Draw(L_)); add(L_, sort, [block] if block else [], None, occ=occ, foot=block or [(0, sort), (1, sort), (1, sort - 1), (0, sort - 1)])
    # ---- partition stubs between the rooms: top cap + end face
    def stub(x):
        def f(d):
            d.rectangle((x, TOP, x + 5, 50), fill=CAP); d.line((x, 50, x + 5, 50), fill=CAPHI)
            d.rectangle((x, 51, x + 5, 95), fill=HC('6a5a4c')); d.line((x, 51, x, 95), fill=HC('8a7866')); d.rectangle((x, 92, x + 5, 95), fill=HC('3a2418'))
        furn(f, 96, [(x, 96), (x + 6, 96), (x + 6, FLOOR0), (x, FLOOR0)])
    stub(94); stub(236)
    # ---- kitchen: iron range, counter with sink, little table
    def rng_(d):
        d.rectangle((20, 52, 42, 80), fill=HC('24242c'), outline=HC('0e0e14')); d.rectangle((22, 54, 40, 58), fill=HC('3a3a46'))
        d.rectangle((24, 64, 38, 76), fill=HC('16161c'), outline=HC('4a4a58')); d.rectangle((27, 70, 35, 74), fill=HC('c85a2a')); d.line((28, 71, 34, 71), fill=HC('ffb04a'))
        d.rectangle((26, 30, 30, 52), fill=HC('2a2a32')); d.ellipse((30, 48, 38, 54), fill=HC('5a6a7a'), outline=HC('1a1a22'))
    furn(rng_, 82, [(20, 82), (43, 82), (43, 74), (20, 74)])
    def counter(d):
        d.rectangle((46, 56, 92, 60), fill=HC('c8b48a'), outline=HC('3a2a1c')); d.rectangle((46, 61, 92, 81), fill=HC('7a4e30'), outline=HC('3a2418'))
        for x in (61, 77): d.line((x, 61, x, 81), fill=HC('3a2418'))
        for x in (55, 70, 85): d.point((x, 70), fill=HC('e8c070'))
        d.rectangle((64, 57, 76, 59), fill=HC('5a6a72')); d.line((70, 52, 70, 56), fill=HC('9aa4ac')); d.line((70, 52, 73, 52), fill=HC('9aa4ac'))
        d.rectangle((49, 53, 57, 56), fill=HC('a87a4a')); d.ellipse((80, 51, 88, 56), fill=HC('d86a3a'), outline=HC('6a2a1a'))   # board, fruit bowl
        d.rectangle((86, 46, 90, 55), fill=HC('b86a3a')); [d.point(p, fill=HC('6aa04a')) for p in ((87, 44), (89, 43), (88, 45), (86, 43))]
    furn(counter, 82, [(46, 82), (93, 82), (93, 74), (46, 74)])
    def ktable(d):
        d.rectangle((40, 104, 70, 108), fill=HC('9a6a42'), outline=HC('3a2418')); d.line((41, 105, 69, 105), fill=HC('b8865a'))
        for lx in (42, 67): d.rectangle((lx, 109, lx + 1, 116), fill=HC('5a3a22'))
        d.ellipse((46, 101, 52, 105), fill=HC('e8e0d0'), outline=HC('6a6a70')); d.rectangle((58, 102, 64, 104), fill=HC('f0e8d0'))
    furn(ktable, 116, [(40, 116), (71, 116), (71, 110), (40, 110)])
    for cx_, cy_ in ((32, 114), (74, 114)):
        def chair(d, cx_=cx_, cy_=cy_):
            d.rectangle((cx_, cy_ - 14, cx_ + 6, cy_ - 8), fill=HC('7a4e30'), outline=HC('3a2418')); d.rectangle((cx_, cy_ - 8, cx_ + 6, cy_ - 6), fill=HC('9a6a42'), outline=HC('3a2418'))
            d.line((cx_ + 1, cy_ - 5, cx_ + 1, cy_), fill=HC('3a2418')); d.line((cx_ + 5, cy_ - 5, cx_ + 5, cy_), fill=HC('3a2418'))
        furn(chair, cy_, [(cx_, cy_), (cx_ + 7, cy_), (cx_ + 7, cy_ - 4), (cx_, cy_ - 4)])
    # ---- living: bookshelf with a guitar, floor lamp, hearth, sofa, coffee table, TV, beanbag
    def shelf(d):
        d.rectangle((102, 30, 132, 78), fill=HC('5a3420'), outline=HC('1c1210')); d.rectangle((104, 32, 130, 76), fill=HC('2a1a14'))
        rnd = random.Random(9)
        for sy in (40, 52, 64, 76):
            d.rectangle((104, sy - 1, 130, sy), fill=HC('6a4228')); x = 105
            while x < 128 and sy < 76:
                w = rnd.choice((2, 2, 3)); h = rnd.randint(6, 9); c = rnd.choice(('8a2a2a', '2a4a6a', 'c8a050', '4a6a3a', 'e8d8b0', '6a3a5a'))
                d.rectangle((x, sy - 1 - h, x + w - 1, sy - 2), fill=HC(c)); d.point((x, sy - h), fill=tuple(min(255, v + 40) for v in HC(c))); x += w + (rnd.random() < .2)
        d.rectangle((118, 66, 128, 75), fill=HC('8a6a4a'), outline=HC('3a2a1c'))     # a box of keepsakes
        # the guitar leaning on it
        d.ellipse((132, 64, 142, 76), fill=HC('b8763a'), outline=HC('3a2010')); d.ellipse((135, 68, 139, 72), fill=HC('2a1a10'))
        d.line((137, 44, 137, 66), fill=HC('4a2a18')); d.line((138, 44, 138, 66), fill=HC('6a3a20')); d.rectangle((136, 41, 139, 44), fill=HC('2a1a10'))
    furn(shelf, 79, [(102, 79), (143, 79), (143, 74), (102, 74)])
    def lamp(d):
        d.polygon([(141, 42), (153, 42), (156, 52), (138, 52)], fill=HC('e8c078'), outline=HC('6a4a2a')); d.line((140, 51, 154, 51), fill=HC('f8dc98'))
        d.line((147, 52, 147, 86), fill=HC('3a2a20')); d.line((148, 52, 148, 86), fill=HC('6a5040')); d.ellipse((143, 85, 152, 88), fill=HC('2a2018'))
    furn(lamp, 88, [(144, 88), (152, 88), (152, 85), (144, 85)])
    def hearth(d):
        d.polygon([(184, 34), (224, 34), (226, 78), (182, 78)], fill=HC('b0785a'), outline=HC('3a2018'))
        for yy in range(38, 76, 6): d.line((186, yy, 222, yy), fill=HC('9a6448'))
        d.rectangle((180, 44, 228, 47), fill=HC('6a4228'), outline=HC('2a1a14'))
        d.rectangle((192, 54, 216, 78), fill=HC('120a0a')); d.arc((192, 48, 216, 62), 180, 360, fill=HC('3a2018'))
        d.line((194, 77, 214, 77), fill=HC('5a3a2a')); d.line((196, 76, 212, 75), fill=HC('7a4a2a'))
        for i, c in enumerate(('e8d8b0', 'c8a050', 'a85a3a')): d.rectangle((186 + i * 6, 38, 190 + i * 6, 43), fill=HC(c), outline=HC('2a1a14'))   # mantel bits
        d.ellipse((214, 37, 222, 43), fill=HC('d8c8a8'), outline=HC('4a3a2a')); d.line((218, 40, 218, 38), fill=HC('2a1a14'))
    furn(hearth, 80, [(182, 80), (227, 80), (227, 74), (182, 74)])
    def sofa(d):
        x0, x1 = 138, 198
        d.rectangle((x0 + 4, 88, x1 - 4, 99), fill=HC('7a2228'), outline=HC('2a0c10')); d.line((x0 + 5, 89, x1 - 5, 89), fill=HC('a83a3a'))
        for cx in (x0 + 4 + 17, x0 + 4 + 35): d.line((cx, 90, cx, 99), fill=HC('5a161c'))
        d.rectangle((x0 + 4, 99, x1 - 4, 108), fill=HC('9a2e30'), outline=HC('2a0c10')); d.line((x0 + 5, 100, x1 - 5, 100), fill=HC('c04a44'))
        for cx in (x0 + 4 + 17, x0 + 4 + 35): d.line((cx, 100, cx, 108), fill=HC('6a1a1e'))
        d.rectangle((x0 + 4, 108, x1 - 4, 112), fill=HC('5a161c'), outline=HC('2a0c10'))
        for ax in (x0, x1 - 6): d.rectangle((ax, 93, ax + 6, 112), fill=HC('8a2a2c'), outline=HC('2a0c10')); d.line((ax + 1, 94, ax + 5, 94), fill=HC('b84440'))
        d.polygon([(x0 + 8, 92), (x0 + 16, 91), (x0 + 15, 100), (x0 + 8, 99)], fill=HC('d8b070'), outline=HC('6a4a2a'))   # cushion
        d.polygon([(x1 - 22, 99), (x1 - 12, 98), (x1 - 10, 110), (x1 - 20, 112)], fill=HC('5a6a4a'), outline=HC('2a3020'))   # throw blanket
        d.rectangle((x0 + 26, 100, x0 + 32, 103), fill=HC('e8e0c8'))   # a book left open
    furn(sofa, 112, [(138, 112), (199, 112), (199, 98), (138, 98)])
    def ctable(d):
        d.rectangle((150, 114, 186, 119), fill=HC('7a4a2c'), outline=HC('2a1a10')); d.line((151, 115, 185, 115), fill=HC('9a6440'))
        d.rectangle((150, 120, 186, 123), fill=HC('5a361e'), outline=HC('2a1a10'))
        d.ellipse((154, 112, 159, 116), fill=HC('e8e0d0'), outline=HC('5a5a60')); d.rectangle((163, 113, 174, 117), fill=HC('e8dcc0'), outline=HC('8a8070'))
        d.line((165, 115, 172, 115), fill=HC('9a9080')); d.rectangle((178, 112, 183, 116), fill=HC('2a2a30')); d.rectangle((179, 113, 182, 114), fill=HC('6aa0c8'))
    furn(ctable, 124, [(150, 124), (187, 124), (187, 119), (150, 119)])
    def tv(d):
        d.rectangle((102, 128, 132, 138), fill=HC('6a4228'), outline=HC('2a1a10')); d.line((103, 129, 131, 129), fill=HC('8a5a38')); d.line((117, 130, 117, 137), fill=HC('3a2418'))
        d.rectangle((106, 112, 128, 128), fill=HC('3a3a44'), outline=HC('14141a')); d.rectangle((110, 114, 124, 126), fill=HC('2a2a32'))
        for yy in range(115, 126, 2): d.line((111, yy, 123, yy), fill=HC('34343e'))
        d.line((120, 108, 124, 112), fill=HC('8a8a96')); d.line((114, 107, 112, 112), fill=HC('8a8a96'))
        # the cables snaking to the wall
        d.line([(110, 138), (104, 141)], fill=HC('1a1a20'))
        d.rectangle((134, 132, 142, 137), fill=HC('d8d0c0'), outline=HC('4a4a50')); d.line((135, 134, 141, 134), fill=HC('8a8a90'))   # a game console
        d.line([(132, 134), (130, 136), (126, 138)], fill=HC('2a2a30'))
    furn(tv, 139, [(102, 139), (133, 139), (133, 130), (102, 130)])
    def beanbag(d):
        d.ellipse((198, 116, 222, 134), fill=HC('3a4a6a'), outline=HC('14182a')); d.ellipse((202, 118, 214, 126), fill=HC('4e608a')); d.arc((204, 122, 218, 132), 0, 180, fill=HC('2a344e'))
    furn(beanbag, 134, [(199, 134), (221, 134), (221, 124), (199, 124)])
    # papers and a dropped sock on the floor, a plant in the corner
    def clutter(d):
        for (x, y, r) in ((128, 140 - 4, 0), (90, 128, 1), (226, 106, 0)):
            d.polygon([(x, y), (x + 7, y - 1), (x + 8, y + 4), (x + 1, y + 5)], fill=HC('e8e0cc'), outline=HC('9a9080'))
        d.rectangle((182, 128, 186, 130), fill=HC('c8c0b0'))
    furn(clutter, 75, None, occ=False)
    def plant(d):
        d.polygon([(223, 76), (233, 76), (231, 86), (225, 86)], fill=HC('b0603a'), outline=HC('4a2014'))
        for (a_, b_) in ((-6, -10), (-2, -14), (3, -12), (6, -8), (0, -9)): d.line((228, 76, 228 + a_, 76 + b_), fill=HC('4a7a3a')); d.point((228 + a_, 76 + b_), fill=HC('7aaa5a'))
    furn(plant, 86, [(223, 86), (233, 86), (233, 80), (223, 80)])
    # ---- bedroom: bed with a patchwork quilt, crate with a candle, chest, coat rack with a hat, boots
    def bed(d):
        d.rectangle((256, 40, 294, 60), fill=HC('6a4228'), outline=HC('2a1a10')); d.line((257, 41, 293, 41), fill=HC('8a5a38'))
        for x in (264, 275, 286): d.line((x, 42, x, 60), fill=HC('4a2a18'))
        d.rectangle((256, 60, 294, 104), fill=HC('e8dcc4'), outline=HC('2a1a10'))
        d.rectangle((260, 61, 290, 69), fill=HC('f4ecdc'), outline=HC('8a7a6a'))     # pillow
        pal = [HC('7a2a2a'), HC('c89a4a'), HC('3a5a7a'), HC('5a7a4a'), HC('a85a3a'), HC('d8c8a0')]
        for y in range(74, 104):
            for x in range(257, 294):
                px_ = d._image.load(); k = ((x - 257) // 6 + ((y - 74) // 6) * 3) % 6
                px_[x, y] = pal[k] + (255,) if (x - 257) % 6 and (y - 74) % 6 else HC('2a1a14') + (255,)
        d.line((257, 74, 293, 74), fill=HC('f4ecdc')); d.rectangle((256, 104, 294, 108), fill=HC('5a3420'), outline=HC('2a1a10'))
        d.ellipse((268, 76, 280, 84), fill=HC('8a6a4a'), outline=HC('3a2a1c')); d.ellipse((270, 74, 276, 78), fill=HC('8a6a4a'), outline=HC('3a2a1c'))   # stuffed toy
    furn(bed, 108, [(256, 108), (295, 108), (295, 74), (256, 74)])
    def crate(d):
        d.rectangle((243, 70, 253, 82), fill=HC('9a6a42'), outline=HC('3a2418')); d.line((243, 76, 253, 76), fill=HC('6a4228'))
        d.rectangle((247, 65, 249, 70), fill=HC('f0e4c0')); d.rectangle((245, 69, 251, 70), fill=HC('8a8a90'))
    furn(crate, 82, [(243, 82), (254, 82), (254, 76), (243, 76)])
    def chest(d):
        d.rectangle((260, 112, 290, 124), fill=HC('7a4a2a'), outline=HC('2a1a10')); d.rectangle((260, 112, 290, 116), fill=HC('9a6440'), outline=HC('2a1a10'))
        for x in (266, 284): d.line((x, 112, x, 124), fill=HC('c8a050'))
        d.rectangle((273, 116, 277, 119), fill=HC('e8c060'))
    furn(chest, 125, [(260, 125), (291, 125), (291, 118), (260, 118)])
    def rack(d):
        d.line((298, 72, 298, 108), fill=HC('4a2a18')); d.line((299, 72, 299, 108), fill=HC('6a4228')); d.line((294, 108, 303, 108), fill=HC('3a2010'))
        d.line((294, 76, 303, 74), fill=HC('4a2a18'))
        d.ellipse((290, 66, 302, 74), fill=HC('8a5a32'), outline=HC('3a2010')); d.rectangle((293, 62, 299, 69), fill=HC('9a6a3a'), outline=HC('3a2010')); d.line((293, 68, 299, 68), fill=HC('5a2a1a'))   # hat
        d.polygon([(300, 76), (304, 76), (305, 98), (298, 98)], fill=HC('5a6a7a'), outline=HC('2a303a'))   # coat
    furn(rack, 109, [(295, 109), (303, 109), (303, 105), (295, 105)])
    def boots_(d):
        for o in (0, 6): d.rectangle((280 + o, 128, 283 + o, 135), fill=HC('5a3420'), outline=HC('2a1408')); d.line((280 + o, 135, 285 + o, 135), fill=HC('2a1408'))
    furn(boots_, 134, None, occ=False)
    # the cat asleep where the window light lands
    def cat(d):
        d.ellipse((236, 124, 250, 132), fill=HC('e8e4dc'), outline=HC('4a4448')); d.ellipse((246, 122, 254, 129), fill=HC('e8e4dc'), outline=HC('4a4448'))
        d.polygon([(247, 123), (248, 119), (250, 122)], fill=HC('e8e4dc'), outline=HC('4a4448')); d.polygon([(251, 122), (253, 119), (254, 123)], fill=HC('e8e4dc'), outline=HC('4a4448'))
        d.line((249, 126, 250, 126), fill=HC('4a4448')); d.line((252, 126, 253, 126), fill=HC('4a4448'))
        d.arc((228, 124, 240, 134), 90, 230, fill=HC('4a4448')); d.ellipse((239, 125, 243, 128), fill=HC('a8a4a0'))
    furn(cat, 132, [(236, 132), (254, 132), (254, 127), (236, 127)])
    for o in sorted(OBJ, key=lambda o: o['sort']): im.alpha_composite(o['img'].crop((0, 0, RW, RH)))
    blocks = [b for o in OBJ for b in o['block']] + [
        [(0, 0), (RW, 0), (RW, FLOOR0 + 3), (0, FLOOR0 + 3)],
        [(0, 0), (RX0 + 4, 0), (RX0 + 4, RH), (0, RH)], [(RX1 - 4, 0), (RW, 0), (RW, RH), (RX1 - 4, RH)],
        [(0, FLOOR1 - 1), (149, FLOOR1 - 1), (149, RH), (0, RH)], [(171, FLOOR1 - 1), (RW, FLOOR1 - 1), (RW, RH), (171, RH)]]
    return im, list(OBJ), blocks

HOUSE_LIGHTS = [(147, 56, 64, 1.0), (204, 70, 62, .9), (248, 66, 24, .5), (31, 70, 18, .35)]

def room_light2(im, lights):
    a = np.asarray(im.convert('RGB')).astype(np.float32)
    Y, X = np.mgrid[0:RH, 0:RW]
    vig = (.72 + .28 * np.clip(1 - np.abs(X - 170) / 170, 0, 1) ** .7)[..., None]
    base = a * np.array([.46, .40, .43]) * vig            # dim and a little cool in the shadows
    warm = np.zeros((RH, RW), np.float32)
    for (cx, cy, r, amt) in lights:
        dd = np.hypot(X - cx, (Y - cy) * 1.35) / r
        warm = np.maximum(warm, np.where(dd < 1, np.ceil((1 - dd) * 4) / 4, 0) * amt)
    lit = base + a * warm[..., None] * np.array([.62, .44, .22]) + warm[..., None] * np.array([40, 18, 0])
    black = (a.sum(-1) < 30)[..., None]
    out = np.where(black, a, lit)
    o = Image.fromarray(np.clip(out, 0, 255).astype(np.uint8)).convert('RGBA'); o.putalpha(im.getchannel('A'))
    return o
