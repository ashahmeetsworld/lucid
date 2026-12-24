from PIL import Image, ImageDraw, ImageFont

def hx(s, a=255):
    s = s.lstrip('#'); return tuple(int(s[i:i+2], 16) for i in (0, 2, 4)) + (a,)

# materials: base, light, shade, outline(soft)
MAT = {
 'H': ('5b3a2c', '7f5638', '3f2620', '2a1a18'),   # hair, warm brown
 'S': ('f3c9a3', 'fbe0c4', 'd99a78', '7a4636'),   # skin
 'C': ('d8693a', 'ee8a4e', 'a8492e', '5a2420'),   # jacket, rust
 'T': ('eee3c8', 'fbf4e2', 'c9b994', '6a5a48'),   # tee, cream
 'P': ('3f5a78', '56769a', '2c4058', '1c2638'),   # trousers
 'F': ('6b4330', '8a5a40', '4a2c22', '2a1814'),   # boots
 'B': ('9a6a3c', 'b8854e', '6e4a2a', '3a2416'),   # satchel
 's': ('8a5a34', '8a5a34', '6e4a2a', '3a2416'),   # strap
}
DARK = hx('2a1c22')

HEAD = [  # left half, 8 wide (col 7 = centre-left). K = outline
"....KKKK",
"..KKHHHH",
".KHHHHHH",
".KHHHHHH",
"KHHHHHHH",
"KHHHHHHH",
"KHHHSHHS",
"KHSSSSSS",
"KHSSSESS",
"KHSSSESS",
".KSSSSSS",
".KSSSSSS",
"..KKSSSS",
]
def body(torso, legs, wide=False):
    rows = ["...KCCCC", "..KCCCCT"]
    for i in range(torso):
        rows.append(".KCKCCCT" if i > 0 else ".KCCCCCT")
    rows += [".KSKCCCC", "..KKPPPP"]
    for i in range(legs):
        rows.append("....KPPK" if not wide else "...KPPPK")
    rows += ["...KFFFK" if not wide else "..KFFFFK", "...KKKKK" if not wide else "..KKKKKK"]
    return rows

def build(head, rows):
    full = [r + r[::-1] for r in head + rows]
    return full

def render(full, extras, outline='dark'):
    h = len(full); w = 16; top = 3
    grid = [['.'] * w for _ in range(h + top)]
    for y, r in enumerate(full):
        for x, c in enumerate(r): grid[y + top][x] = c
    for (x, y), c in extras.items(): grid[y + top][x] = c
    H = len(grid)
    def mat(x, y):
        if 0 <= x < w and 0 <= y < H: return grid[y][x]
        return '.'
    im = Image.new('RGBA', (w, H), (0, 0, 0, 0))
    for y in range(H):
        for x in range(w):
            c = grid[y][x]
            if c == '.': continue
            if c == 'K':
                if outline == 'dark': col = DARK
                else:  # soft: outline takes the darkest tone of the neighbouring material
                    nb = [mat(x + dx, y + dy) for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))]
                    nb = [n for n in nb if n in MAT]
                    col = hx(MAT[nb[0]][3]) if nb else DARK
            elif c in ('E',): col = DARK
            elif c == 'W': col = hx('ffffff')
            elif c == 'p': col = hx('ee9a8a')
            elif c == 'm': col = hx('9a4a40')
            else:
                base, light, shade, _ = MAT[c]
                r, l, d, u = mat(x + 1, y), mat(x - 1, y), mat(x, y + 1), mat(x, y - 1)
                edge = lambda n: n in ('K', '.')
                if edge(r) or (edge(d) and c not in 'S'):
                    col = hx(shade)
                elif (edge(l) or edge(u)) and c in 'HCTPB':
                    col = hx(light)
                else:
                    col = hx(base)
            im.putpixel((x, y), col)
    return im

def extras_common(head_h):
    e = {}
    # cowlick + asymmetric fringe sweep
    e.update({(9, -1): 'K', (10, -2): 'K', (10, -1): 'H', (11, -1): 'K', (9, 0): 'H', (8, 0): 'K'})
    e.update({(9, 6): 'H', (10, 6): 'H', (6, 6): 'S'})
    # cheeky little smile, offset right
    e.update({(8, 11): 'm', (9, 11): 'm', (10, 10): 'm'})
    e.update({(3, 10): 'p', (12, 10): 'p'})
    return e

def satchel(e, top):
    # strap from left shoulder to right hip, bag at right hip
    y0 = top
    for i in range(7):
        e[(4 + i, y0 + 1 + i)] = 's'
    by = y0 + 7
    for dy in range(3):
        for dx in range(3):
            e[(12 + dx, by + dy)] = 'B'
    for dx in range(-1, 4): e[(12 + dx, by - 1)] = 'K' if dx in (-1, 3) else e.get((12 + dx, by - 1), 'K')
    for dy in range(-1, 4): e[(15, by + dy)] = 'K'
    for dx in range(0, 4): e[(12 + dx, by + 3)] = 'K'
    return e

