# Scape style kit v0.1: hand-drawn stamps (tiles, tufts, tree clumps, pine tiers, rocks) in three looks.
# Everything below is drawn from character grids, then placed by hand-tuned layout, never generated noise.
src3 = open('/tmp/hero/ranch3.py').read()
exec(src3[:src3.rindex("if __name__ == '__main__':")])

def grid(rows): return [r for r in rows]

# ---------- stamps (symbols: O outline, S shadow, M mid, L light, H highlight, l leaf mark, D dark, . clear) ----------
CLUMP = grid([
"....OOOOOOO.....",
"..OOHHLLLLLOO...",
".OHHLLLLLLLMMO..",
".OHLLlLLLLMMMMO.",
"OHLLLLLLLMMlMMMO",
"OLLLLLLlLMMMMMSO",
"OLLlLLLLMMMMMSSO",
"OMLLLLMMMMlMSSSO",
"OMMLMMMMMMMSSSSO",
".OMMMMlMMMSSSSO.",
".OSMMMMMSSSSSSO.",
"..OOSSSSSSSSOO..",
"....OOOOOOOO....",
])
CLUMP_S = grid([
"...OOOOO...",
".OOHLLLLOO.",
"OHLLLLLMMMO",
"OLLlLLMMMSO",
"OLLLLMMlMSO",
"OMLLMMMMSSO",
".OMMMMSSSO.",
"..OOSSSOO..",
"....OOO....",
])
TRUNK = grid([
"..ODDO..",
"..OMDO..",
"..OMDO..",
"..OLMDO.",
".OLMMDO.",
".OLMMDO.",
".OLMMDDO",
"OLMMMMDO",
"OLMOOMDDO",
"OOO..OOO.",
])
PINE_T = [grid([
"......O......",
".....OHO.....",
"....OHLMO....",
"...OHLLMMO...",
"..OLLLMMMSO..",
".OLLlLMMSSSO.",
"OOMMMMMSSSOOO",
"..OOOOOOOO...",
]), grid([
".......O.......",
"......OHO......",
".....OHLMO.....",
"....OHLLMMO....",
"...OHLLlMMSO...",
"..OLLLLMMMSSO..",
".OLLlLMMMlSSSO.",
"OOMMMMMMMSSSSOO",
"..OOOOOOOOOOO..",
]), grid([
"........O........",
".......OHO.......",
"......OHLMO......",
".....OHLLMMO.....",
"....OHLlLMMSO....",
"...OLLLLMMMSSO...",
"..OLLlLLMMMlSSO..",
".OLLLLLMMMMSSSSO.",
"OOMMMMMMMMMSSSSOO",
"..OOOOOOOOOOOOO..",
])]
ROCK = grid([
"...OOOOO....",
"..OHHLLMOO..",
".OHLLLLMMMO.",
"OHLLLLMMMMSO",
"OLLLLMMMMSSO",
"OMLMMMMMSSSO",
".OOSSSSSSOO.",
"...OOOOOO...",
])
TUFTS = [grid([
"..L....",
".LML.L.",
"LMDMLML",
]), grid([
"...L..",
".L.ML.",
"LMLDML",
]), grid([
".L...L.",
".ML.LM.",
"LDMLMDL",
])]
FLOWERS = [grid([
".F.",
"FCF",
".M.",
]), grid([
"F.F",
".M.",
])]
PEBBLES = [grid([
".PP.",
"PQQD",
".DD.",
]), grid([
"PQ",
"DD",
])]

