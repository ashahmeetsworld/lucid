"""throatkit.py · what the Throat is made of: bone plaster, cloth, copper and paper low down; clean white stone and falling water on top"""
from heartkit import *
BONE, GOLD, RUST, COPPER, WHITE, SHADE = '#cdb48e', '#d8a04a', '#b8603c', '#a8643c', '#dfe3ea', '#97a0c0'
CLOTH = ['#d8743c', '#e0a848', '#b8483c', '#e8d0a0', '#7a8a6a', '#c88a58', '#8a4a50']
LEAF = ['#16383e', '#1f5a4a', '#2f7d52', '#58a35a', '#a4d07a']

def crag(w, h, R, c, foot=.3, cap=None, calm=1.):
    """a sheer rock face: tall broken columns, each with a lit side and a dark side"""
    s = Spr(w, h); s.r(0, 0, w, h, dim(c, .2)); x = 0
    while x < w:
        q = R.randrange(int(11 / calm), int(30 / calm)); k = mix(c, R.choice(['#fff0d8', '#4a3a5a', '#8a7088']), R.random() * .18 * calm); a = max(3, int(q * (.35 + R.random() * .3))); y0 = R.choice([0, 0, 0, R.randrange(4, 14)])
        s.r(x, y0, a, h, lit(k, .2 * calm)); s.r(x + a, y0, q - a, h, dim(k, .16 * calm)); s.r(x, y0, q, 2, lit(k, .5)); s.r(x + q - 2, y0, 2, h, dim(k, .45 * calm)); y = y0 + R.randrange(16, 40)
        while y < h - 6:
            o = R.randrange(-3, 4); s.r(x, y, q - 2, 1, dim(k, .4 * calm)); s.r(x, y + 1, q - 2, 2, lit(k, .3 * calm)); s.r(x + a + o, y + 3, max(1, 4 - abs(o)), R.randrange(8, 20), k); 
            if R.random() < .4: z = R.randrange(3, 8); s.poly([(x + a, y), (x + a + z, y - z), (x + a + z, y + z)], dim(k, .34))
            y += R.randrange(int(14 / calm ** 2), int(38 / calm ** 2))
        x += q
    if cap: s.r(0, 0, w, 6, cap); s.r(0, 0, w, 1, lit(cap, .5)); s.r(0, 6, w, 2, dim(c, .6)); [s.r(i, 0, 1, 6, dim(cap, .25)) for i in range(R.randrange(24), w, 25)]
    n = 7
    for i in range(n): m = np.zeros((h, w), bool); m[h - int(h * foot * (n - i) / n):] = True; s.tint(m, '#2c2442', .09)
    return s