versions = []
# 1 · Farm-sim lean: taller, thin dark outline, brighter
h1 = build(HEAD, body(torso=6, legs=5))
e1 = satchel(extras_common(13), 13)
versions.append(("1 · TALL AND BRIGHT", "Leans toward the farm sim. About 3 heads tall,\nthin dark outline, brighter colour. Room for big\nmoves and readable arms in a fight.", render(h1, e1, 'dark'), hx('f2b45a')))
# 2 · Even mix
h2 = build(HEAD, body(torso=5, legs=3))
e2 = satchel(extras_common(13), 13)
versions.append(("2 · RIGHT IN THE MIDDLE", "Even mix. About 2.5 heads tall, dark outline,\nsoft shading. Cosy but still quick to read\nwhen he's tiny on a big screen.", render(h2, e2, 'dark'), hx('ffcf6a')))
# 3 · Subway-city lean: chunky, soft coloured outline, dusty palette
MAT_dusty = {k: v for k, v in MAT.items()}
h3 = build(HEAD, body(torso=4, legs=2, wide=True))
e3 = satchel(extras_common(13), 13)
spr3 = render(h3, e3, 'soft')
# dust the palette: pull saturation down a touch, warm the shadows
px = spr3.load()
for y in range(spr3.height):
    for x in range(spr3.width):
        r, g, b, a = px[x, y]
        if a:
            gray = (r + g + b) // 3
            px[x, y] = (int(r * .8 + gray * .2 + 6), int(g * .8 + gray * .2 + 2), int(b * .8 + gray * .2 - 4), a)
versions.append(("3 · SHORT AND DUSTY", "Leans toward the city game. About 2 heads tall,\nchunky, outlines in each colour's own dark,\ndusty warm palette. Softest and most storybook.", spr3, hx('5fe0c0')))

def up(im, k): return im.resize((im.width * k, im.height * k), Image.NEAREST)

def stage(spr, k, W, H):
    bg = Image.new('RGBA', (W // k, H // k), hx('2a2636')); px = bg.load()
    for y in range(bg.height):
        for x in range(bg.width):
            dd = ((x - bg.width * .32) ** 2 + (y - bg.height * .25) ** 2) ** .5
            if dd < bg.width * .3: px[x, y] = hx('35304a')
            elif dd < bg.width * .48: px[x, y] = hx('2f2a40')
    cx, by = bg.width // 2, bg.height - 5
    d = ImageDraw.Draw(bg)
    d.rectangle((cx - 5, by - 1, cx + 5, by + 1), fill=(14, 10, 20, 150)); d.rectangle((cx - 7, by, cx + 7, by), fill=(14, 10, 20, 150))
    bg.alpha_composite(spr, (cx - spr.width // 2, by - spr.height + 1))
    return up(bg, k)

F = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'; Fr = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
ft, fh, fb, fs = ImageFont.truetype(F, 44), ImageFont.truetype(F, 30), ImageFont.truetype(Fr, 22), ImageFont.truetype(Fr, 19)
colw = 600; W = colw * 3 + 40; Hh = 1120
can = Image.new('RGBA', (W, Hh), hx('14111c')); d = ImageDraw.Draw(can)
d.text((30, 24), "SCAPE · hero, round 3 · v0.3", font=ft, fill='white')
d.text((30, 80), "Rebuilt on an even body: same boy, three blends of the farm-sim look and the city-game look. Only size, outline and palette change.", font=fb, fill=hx('b9b3c9'))
for i, (name, note, spr, col) in enumerate(versions):
    x0 = 20 + i * colw
    d.text((x0 + 10, 130), name, font=fh, fill=col)
    d.multiline_text((x0 + 10, 172), note, font=fs, fill=hx('d8d3e6'), spacing=6)
    can.alpha_composite(stage(spr, 12, 564, 456), (x0 + 10, 260))
    d.text((x0 + 20, 724), f"close up · {spr.width} x {spr.height - 1} pixels", font=fs, fill=hx('8c86a0'))
    for j, k in enumerate((3, 5)):
        s = stage(spr, k, 270 if j == 0 else 285, 300)
        can.alpha_composite(s, (x0 + 10 + j * 280, 765))
        d.text((x0 + 20 + j * 280, 1072), ("laptop x3", "dungeon x5")[j], font=fs, fill=hx('8c86a0'))
can.convert('RGB').save('/mnt/project-files/scape/art/hero-drafts-v0.3.png')
print('ok')