# ---------- three looks ----------
LOOKS = {
 'A': dict(name='Clean',
    grass=['c9a95c', 'd6b86a', 'b8994e'], grass_green=['9aa04c', 'aab05a'], dirt=['d0a06a', 'c08f5c', 'b07e50'],
    lip_hi='e4c878', lip_lo='8a6a3c', tuft=dict(L='e2c676', M='b8994e', D='8a7038'),
    leaf=dict(O='2e3a22', S='4a5c2c', M='6e8a3a', L='92a84a', H='c2c464', l='5c7432', D='5a3a24'),
    pine=dict(O='1e2c26', S='2e4636', M='446648', L='5e8458', H='8aa86a', l='3a5640'),
    rock=dict(O='3a2e2a', S='6a5a50', M='8e7c6c', L='b0a08a', H='d4c4a8'),
    detail=1.0, outline_trees=True),
 'B': dict(name='Warm and rich',
    grass=['c4a258', 'd4b468', 'b0904a', 'e0c47a'], grass_green=['8e9a48', 'a4ac58', '7a8a40'], dirt=['d4a46c', 'c4925e', 'b28052', 'e0b880'],
    lip_hi='ecd088', lip_lo='7a5a32', tuft=dict(L='e8cc7c', M='b0904a', D='7e6434'),
    leaf=dict(O='3a3a20', S='4e5a28', M='748a36', L='9cae46', H='d6cc6a', l='5e7430', D='5a3a24'),
    pine=dict(O='22302a', S='34503c', M='4c7250', L='6a9060', H='a0b876', l='40604a'),
    rock=dict(O='4a3628', S='7a6250', M='9e8670', L='c0aa8c', H='e2ceac'),
    detail=1.6, outline_trees=False),
 'C': dict(name='Storybook bold',
    grass=['cfa850', 'e0bc5e', 'b48e40'], grass_green=['a4a444', 'b8b852'], dirt=['dca468', 'c48c52', 'b07a46'],
    lip_hi='f0d070', lip_lo='5a3a1c', tuft=dict(L='f0d070', M='b48e40', D='5a3a1c'),
    leaf=dict(O='1a1a14', S='3e5a24', M='64902e', L='8cb43c', H='c8dc5a', l='4e7428', D='3a2414'),
    pine=dict(O='141c18', S='2a4a34', M='3e6c46', L='5c925a', H='8ec474', l='2e5438'),
    rock=dict(O='1a1612', S='6a5444', M='927a62', L='bca484', H='e8d4b0'),
    detail=.7, outline_trees=True),
}

def stamp(px, x0, y0, rows, pal, flip=False, w=None, h=None):
    for j, row in enumerate(rows):
        if flip: row = row[::-1]
        for i, ch in enumerate(row):
            if ch == '.' or ch not in pal: continue
            x, y = x0 + i, y0 + j
            if 0 <= x < (w or MW) and 0 <= y < (h or MH):
                c = pal[ch]; px[x, y] = (hx3(c) if isinstance(c, str) else c) + ((255,) if len(px[x, y]) == 4 else ())

def blobs(seed, cell, thr, w=MW, h=MH):
    return lowfreq(seed, cell, w, h) > thr

