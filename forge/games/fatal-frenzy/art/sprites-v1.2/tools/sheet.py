import os, sys
from PIL import Image, ImageDraw, ImageFont
from scene import stage, up, backdrop, BW, BH, GROUND
import rush3 as rush, grap3 as grap, assa3 as assa
from scene import aura
F = '/usr/share/fonts/opentype/inter/'
def f(n, s): return ImageFont.truetype(F + n, s)
RED = (214, 38, 44); CREAM = (240, 228, 200); INKC = (10, 8, 12); GREY = (150, 140, 150)
VER = 'v1.2'
STYLE = {'A': 'STYLE 1 · CHUNKY KNIGHT', 'B': 'STYLE 2 · NEON INK', 'C': 'STYLE 3 · PAINTED HI-RES'}
STYLE_NOTE = {'A': 'bold black outlines, flat 4-tone shading', 'B': 'heavy spot blacks, halftone, neon rim', 'C': 'double detail, soft edges'}
CAST = {
 'rushdown': ('RUSHDOWN', 'the one who never lets you breathe.', rush, [
   ('A', 'SPRINGHEEL', 'Tall and lanky, bouncing on spring-loaded heels. Purple tracksuit with a pink zip stripe, lime goggles pushed up, short pink twists.'),
   ('B', 'STATIC', 'Small wiry kid, a head shorter than the rest. Hair stands straight up with static, hoodie sleeves swallow the hands, sharp grin.'),
   ('C', 'ROLLER', 'Crouched on inline skates. Orange crash helmet with a pink crest, teal cropped jacket, gold pads, one arm swung back.')]),
 'grappler': ('GRAPPLER', 'the one who wants you close and then ruins your day.', grap, [
   ('A', 'TOWLINE', 'Tow-truck mechanic in teal overalls. Welding goggles down as shades, tow hook on a chain over the back, huge orange gloves.'),
   ('B', 'SUMO PUNK', 'Wide and planted. Chain belt, pink mohawk topknot, tiny shades, open hands low and ready.'),
   ('C', 'SCRAPPER', 'Junkyard brawler. Tyre armour on the far shoulder, torn red vest, red bandana, shades, one fist wrapped in chain.')]),
 'assassin': ('ASSASSIN', 'the one you never see coming. Hits and is gone, but breaks if you catch them.', assa, [
   ('A', 'MOTH', 'Wrapped in wings folded down like a cape, with an eye spot and a pale scalloped hem. Antennae, goggle mask with glowing amber lenses, thin blade.'),
   ('B', 'LANTERN', 'Compact and hooded. The face is a glowing paper lantern mask with one painted eye. Wide sleeves, short blade.'),
   ('C', 'NEEDLE', 'Acrobat poised on one leg. Long braid with a blade tied to the end, red bandana over the mouth, orange striped bodysuit.')]),
}
def wrap(d, text, font, w):
    out, line = [], ''
    for word in text.split():
        t = (line + ' ' + word).strip()
        if d.textlength(t, font=font) > w: out.append(line); line = word
        else: line = t
    out.append(line); return out