def plaster(s, R, x, y, w, h, c):
    """old bone plaster: patched, stained under every edge, brick showing where it has gone"""
    s.r(x, y, w, h, c); s.r(x, y, 2, h, lit(c, .3)); s.r(x + w - 3, y, 3, h, dim(c, .3)); s.r(x, y, w, 3, dim(c, .4))
    for _ in range(w * h // 900): a, b, p, q = x + R.randrange(3, max(4, w - 16)), y + R.randrange(4, max(5, h - 12)), R.randrange(7, 22), R.randrange(4, 12); s.r(a, b, min(p, x + w - a - 3), min(q, y + h - b), mix(c, R.choice(['#fff0d0', '#8a6a58', '#a88868', '#7a8078']), .2)); R.random() < .5 and s.r(a + 2, b - 1, max(2, p - 5), 1, mix(c, '#fff0d0', .2))
    for _ in range(max(1, w // 60)):
        a, b = x + R.randrange(4, max(5, w - 24)), y + R.randrange(h // 3, max(h // 3 + 1, h - 14)); 
        for j in range(R.randrange(2, 5)):
            for i in range(R.randrange(2, 4)): s.r(a + i * 8 + (j % 2) * 4, b + j * 4, 7, 3, R.choice(['#a8604a', '#8f4c42', '#b8745a']))
    for _ in range(w // 14): a = x + R.randrange(2, w - 3); s.r(a, y + 3, 1, R.randrange(4, 18), dim(c, .22))
def sign(w, h, face, ink, R, ic=None, k=1): return board(w, h, face, ink, R, ic, em=0, k=k)
def dayblade(w, h, face, ink, R, ic=None): return blade(w, h, face, ink, R, ic, em=0)
def daywin(s, x, y, w, h, R, on=False):
    s.r(x - 2, y - 2, w + 4, h + 4, '#7a4c38'); s.r(x - 2, y - 2, w + 4, 1, '#c08a60'); s.r(x, y, w, h, '#ffcf80' if on else R.choice(['#3a4a5a', '#465a62', '#54504e']), 190 if on else 0); 
    if not on: s.line(x + 1, y + h - 3, x + min(w, h) - 3, y + 1, '#8aa0a0')
    s.r(x + w // 2, y, 1, h, '#7a4c38'); s.r(x, y + h // 2, w, 1, '#7a4c38'); s.r(x - 3, y + h + 2, w + 6, 2, '#a8785a'); s.r(x - 3, y + h + 4, w + 6, 1, '#4a2c30')
    k = R.randrange(5)
    if k == 0: s.r(x - 1, y + h - 1, w + 2, 9, R.choice(CLOTH)); s.r(x - 1, y + h - 1, w + 2, 1, '#f0d8a8')                             # bedding over the sill
    elif k == 1: [s.r(x - 1 + i, y + h - 4 + (i % 2), 3, 5, R.choice(['#5a7a48', '#7a9450', '#c85a48'])) for i in range(0, w, 3)]
    elif k == 2: q = R.choice(CLOTH); s.poly([(x - 3, y - 2), (x + w + 3, y - 2), (x + w + 5, y + 6), (x - 5, y + 6)], q); s.r(x - 3, y - 2, w + 6, 1, lit(q, .5)); s.r(x - 5, y + 6, w + 10, 1, dim(q, .5))
def copper(s, x, y, pts, c=COPPER):
    for a, b, l, v in pts:
        if v: s.r(x + a, y + b, 4, l, c); s.r(x + a, y + b, 1, l, lit(c, .5)); s.r(x + a + 3, y + b, 1, l, dim(c, .45)); s.r(x + a - 1, y + b, 6, 3, dim(c, .1)); s.r(x + a - 1, y + b + l - 3, 6, 3, dim(c, .1))
        else: s.r(x + a, y + b, l, 4, c); s.r(x + a, y + b, l, 1, lit(c, .5)); s.r(x + a, y + b + 3, l, 1, dim(c, .45))
def house(w, h, d, R, c=BONE, roof=None, door_x=10, shop='#c87048', floors=None, lights=.3):
    """bottom of the city: flat roof somebody lives on, plaster front, cloth, pipes, a shop in its foot"""
    s = Spr(w, h + d); rc = roof or mix(c, '#8a6858', .4); s.r(0, 0, w, d, rc); s.speck(R, w * d // 30, dim(rc, .15), (3, 5, w - 3, d - 4), 3, 1); s.r(0, 0, w, 4, lit(rc, .35)); s.r(0, 4, w, 2, dim(rc, .5)); s.r(0, 0, 4, d, lit(rc, .25)); s.r(w - 4, 0, 4, d, dim(rc, .15)); s.r(0, d - 5, w, 5, lit(rc, .4)); s.r(0, d - 6, w, 1, dim(rc, .5))
    x = 8
    while x < w - 26 and d > 22:
        o = R.choice([lambda: crate(16, 9, 7, R.choice(['#b07a48', '#8a6a50']), R), lambda: tank(20, 28, R.choice(['#a8643c', '#7a8078'])), lambda: garden(R, 26), lambda: vent(20, 9, 8)])()
        if o.h < d - 2: s.put(o, x, R.randrange(3, max(4, d - o.h - 1)))
        x += o.w + R.randrange(6, 26)
    plaster(s, R, 0, d, w, h, c); f = h + d; gf = 44; ww = R.choice([12, 14, 16]); n = max(1, (w - 14) // 30); g = (w - 10) / n; y = d + 11
    while y + 22 < f - gf - 4: [daywin(s, int(6 + i * g + (g - ww) / 2), y, ww, 15, R, R.random() < lights) for i in range(n) if R.random() < .86]; y += 34
    s.r(0, f - gf - 3, w, 4, '#8a5a40'); s.r(0, f - gf - 3, w, 1, '#c89468'); s.r(0, f - gf + 1, w, 1, dim(c, .5)); s.r(0, f - 5, w, 5, dim(c, .35))
    q = Spr(24, 44); door(q, 3, 44, 18, 38, R.choice(['#5a7a78', '#a8603c', '#6a5a50', '#8a4a40'])); s.put(q, door_x, f - 44)
    if w - 34 > 34 and shop:
        a = door_x + 26 if door_x < w / 2 else 5; b = w - door_x - 32 if door_x < w / 2 else door_x - 9; s.r(a, f - 38, b, 38, '#3a2430'); s.r(a, f - 38, b, 3, '#ffcf88', 160); [s.r(a + 3 + i * 9, f - 32, 6, R.randrange(5, 12), R.choice(['#c87048', '#d8b058', '#7a9088', '#e8d8b0'])) for i in range((b - 4) // 9)]; s.r(a, f - 15, b, 3, '#c08a58'); s.r(a, f - 12, b, 12, '#7a4a38'); [s.r(i, f - 12, 1, 12, '#5a3430') for i in range(a + 6, a + b, 8)]; i = a + 3
        while i < a + b - 6: z = R.choice(['#d85a40', '#e8a840', '#8aa050', '#f0e0b8']); [s.ell(i + j * 4 + 1, f - 17 + (j % 2), 2, 2, z) for j in range(3)]; i += 14
        bust(s, a + b // 2 - 4, f - 15, R, 0); awning(s, a - 2, f - 44, b + 4, shop, '#ecdcb0', 14)
    r = R.randrange(3); copper(s, w - 9, d + 6, [(0, 0, h - 8, 1)]) if r else copper(s, 2, d + 8, [(0, 0, h // 2, 1), (0, h // 2, 22, 0), (20, h // 2, h // 2 - 12, 1)]); return s.outline('#2c1a28')
def hangings(w, sag, R, n=None, big=False):
    """cloth over the street, end to end"""
    s = Spr(w, sag + (34 if big else 26)); s.wire(0, 1, w - 1, 1, sag, '#3a2430'); x = 4
    while x < w - 12:
        q = R.choice(CLOTH); z = R.randrange(9, 22 if big else 15); l = R.randrange(10, 30 if big else 20); t = (x + z / 2) / w; y = 1 + int(sag * 4 * t * (1 - t))
        for i in range(z): e = int(math.sin(i * .6 + x) * 1.6); s.r(x + i, y, 1, l + e, lit(q, .2) if i % 6 < 2 else dim(q, .2) if i % 6 == 5 else q)
        s.r(x, y, z, 2, lit(q, .5)); R.random() < .4 and s.r(x, y + l - 5, z, 2, lit(q, .6)); x += z + R.choice([1, 2, 5, 9])
    return s
def notices(w, h, R):
    """ten deep: paper over paper over paper, nobody can read the bottom ones"""
    s = Spr(w + 6, h + 14); [s.r(x, 6, 5, h + 8, '#6a4434') or s.r(x, 6, 1, h + 8, '#a87854') for x in (4, w - 3)]; s.r(2, 4, w + 2, h - 6, '#8a5c40'); s.poly([(0, 6), (5, 0), (w + 1, 0), (w + 6, 6)], '#a8603c'); s.r(5, 0, w - 4, 1, '#e0a070')
    for i in range(w * h // 34):
        a, b = R.randrange(9, 17), R.randrange(9, 16); x, y = R.randrange(3, max(4, w - a + 2)), R.randrange(7, max(8, h - b - 1)); q = R.choice(['#f0e4c4', '#e0cfa4', '#d8c090', '#f4ecd8', '#c8b08a', '#e8c890', '#d89a6a'] if i > w * h // 70 else ['#b89a70', '#a88a68', '#c0a47c']); s.r(x + 1, y + 1, a, b, '#5a3a34'); s.r(x, y, a, b, q); s.r(x, y, a, 1, lit(q, .5)); [s.r(x + 2, y + 3 + j * 2, R.randrange(3, a - 3), 1, dim(q, .45)) for j in range((b - 4) // 2)]; s.p(x + a // 2, y + 1, '#c04a3a')
        if R.random() < .16: s.r(x + a - 3, y + b - 3, 3, 3, dim(q, .3))
    return s.outline('#2c1a28')
def kiosk(R):
    """the way up out of the underpass: old carriage on the roof, dark mouth, too many signs"""
    s = Spr(112, 128); s.r(8, 30, 96, 26, '#c89038'); s.r(8, 30, 96, 3, '#f0c868'); s.poly([(14, 20), (98, 20), (106, 31), (6, 31)], '#6a7050'); s.r(14, 20, 84, 2, '#a0a478'); s.r(38, 11, 32, 10, '#7a7a5c'); s.r(38, 11, 32, 2, '#b0ac84'); s.r(46, 3, 12, 9, '#a85a38'); s.r(46, 3, 12, 2, '#d88a58')
    for i in range(6): s.r(14 + i * 15, 37, 11, 12, '#4a3440'); s.r(15 + i * 15, 38, 9, 10, '#ffd890' if i in (1, 3, 4) else '#5a7078', 190 if i in (1, 3, 4) else 0)
    s.r(8, 53, 96, 3, '#7a4a30'); s.r(4, 56, 104, 71, '#a08a6a'); s.r(4, 56, 4, 71, '#d0b88c'); s.r(103, 56, 5, 71, '#6a5850'); s.r(16, 58, 80, 18, '#efe2bc'); s.r(16, 58, 80, 1, '#ffffff'); s.r(16, 75, 80, 2, '#7a5a48'); [glyph(s, 22 + i * 18, 61, 12, '#4a5a48', R, 0, 2) for i in range(4)]
    s.r(28, 82, 56, 45, '#3a5058'); s.r(28, 82, 56, 2, '#7a98a0'); s.r(33, 87, 46, 40, '#120f1c'); [s.r(34, 112 + i * 4, 44, 2, mix('#120f1c', '#7a6a58', .15 + i * .16)) for i in range(4)]; s.r(41, 79, 30, 7, '#e0c890'); s.ell(48, 82, 2, 2, RED, 200); s.r(54, 81, 12, 1, '#7a5a48'); s.r(54, 83, 9, 1, '#7a5a48')
    for x in (10, 88): s.r(x, 84, 13, 20, '#c8a848'); s.r(x, 84, 13, 2, '#f0d880'); s.r(x + 2, 88, 9, 7, '#5a4a48'); s.r(x + 2, 97, 9, 4, '#8a5a40')
    s.r(8, 108, 18, 18, '#8a745c'); [s.r(8 + i % 3 * 6, 108 + i // 3 * 6, 5, 5, R.choice(['#b89a70', '#d8b070', '#8a9a88'])) for i in range(9)]; return s.outline('#22141f')
def scribe_stall(R):
    s = Spr(66, 58); [s.r(x, 12, 3, 45, '#6a4434') for x in (3, 60)]; s.poly([(7, 1), (59, 1), (65, 15), (1, 15)], '#7a8a78'); [s.line(7 + i * 8.6, 1, 1 + i * 10.6, 15, '#566a60') for i in range(1, 6)]; s.r(7, 1, 52, 2, '#b8c4a8'); s.r(6, 18, 54, 14, '#3a2430'); bust(s, 26, 34, R, 0, 1); s.r(1, 34, 64, 8, '#c89a68'); s.r(1, 34, 64, 1, '#f0cc98'); s.r(1, 42, 64, 14, '#7a5040'); [s.r(x, 42, 1, 14, '#5a3834') for x in range(9, 64, 9)]
    for x, y, n in ((6, 36, 4), (46, 35, 6)): [s.r(x + i % 2, y - i * 2, 13, 2, '#f0e4c8') or s.r(x + i % 2, y - i * 2 + 1, 13, 1, '#b8a07c') for i in range(n)]
    s.r(24, 36, 14, 5, '#f8f0dc'); s.line(36, 38, 41, 30, '#e8e0d0'); s.r(40, 36, 4, 4, '#2a2438'); return s.outline('#2c1a28')
def archive(R, w=214, h=112, d=40):
    """where what was said is kept: long stone front, tall shut doors, shelves behind every window"""
    c = '#b8b0a4'; s = Spr(w, h + d); f = h + d; s.r(0, 0, w, d, '#8a8a90'); s.r(0, 0, w, 3, '#c8c8c4'); [s.r(0, y, w, 1, '#74747e') or [s.r(x + (y % 14 > 6) * 7, y + 1, 1, 6, '#7c7c86') for x in range(6, w, 14)] for y in range(9, d - 6, 7)]; s.r(0, 3, w, 5, '#b4b6bc'); [s.r(x, 12, 26, 13, '#5a6474') or s.r(x + 2, 13, 22, 9, '#9cc4d0') or s.r(x + 12, 13, 1, 9, '#5a6474') or s.r(x, 12, 26, 1, '#dcd8cc') for x in (40, 94, 148)]; s.r(0, d - 6, w, 6, '#dcd8cc'); masonry(s, R, 0, d, w, h, c, 11, .02); s.r(0, d, w, 9, '#d8d2c4'); s.r(0, d + 9, w, 2, '#6a6470')
    for i in range(0, w, 8): s.r(i, d + 4, 4, 4, '#a8a29c')
    [(s.r(x, f - 90, 9, 86, '#d4cec0'), s.r(x, f - 90, 3, 86, '#f8f2e4'), s.r(x + 7, f - 90, 2, 86, '#8a8488'), s.r(x - 2, f - 93, 13, 4, '#ece6d8'), s.r(x - 2, f - 8, 13, 5, '#ece6d8')) for x in (2, 36 - 1, 68, w - 78, w - 44, w - 12)]; cx = w // 2; s.r(cx - 26, f - 82, 52, 82, '#dcd6c8'); s.r(cx - 26, f - 82, 52, 3, '#fffaea'); s.r(cx - 20, f - 74, 40, 74, '#3a3040'); [(s.r(x, f - 72, 18, 72, '#5a6a70'), s.r(x, f - 72, 1, 72, '#90a4a4'), [s.r(x + 3, f - 66 + j * 16, 12, 11, '#48565e') for j in range(4)]) for x in (cx - 19, cx + 1)]; s.r(cx - 5, f - 38, 3, 6, '#e0b868'); s.r(cx + 3, f - 38, 3, 6, '#e0b868')
    for x in (12, 46, w - 66, w - 32):
        s.r(x - 3, f - 74, 26, 56, '#dcd6c8'); s.r(x, f - 70, 20, 48, '#4a3a38'); [([s.r(x + 1 + i * 3, f - 60 + j * 12, 2, 9, R.choice(['#c8a878', '#a86a4a', '#e0cc9c', '#7a8078', '#8a4a40'])) for i in range(6)], s.r(x, f - 51 + j * 12, 20, 1, '#8a6a50')) for j in range(4)]; s.r(x + 9, f - 70, 2, 48, '#7a6a60'); s.r(x - 5, f - 18, 30, 3, '#f0eadc')
    s.r(0, f - 7, w, 7, '#8a8488'); s.poly([(cx - 44, d + 10), (cx, d - 14), (cx + 44, d + 10)], '#8a8488'); s.poly([(cx - 41, d + 8), (cx, d - 12), (cx + 41, d + 8)], '#ece6d8'); s.poly([(cx - 30, d + 6), (cx, d - 7), (cx + 30, d + 6)], '#b0a89c'); s.r(cx - 9, d - 2, 9, 6, '#fffaea'); s.r(cx + 1, d - 2, 9, 6, '#f0eadc'); s.r(cx, d - 3, 1, 8, '#6a6470')
    s.r(cx - 30, f - 9, 60, 4, '#f4eee0'); s.r(cx - 34, f - 5, 68, 5, '#dcd6c8'); s.r(cx - 34, f - 1, 68, 1, '#6a6470'); s.r(cx - 30, f - 5, 60, 1, '#9a948e')
    from heartkit import ivy
    ivy(s, -3, d + 2, 40, 74, 3, ('#2a4a44', '#3a6e50', '#5a9a5c', '#8cc070', '#c0dc90')); ivy(s, w - 24, d + 2, 26, 46, 8, ('#2a4a44', '#3a6e50', '#5a9a5c', '#8cc070', '#c0dc90')); return s.outline('#26202e')
def whitewall(w, h, R, seed=1):
    """clean cut white stone, blue in the shade, green coming down over it"""
    s = Spr(w, h); masonry(s, R, 0, 0, w, h, '#d6dbe6', 14, 0); s.r(0, 0, w, 8, '#f2f4f6'); s.r(0, 0, w, 1, '#ffffff'); s.r(0, 8, w, 3, '#7f88ac'); [s.r(x, 0, 1, 8, '#c4cad8') for x in range(20, w, 34)]
    for x in range(16, w - 20, 62): s.r(x, 11, 14, h - 11, '#dde1ea'); s.r(x, 11, 3, h - 11, '#f6f7f9'); s.r(x + 11, 11, 3, h - 11, '#8d96b8')
    n = 6
    for i in range(n): m = np.zeros((h, w), bool); m[h - int(h * .4 * (n - i) / n):] = True; s.tint(m, '#5a68a0', .045)
    r = random.Random(seed); lob = []
    for _ in range(max(1, w // 60)):
        x = r.randrange(w); l = r.randrange(h // 4, h); [lob.append((x + math.sin(j * .3) * 5, j, 7 - 4 * j / h, 5)) for j in range(0, l, 6)]
    leaves(s, lob, LEAF, seed, 4, .3); return s
def arch(w=92, h=118, R=None):
    s = Spr(w, h); [masonry(s, R, x, 22, 22, h - 22, '#ccd2de', 12, 0) or s.r(x, 22, 4, h - 22, '#f4f5f8') or s.r(x + 17, 22, 5, h - 22, '#8d96b8') for x in (3, w - 25)]; s.r(0, 4, w, 18, '#e4e7ee'); s.r(0, 4, w, 4, '#ffffff'); s.r(0, 18, w, 4, '#97a0c0'); s.r(8, 0, w - 16, 5, '#f2f4f6'); s.ell(w / 2, 13, 5, 5, '#97a0c0'); s.ell(w / 2, 13, 3, 3, '#6fd0d4')
    for i in range(25, w - 25): t = (i - 25) / (w - 50) * 2 - 1; y = int(16 - 14 * math.sqrt(max(0, 1 - t * t))); s.r(i, 22, 1, y, '#b8bfd2'); s.r(i, 21 + y, 1, 2, '#f4f5f8')
    [s.r(x - 2, h - 10, 26, 10, '#dde1ea') or s.r(x - 2, h - 10, 26, 2, '#ffffff') or s.r(x - 2, h - 2, 26, 2, '#7f88ac') for x in (3, w - 25)]; leaves(s, [(8 + i * 5, 12 + abs(i - 2) * 3, 6, 6) for i in range(5)] + [(9, 26 + i * 6, 5, 5) for i in range(6)], LEAF, 9, 4, .3); return s.outline('#2c3358')
def orb():
    s = Spr(30, 48); s.ell(15, 13, 12, 12, '#8ee0ea', 200); s.ell(15, 13, 9, 9, '#c4f4f6', 235); s.ell(12, 10, 4, 4, '#ffffff', 255); s.r(8, 23, 14, 5, '#f2f4f6'); s.r(11, 28, 8, 12, '#ccd2de'); s.r(16, 28, 3, 12, '#8d96b8'); s.r(5, 39, 20, 8, '#dde1ea'); s.r(5, 39, 20, 2, '#ffffff'); return s.outline('#2c3358')
def greentree(seed, w=70, h=92): return redtree(seed, w, h, LEAF, '#5a4a58')
def rope_post(): s = Spr(28, 74); s.r(11, 6, 5, 67, '#7a5040'); s.r(11, 6, 2, 67, '#b88058'); s.r(3, 8, 22, 5, '#8a5c44'); s.r(3, 8, 22, 1, '#d09a68'); s.ell(22, 16, 5, 5, '#4a3a48'); s.ell(22, 16, 2.6, 2.6, '#c8a060'); s.line(12, 28, 4, 13, '#7a5040', w=2); s.r(6, 68, 16, 5, '#5a3a38'); return s.outline('#2c1a28')

def gallery(w, h, R, base=BONE):
    """rooms hung on the rock face, side by side on one long plank walk, a ladder up to the next"""
    s = Spr(w, h + 46); x = 0; f = h + 26
    while x < w - 40:
        q = min(w - x, R.randrange(52, 92)); q = w - x if w - x - q < 46 else q; z = h - R.randrange(0, 26); c = mix(base, R.choice(['#d89a58', '#c87a50', '#e0b878', '#a88a78']), .4); d = R.choice([8, 12, 16]); rc = mix(c, '#8a6858', .4)
        s.r(x, f - z - d, q, d, rc); s.r(x, f - z - d, q, 2, lit(rc, .4)); s.r(x, f - z - 3, q, 3, lit(rc, .35)); plaster(s, R, x, f - z, q, z, c); a = x + R.randrange(6, 14); t = Spr(24, 40); door(t, 3, 40, 16, 32, R.choice(['#5a7a78', '#a8603c', '#6a5a50', '#8a4a40'])); s.put(t, a, f - 40)
        for i in range(a + 30, x + q - 16, 24): daywin(s, i, f - 32, 14, 14, R, R.random() < .5)
        if z > 58: [daywin(s, i, f - z + 9, 13, 12, R, R.random() < .4) for i in range(x + 10, x + q - 18, 27)]
        if R.random() < .6: copper(s, x + q - 8, f - z + 4, [(0, 0, z - 8, 1)])
        s.r(x + q - 1, f - z - d, 1, z + d, dim(c, .55)); x += q
    s.r(0, f, w, 4, '#a8785a'); s.r(0, f, w, 1, '#e0b080'); s.r(0, f + 4, w, 2, '#5a3430'); [s.line(i, f + 6, i + 9, f + 18, '#5a3430', w=2) for i in range(6, w - 12, 30)]; s.r(0, f - 13, w, 2, '#8a5a40'); [s.r(i, f - 13, 2, 13, '#8a5a40') for i in range(2, w, 15)]
    return s.outline('#2c1a28')
def ladder(h): s = Spr(14, h); s.r(1, 0, 2, h, '#a8785a'); s.r(11, 0, 2, h, '#7a4c38'); [s.r(3, y, 8, 2, '#c08a60') for y in range(4, h, 7)]; return s.outline('#2c1a28')