def ground_kit(L):
    rng = random.Random(7)
    nz = np.random.default_rng(4).random((MH, MW))
    G = [hx3(c) for c in L['grass']]
    a = np.zeros((MH, MW, 3), np.uint8); a[:] = G[0]
    # big soft tone shapes with clean edges (no dithering)
    a[blobs(8, 40, .58)] = G[1]
    a[blobs(13, 34, .62)] = G[2]
    if len(G) > 3: a[blobs(21, 26, .7)] = G[3]
    gg = [hx3(c) for c in L['grass_green']]
    green = blobs(33, 30, .64); a[green] = gg[0]
    a[green & blobs(34, 14, .6)] = gg[1]
    if len(gg) > 2: a[green & blobs(35, 10, .72)] = gg[2]
    # dirt: yard, tracks, worn paths (door -> barn, door -> field), paddock floor
    dm = np.zeros((MH, MW), bool)
    for y in range(MH):
        for x in range(MW): dm[y, x] = is_dirt(x, y, .5)
    worn = Image.new('L', (MW, MH), 0); wd = ImageDraw.Draw(worn)
    wd.line([(200, 132), (150, 130), (100, 112), (60, 100)], fill=255, width=7)     # to the barn
    wd.line([(230, 168), (260, 210), (280, 262)], fill=255, width=6)                 # to the field
    wd.ellipse((180, 150, 256, 196), fill=255)                                       # fire circle
    dm |= np.asarray(worn) > 0
    pim = Image.new('L', (MW, MH), 0); ImageDraw.Draw(pim).polygon(PADDOCK, fill=255); dm |= np.asarray(pim) > 0
    D = [hx3(c) for c in L['dirt']]
    dirt = np.zeros((MH, MW, 3), np.uint8); dirt[:] = D[0]
    dirt[blobs(41, 22, .6)] = D[1]
    if len(D) > 3: dirt[blobs(44, 18, .7)] = D[3]
    a = np.where(dm[..., None], dirt, a)
    # wheel ruts: a darker worn band down the middle of the tracks
    for y in range(MH):
        for x in range(MW):
            if dm[y, x] and track_dist(x, y) < 3.2: a[y, x] = D[2]
    im = Image.fromarray(a, 'RGB'); px = im.load()
    # the lip where grass meets dirt: grass overhang (scalloped), lit top, dark line on the dirt
    hi, lo = hx3(L['lip_hi']), hx3(L['lip_lo'])
    for y in range(1, MH - 2):
        for x in range(MW):
            if dm[y, x] and not dm[y - 1, x]:
                bump = (x // 3) % 3 == 0
                if bump and dm[y + 1, x]:
                    px[x, y] = tuple(a[y - 1, x]); px[x, y + 1] = lo
                else: px[x, y] = lo
            if (not dm[y, x]) and dm[y + 1, x] and not dm[y - 1, x]:
                pass
            if (not dm[y, x]) and dm[y - 1, x]:
                px[x, y] = hi
    # tilled field (furrows on the diagonal)
    fm_img = Image.new('L', (MW, MH), 0); ImageDraw.Draw(fm_img).polygon(FIELD, fill=255); fm = np.asarray(fm_img) > 0
    soil = [hx3('8a5434'), hx3('6a3e26'), hx3('a8683a')]
    for y in range(MH):
        for x in range(MW):
            if not fm[y, x]: continue
            k = (x + y) % 7
            px[x, y] = soil[1] if k == 0 else soil[2] if k in (3, 4) else soil[0]
            if k == 3 and (x - y) % 6 == 0:
                px[x, y] = hx3('8ab85a');
                if y > 1: px[x, y - 1] = hx3('6a9a4a'); px[x - 1 if x else x, y - 1] = hx3('8ab85a')
    # hand-placed detail clusters: tufts, flowers, pebbles
    tp = L['tuft']
    def clear(x, y, r=4): return 0 <= x < MW and 0 <= y < MH and not dm[min(MH - 1, y), min(MW - 1, x)] and not fm[min(MH - 1, y), min(MW - 1, x)]
    n_cl = int(60 * L['detail'])
    for _ in range(n_cl):
        cx, cy = rng.randrange(8, MW - 8), rng.randrange(8, MH - 4)
        if not clear(cx, cy): continue
        for k in range(rng.randint(2, 4)):
            x, y = cx + rng.randint(-9, 9), cy + rng.randint(-4, 4)
            if clear(x, y) and clear(x + 6, y):
                stamp(px, x, y - 3, rng.choice(TUFTS), tp, flip=rng.random() < .5)
    for _ in range(int(22 * L['detail'])):
        cx, cy = rng.randrange(8, MW - 8), rng.randrange(8, MH - 4)
        if not clear(cx, cy): continue
        col = rng.choice([('f6e6b0', 'ffcf6a'), ('e06a4a', 'ffcf6a'), ('c8a0e0', 'fff0b0')])
        for k in range(rng.randint(2, 5)):
            x, y = cx + rng.randint(-6, 6), cy + rng.randint(-3, 3)
            if clear(x, y): stamp(px, x, y, rng.choice(FLOWERS), dict(F=col[0], C=col[1], M=L['tuft']['M']))
    for _ in range(int(26 * L['detail'])):
        cx, cy = rng.randrange(8, MW - 8), rng.randrange(8, MH - 4)
        if not dm[cy, cx]: continue
        for k in range(rng.randint(1, 3)):
            x, y = cx + rng.randint(-5, 5), cy + rng.randint(-2, 2)
            if 0 <= x < MW - 4 and 0 <= y < MH - 3 and dm[y, x]:
                stamp(px, x, y, rng.choice(PEBBLES), dict(P=L['dirt'][-1] if len(L['dirt']) > 3 else 'e0b880', Q=L['dirt'][0], D=L['lip_lo']))
    return im

# ---------- trees, bushes, rocks from stamps ----------
ARR = [  # clump layouts (x, y, back?) relative to canopy top-left; three designed silhouettes
    [(2, 9, 1), (16, 7, 1), (9, 0, 0), (0, 14, 0), (17, 14, 0), (8, 17, 0)],
    [(4, 6, 1), (14, 2, 0), (0, 12, 0), (16, 11, 0), (7, 15, 0)],
    [(0, 6, 1), (18, 8, 1), (8, 0, 0), (3, 13, 0), (14, 15, 0), (22, 14, 0)],
]
def shade_pal(p, k):
    return {c: tuple(max(0, min(255, int(v * k))) for v in hx3(h)) for c, h in p.items()}
def kit_tree(L, x, y, var, flip=False, small=False):
    def f(d, L_):
        px = L_.load(); lp = dict(L['leaf'])
        if not L['outline_trees']: lp['O'] = lp['S']
        arr = ARR[var % 3]; wmax = max(a[0] for a in arr) + 16
        if flip: arr = [(wmax - 16 - ax, ay, b) for ax, ay, b in arr]
        cw = wmax; ch = max(a[1] for a in arr) + 13
        x0 = x - cw // 2; y0 = y - 12 - ch
        stamp(px, x - 4, y - 10, TRUNK, dict(O=lp['O'] if L['outline_trees'] else '3a2414', D=lp['D'], M='8e5e34', L='b07a46'), flip=flip)
        for ax, ay, back in sorted(arr, key=lambda a: (-a[2], a[1])):
            pal = shade_pal(lp, .78) if back else {k: hx3(v) for k, v in lp.items()}
            stamp(px, x0 + ax, y0 + ay, CLUMP, pal, flip=flip ^ (ax % 2 == 1))
        # dark underside over the trunk top
        for i in range(-5, 6):
            yy = y - 13 + (abs(i) > 3)
            if px[x + i, yy][3]: px[x + i, yy] = hx3(lp['S']) + (255,)
    foot = [(x - 4, y + 1), (x + 4, y + 1), (x + 4, y - 3), (x - 4, y - 3)]
    simple(y, f, [foot], ('blob', x, y, 18, 5), foot)

def kit_pine(L, x, y, tiers=4, flip=False):
    def f(d, L_):
        px = L_.load(); pp = dict(L['pine'])
        if not L['outline_trees']: pp['O'] = pp['S']
        stamp(px, x - 4, y - 8, TRUNK[2:], dict(O=pp['O'] if L['outline_trees'] else '2a2014', D=L['leaf']['D'], M='7a4e2c', L='9a6a3e'))
        widths = [PINE_T[2], PINE_T[2], PINE_T[1], PINE_T[1], PINE_T[0], PINE_T[0]][:tiers][::-1]
        widths = list(reversed([PINE_T[min(2, (tiers - 1 - t) * 3 // tiers)] for t in range(tiers)]))
        yy = y - 8
        for t in range(tiers):
            g_ = PINE_T[min(2, 2 - (t * 3) // tiers)]
            hgt = len(g_); yy -= hgt - 3
            stamp(px, x - len(g_[0]) // 2, yy, g_, pp, flip=flip)
    foot = [(x - 3, y + 1), (x + 3, y + 1), (x + 3, y - 2), (x - 3, y - 2)]
    simple(y, f, [foot], ('blob', x, y, 11, 4), foot)

def kit_bush(L, x, y, var):
    def f(d, L_):
        px = L_.load(); lp = {k: hx3(v) for k, v in L['leaf'].items()}
        if not L['outline_trees']: lp['O'] = lp['S']
        for i, (ax, ay) in enumerate([[(-9, -8), (0, -10), (-4, -6)], [(-10, -7), (-2, -9), (3, -6)], [(-6, -9), (-1, -7)]][var % 3]):
            stamp(px, x + ax, y + ay, CLUMP_S, lp if i else shade_pal(L['leaf'], .82), flip=(i + var) % 2 == 0)
    foot = [(x - 7, y + 1), (x + 7, y + 1), (x + 7, y - 3), (x - 7, y - 3)]
    simple(y, f, [foot], ('blob', x - 1, y, 10, 3), foot)

def kit_rock(L, x, y, flip=False):
    def f(d, L_): stamp(L_.load(), x - 6, y - 7, ROCK, L['rock'], flip=flip)
    foot = [(x - 6, y + 1), (x + 6, y + 1), (x + 6, y - 2), (x - 6, y - 2)]
    simple(y, f, [foot], ('blob', x, y, 7, 2), foot)

def kit_tallgrass(L, x, y, w, seed):
    def f(d, L_):
        rnd = random.Random(seed); px = L_.load(); tp = L['tuft']
        for i in range(0, w, 3):
            stamp(px, x + i + rnd.randint(-1, 1), y - 6 + rnd.randint(-1, 1), [r for r in rnd.choice(TUFTS)] * 1, tp, flip=rnd.random() < .5)
            stamp(px, x + i + rnd.randint(-1, 1), y - 3, rnd.choice(TUFTS), tp, flip=rnd.random() < .5)
    foot = [(x, y + 1), (x + w, y + 1), (x + w, y - 4), (x, y - 4)]
    L_ = new_layer(); f(ImageDraw.Draw(L_), L_); add(L_, y, (), None, foot=foot)

# ---------- lived-in props ----------
def washing_line(x0, y0, x1, y1):
    def f(d, L_):
        for (px_, py_) in ((x0, y0), (x1, y1)):
            d.rectangle((px_ - 1, py_ - 22, px_ + 1, py_), fill=C('w0')); d.line([(px_ + 1, py_ - 22), (px_ + 1, py_)], fill=C('w3'))
        pts = [(x0 + (x1 - x0) * t / 20, y0 - 20 + (y1 - y0) * t / 20 + 3 * math.sin(math.pi * t / 20)) for t in range(21)]
        d.line(pts, fill=C('m2'))
        for i, (t, c, w_, h_) in enumerate(((3, 'cr', 6, 7), (7, 'q0', 5, 9), (11, 'c1', 7, 6), (15, 'y0', 4, 5))):
            px_, py_ = pts[t]
            d.rectangle((px_, py_ + 1, px_ + w_, py_ + h_), fill=C(c), outline=C('w3'))
            d.line([(px_ + 1, py_ + 1), (px_ + 1, py_ + h_ - 1)], fill=(255, 255, 255))
    simple(max(y0, y1), f, [[(x0 - 1, y0 - 2), (x0 + 1, y0 - 2), (x0 + 1, y0 + 1), (x0 - 1, y0 + 1)], [(x1 - 1, y1 - 2), (x1 + 1, y1 - 2), (x1 + 1, y1 + 1), (x1 - 1, y1 + 1)]],
           foot=[(x0, y0 + 1), (x1, y1 + 1), (x1, y1 - 1), (x0, y0 - 1)])

def woodpile(x, y):
    def f(d, L_):
        for r, n in ((0, 5), (1, 4), (2, 3)):
            for i in range(n):
                cx, cy = x + i * 5 + r * 2 + 2, y - 3 - r * 4
                d.ellipse((cx - 2, cy - 2, cx + 2, cy + 2), fill=C('w1'), outline=C('w3')); d.point((cx, cy), fill=C('w2'))
        d.line([(x + 26, y), (x + 30, y - 10)], fill=C('w2')); d.polygon([(x + 28, y - 11), (x + 33, y - 12), (x + 32, y - 8)], fill=C('m1'), outline=C('m2'))
    foot = [(x, y + 1), (x + 30, y + 1), (x + 30, y - 4), (x, y - 4)]
    simple(y, f, [foot], (foot, 10), foot)

def wheelbarrow(x, y):
    def f(d, L_):
        d.polygon([(x, y - 9), (x + 14, y - 9), (x + 12, y - 3), (x + 2, y - 3)], fill=C('t0'), outline=C('t3')); d.line([(x + 1, y - 8), (x + 13, y - 8)], fill=C('t1'))
        d.ellipse((x + 10, y - 5, x + 15, y), fill=C('m2')); d.point((x + 12, y - 3), fill=C('m1'))
        d.line([(x, y - 6), (x - 6, y - 4)], fill=C('w2')); d.line([(x + 2, y - 3), (x + 1, y)], fill=C('w3'))
        d.line([(x + 3, y - 10), (x + 9, y - 10)], fill=C('g0'))
    foot = [(x - 6, y + 1), (x + 15, y + 1), (x + 15, y - 3), (x - 6, y - 3)]
    simple(y, f, [foot], (foot, 9), foot)

def bucket(x, y):
    def f(d, L_):
        d.polygon([(x, y - 6), (x + 6, y - 6), (x + 5, y), (x + 1, y)], fill=C('m0'), outline=C('m2')); d.line([(x + 1, y - 5), (x + 5, y - 5)], fill=C('q1'))
        d.arc((x, y - 10, x + 6, y - 4), 180, 360, fill=C('m2'))
    simple(y, f, [[(x, y - 2), (x + 6, y - 2), (x + 6, y + 1), (x, y + 1)]], ([(x, y), (x + 6, y), (x + 6, y - 2), (x, y - 2)], 6))

def boots(x, y):
    def f(d, L_):
        for o in (0, 5): d.rectangle((x + o, y - 5, x + o + 2, y), fill=C('w3')); d.line([(x + o, y), (x + o + 4, y)], fill=C('w3')); d.point((x + o + 1, y - 4), fill=C('w2'))
    L_ = new_layer(); f(ImageDraw.Draw(L_), L_); add(L_, y, (), None, occ=False)

def sign(x, y):
    def f(d, L_):
        d.line([(x, y - 12), (x, y)], fill=C('w2')); d.line([(x + 1, y - 12), (x + 1, y)], fill=C('w3'))
        d.polygon([(x - 8, y - 16), (x + 8, y - 16), (x + 12, y - 13), (x + 8, y - 10), (x - 8, y - 10)], fill=C('w1'), outline=C('w3'))
        d.line([(x - 5, y - 13), (x + 6, y - 13)], fill=C('w3'))
    simple(y, f, [[(x - 1, y - 2), (x + 2, y - 2), (x + 2, y + 1), (x - 1, y + 1)]], ([(x - 1, y), (x + 2, y), (x + 2, y - 1), (x - 1, y - 1)], 16))

def build_kit(L):
    global OBJ
    OBJ = []
    house(); barn()
    fence(PADDOCK, gaps=((26, 46, 205),))
    trough(260, 145); barrel(296, 140); trough(66, 160); bucket(290, 150)
    bale(26, 190); bale(48, 176); bale(150, 216)
    windmill(432, 128); tank(450, 140)
    scarecrow(320, 262); cactus(250, 34, 16); cactus(20, 272)
    firepit(218, 176); mailbox(26, 292); sign(150, 252)
    washing_line(304, 104, 352, 120); woodpile(92, 86); wheelbarrow(250, 232); boots(198, 120)
    kit_tree(L, 404, 198, 0); kit_tree(L, 372, 124, 1, True); kit_tree(L, 118, 30, 2); kit_tree(L, 472, 230, 1)
    for i, (x, y, t) in enumerate(((448, 216, 5), (466, 252, 4), (436, 276, 5), (470, 296, 4), (414, 298, 3),
                                    (10, 50, 4), (30, 34, 5), (150, 300, 3), (188, 298, 4), (478, 178, 3), (298, 22, 3))):
        kit_pine(L, x, y, t, flip=i % 2 == 1)
    for i, (x, y) in enumerate(((332, 182), (98, 252), (240, 222), (382, 232), (462, 102), (60, 124), (346, 62), (180, 202))):
        kit_bush(L, x, y, i)
    for i, (x, y) in enumerate(((140, 190), (284, 192), (358, 162), (90, 104), (460, 204), (230, 282))):
        kit_rock(L, x, y, flip=i % 2 == 1)
    for i, (x, y, w) in enumerate(((176, 232, 16), (108, 288, 20), (300, 212, 14), (40, 242, 18), (250, 70, 14), (390, 32, 18), (2, 214, 14), (96, 214, 12))):
        kit_tallgrass(L, x, y, w, 70 + i)
    return list(OBJ)

def compose_kit(L, objs, mode):
    global OBJ
    OBJ = objs
    g = ground_kit(L)
    sh = Image.new('L', (MW, MH), 0); s = ImageDraw.Draw(sh)
    ao = Image.new('L', (MW, MH), 0); a_ = ImageDraw.Draw(ao)
    def cross(o_, a, b): return (a[0] - o_[0]) * (b[1] - o_[1]) - (a[1] - o_[1]) * (b[0] - o_[0])
    for o in OBJ:
        if o['shadow'] and o['shadow'][0] == 'blob':
            _, bx, by, rx, ry = o['shadow']
            sl = {'day': .3, 'gold': .9, 'dusk': 1.2, 'night': -.5}[mode]
            ox = rx * sl; s.ellipse((bx - rx + min(0, ox), by - ry, bx + rx + max(0, ox), by + ry * .8), fill=255)
            a_.ellipse((bx - rx * .45, by - ry * .5, bx + rx * .45, by + ry * .5), fill=255)
        elif o['shadow']:
            foot, h = o['shadow']; Lh = h * SHLEN[mode]
            off = (-Lh * .8, Lh * .25) if mode == 'night' else (Lh, -Lh * .08)
            pts = sorted(set([(round(x, 1), round(y, 1)) for x, y in foot] + [(round(x + off[0], 1), round(y + off[1], 1)) for x, y in foot]))
            lo, up = [], []
            for p_ in pts:
                while len(lo) >= 2 and cross(lo[-2], lo[-1], p_) <= 0: lo.pop()
                lo.append(p_)
            for p_ in reversed(pts):
                while len(up) >= 2 and cross(up[-2], up[-1], p_) <= 0: up.pop()
                up.append(p_)
            s.polygon(lo[:-1] + up[:-1], fill=255)
    g.paste(ImageChops.multiply(g, Image.new('RGB', g.size, STINT[mode])), (0, 0), sh)
    g.paste(ImageChops.multiply(g, Image.new('RGB', g.size, (150, 120, 140))), (0, 0), ao)
    im = g.convert('RGBA')
    for o in sorted(OBJ, key=lambda o: o['sort']): im.alpha_composite(o['img'])
    return im