def sheet(key, outdir):
    name, line, mod, opts = CAST[key]
    Wd, Ht = 1908, 1290
    im = Image.new('RGB', (Wd, Ht), INKC); d = ImageDraw.Draw(im)
    d.polygon([(0, 0), (Wd, 0), (Wd, 64), (0, 104)], fill=RED)
    d.text((48, 18), f'FATAL FRENZY  ·  HUNTERS  ·  get in your face', font=f('InterDisplay-Bold.otf', 30), fill=INKC)
    d.text((Wd - 48, 18), f'idle sprites {VER}  ·  12 Dec 2026', font=f('Inter-Bold.otf', 24), fill=INKC, anchor='ra')
    d.text((48, 122), name, font=f('InterDisplay-Black.otf', 84), fill=CREAM)
    tw = d.textlength(name, font=f('InterDisplay-Black.otf', 84))
    d.text((48 + tw + 28, 160), line, font=f('Inter-Regular.otf', 30), fill=GREY)
    d.text((48, 222), 'Three brand-new looks, each in a different sprite style, so you pick the design and the direction. Mixing is fine. Small view: in frenzy.', font=f('Inter-Regular.otf', 22), fill=(120, 110, 120))
    x0 = 48; colw = 588; gap = 24
    for i, (lt, title, desc) in enumerate(opts):
        sp = getattr(mod, lt)()
        stg = stage(sp.img)
        k = sp.img.width // 64
        big = up(stg, 7 // k if k == 1 else 3)
        if k == 2: big = big.resize((588, 546), Image.NEAREST)
        x = x0 + i * (colw + gap); y = 270
        im.paste(big.convert('RGB'), (x, y))
        d.rectangle((x, y, x + big.width - 1, y + big.height - 1), outline=(40, 34, 44))
        # slanted label
        d.polygon([(x, y + 566), (x + 300, y + 566), (x + 284, y + 612), (x, y + 612)], fill=RED)
        d.text((x + 14, y + 573), f'{lt} · {title}', font=f('InterDisplay-Black.otf', 32), fill=INKC)
        d.text((x, y + 626), STYLE[lt], font=f('InterDisplay-Bold.otf', 20), fill=RED)
        d.text((x, y + 652), STYLE_NOTE[lt], font=f('Inter-Regular.otf', 17), fill=GREY)
        ty = y + 684
        for ln in wrap(d, desc, f('Inter-Regular.otf', 22), 330):
            d.text((x, ty), ln, font=f('Inter-Regular.otf', 22), fill=CREAM); ty += 30
        small = stage(sp.img, aura=aura(sp.img, mod.SIG, seed=i + 3)).resize((252, 234), Image.NEAREST).convert('RGB')
        im.paste(small, (x + colw - small.width, y + 566))
        d.text((x + colw - small.width, y + 566 + small.height + 6), 'in frenzy', font=f('Inter-Regular.otf', 17), fill=(120, 110, 120))
        sp.img.save(os.path.join(outdir, f'{key}-{lt.lower()}-idle-{VER}.png'))
        up(sp.img, 4).save(os.path.join(outdir, f'{key}-{lt.lower()}-idle-{VER}-x4.png'))
    d.text((48, Ht - 40), 'DRAFT for your pick. Style from your north-star sprites and board, look from each fighter\'s own reference. Names are working labels only.', font=f('Inter-Regular.otf', 19), fill=(110, 100, 110))
    path = os.path.join(outdir, f'hunters-{key}-{VER}.png'); im.save(path); return path
def lineup(outdir):
    sprites = [(k, lt, getattr(CAST[k][2], lt)().img) for k in ('rushdown', 'grappler', 'assassin') for lt in 'ABC']
    cells = []
    for k, lt, s_ in sprites:
        st = stage(s_); kk = s_.width // 64
        if kk == 1: st = st.resize((st.width * 2, st.height * 2), Image.NEAREST)
        cells.append(st.crop((24, 0, 144, BH * 2)))
    strip = Image.new('RGBA', (120 * 9, BH * 2))
    for n, c in enumerate(cells): strip.alpha_composite(c, (n * 120, 0))
    big = strip.resize((strip.width * 2, strip.height * 2), Image.NEAREST).convert('RGB')
    Wd = big.width + 96; im = Image.new('RGB', (Wd, big.height + 250), INKC); d = ImageDraw.Draw(im)
    d.polygon([(0, 0), (Wd, 0), (Wd, 56), (0, 92)], fill=RED)
    d.text((48, 16), f'FATAL FRENZY  ·  HUNTERS line-up  ·  idle sprites {VER}', font=f('InterDisplay-Bold.otf', 30), fill=INKC)
    im.paste(big, (48, 120))
    for n, (k, lt, s_) in enumerate(sprites):
        cx = 48 + n * 240 + 120
        d.text((cx, 120 + big.height + 14), f'{CAST[k][0][:4]} {lt} · {[o[1] for o in CAST[k][3] if o[0] == lt][0]}', font=f('InterDisplay-Black.otf', 22), fill=CREAM, anchor='ma')
        d.text((cx, 120 + big.height + 46), STYLE[lt].split(' · ')[1].lower(), font=f('Inter-Regular.otf', 18), fill=RED, anchor='ma')
    d.text((48, im.height - 40), 'All nine at the same size. Each fighter\'s A, B and C use styles 1, 2 and 3.', font=f('Inter-Regular.otf', 19), fill=(110, 100, 110))
    p = os.path.join(outdir, f'hunters-lineup-{VER}.png'); im.save(p); return p
if __name__ == '__main__':
    out = sys.argv[1]; os.makedirs(out, exist_ok=True)
    for k in CAST: print(sheet(k, out))
    print(lineup(out))
