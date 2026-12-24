from PIL import Image, ImageDraw, ImageFont
src = open('/tmp/hero/hero3.py').read()
exec(src[:src.index('versions = []')])
exec(src[src.index('def up('):src.index("F = '/usr")])

def mix(c1, c2, t):
    return tuple(int(c1[i] * (1 - t) + c2[i] * t) for i in range(3)) + (255,)

def dust(im):
    px = im.load()
    for y in range(im.height):
        for x in range(im.width):
            r, g, b, a = px[x, y]
            if a:
                gray = (r + g + b) // 3
                px[x, y] = (int(r * .8 + gray * .2 + 6), int(g * .8 + gray * .2 + 2), int(b * .8 + gray * .2 - 4), a)
    return im

TOP = 3
def make(mouth, level):
    full = build(HEAD, body(torso=4, legs=2, wide=True))
    e = satchel(extras_common(13), 13)
    for k in [(8, 11), (9, 11), (10, 10)]:
        e.pop(k, None)
    im = render(full, e, 'soft')
    # grid of materials for passes
    grid = {}
    rows = full
    for y, r in enumerate(rows):
        for x, c in enumerate(r): grid[(x, y + TOP)] = c
    for (x, y), c in e.items(): grid[(x, y + TOP)] = c
    g = lambda x, y: grid.get((x, y), '.')
    px = im.load()
    def shade(x, y, col, t):
        r, gg, b, a = px[x, y]
        if a: px[x, y] = mix((r, gg, b), hx(col), t)
    W, H = im.size
    for y in range(H):
        for x in range(W):
            c = g(x, y)
            if c == 'S':
                if g(x, y - 1) == 'H': shade(x, y, '9a5a48', .45)          # fringe casts shadow on forehead
                if x >= 12: shade(x, y, 'b97a62', .35)                     # far side of the face
            if c in 'CT':
                if g(x, y - 1) in 'SK' and y < 18: shade(x, y, '5a2420', .35)   # shadow under the chin
            if level >= 2:
                if c in 'C' and (g(x - 1, y) == 'K' or g(x + 1, y) == 'K') and 4 <= x <= 11:
                    shade(x, y, '3a1a20', .3)                               # arms tuck into the body
                if c == 'P' and g(x, y - 1) in 'CK' and y < 24: shade(x, y, '141c2c', .4)  # jacket shadow on legs
                if c == 'H' and y in (TOP + 2, TOP + 3) and 3 <= x <= 7: shade(x, y, 'b88a5e', .35)  # hair shine
            if level >= 3:
                # cool rim light on the right edge, like the night scenes
                if c in 'HCSPF' and g(x + 1, y) in ('K', '.'):
                    shade(x, y, '8fb0e8', .4)
    im = dust(im)
    px = im.load()
    for (x, y), col in mouth.items():
        px[x, y + TOP] = hx(col)
    return im

takes = [
 ("A · SOFT", "Small flat mouth in a darker skin tone,\nso it sits in the face, not on it. Shadow\nunder the fringe, the chin and the far cheek.",
  make({(8, 11): 'b0705c', (9, 11): 'b0705c'}, 1), hx('f2b45a')),
 ("B · DEEPER", "One-dot mouth, very quiet. Adds a fourth\ntone: arms tuck into his body, his jacket\nshadows his legs, a shine on his hair.",
  make({(8, 11): '7a4636'}, 2), hx('ffcf6a')),
 ("C · NIGHT RIM", "Little open 'o' mouth, curious. Everything\nin B plus a cool blue edge light down his\nright side, like your night scenes.",
  make({(8, 11): '6a3430', (8, 12): '8a4a40'}, 3), hx('5fe0c0')),
]

F = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'; Fr = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
ft, fh, fb, fs = ImageFont.truetype(F, 44), ImageFont.truetype(F, 30), ImageFont.truetype(Fr, 22), ImageFont.truetype(Fr, 19)
colw = 600; Wc = colw * 3 + 40; Hh = 1120
can = Image.new('RGBA', (Wc, Hh), hx('14111c')); d = ImageDraw.Draw(can)
d.text((30, 24), "SCAPE · hero, Short and dusty · v0.4", font=ft, fill='white')
d.text((30, 80), "Only the mouth and the shading change. Build, clothes and colours are as you approved in v0.3.", font=fb, fill=hx('b9b3c9'))
for i, (name, note, spr, col) in enumerate(takes):
    x0 = 20 + i * colw
    d.text((x0 + 10, 130), name, font=fh, fill=col)
    d.multiline_text((x0 + 10, 172), note, font=fs, fill=hx('d8d3e6'), spacing=6)
    can.alpha_composite(stage(spr, 12, 564, 456), (x0 + 10, 260))
    d.text((x0 + 20, 724), f"close up · {spr.width} x {spr.height - 1} pixels", font=fs, fill=hx('8c86a0'))
    for j, k in enumerate((3, 5)):
        s = stage(spr, k, 270 if j == 0 else 285, 300)
        can.alpha_composite(s, (x0 + 10 + j * 280, 765))
        d.text((x0 + 20 + j * 280, 1072), ("laptop x3", "dungeon x5")[j], font=fs, fill=hx('8c86a0'))
can.convert('RGB').save('/mnt/project-files/scape/art/hero-drafts-v0.4.png')
print('ok')
