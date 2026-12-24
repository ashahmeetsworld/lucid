import os, sys
from PIL import Image, ImageDraw, ImageFont
from scene import stage, up, backdrop, BW, BH, GROUND
import rush, grap, assa
F = '/usr/share/fonts/opentype/inter/'
def f(n, s): return ImageFont.truetype(F + n, s)
RED = (214, 38, 44); CREAM = (240, 228, 200); INKC = (10, 8, 12); GREY = (150, 140, 150)
VER = 'v1.0'
CAST = {
 'rushdown': ('RUSHDOWN', 'the one who never lets you breathe.', rush, [
   ('A', 'LIVE WIRE', 'Leans in on the balls of the feet. Pink dreads stream back. Sleeveless purple vest, white fist wraps, gold arm band, dark purple pants, gold shoes. Lime crackle at the fists.'),
   ('B', 'LOW BOUNCE', 'Bounces low. Hood up with a lime visor, dreads out the back. Gold shorts over black tights, lime high-tops.'),
   ('C', 'VOLT BOXER', 'Upright, high guard. Dread topknot with a gold tie, open bomber, white track pants, purple boots. Lime veins down the chest and arm.')]),
 'grappler': ('GRAPPLER', 'the one who wants you close and then ruins your day.', grap, [
   ('A', 'CHAIN GANG', 'Wide and low, both hands open to grab. Bare chest, gold chain, dark shades with a pink glint, magenta wrestling pants, white boots.'),
   ('B', 'BIG DOOR', 'Round heavyweight in a hot pink tank and black jeans. Steel chain wrapped round the forearm. Flat-top and red wraparound shades.'),
   ('C', 'DOCK HEAVY', 'Hunched in a long khaki coat with a red lining. Huge bare hands, padlock chain over the shoulder. Bald, big beard.')]),
 'assassin': ('ASSASSIN', 'the one you never see coming. Hits and is gone, but breaks if you catch them.', assa, [
   ('A', 'PORCELAIN', 'Coiled and still. White mask with a red slash for an eye and a red tear. Red scarf, cream shin wraps, knife held backwards.'),
   ('B', 'GRIN', 'Tall and narrow in a long cream coat with split tails. Black bob, magenta mask with a cut-in grin. One blade held high and forward.'),
   ('C', 'CRACKED', 'Wide wrapped trousers, short cape on one shoulder, white hair tied back. A cracked half-mask, one eye glowing cyan through the break.')]),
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
    Wd, Ht = 1800, 1160
    im = Image.new('RGB', (Wd, Ht), INKC); d = ImageDraw.Draw(im)
    d.polygon([(0, 0), (Wd, 0), (Wd, 64), (0, 104)], fill=RED)
    d.text((48, 18), f'FATAL FRENZY  ·  HUNTERS  ·  get in your face', font=f('InterDisplay-Bold.otf', 30), fill=INKC)
    d.text((Wd - 48, 18), f'idle sprites {VER}  ·  12 Dec 2026', font=f('Inter-Bold.otf', 24), fill=INKC, anchor='ra')
    d.text((48, 122), name, font=f('InterDisplay-Black.otf', 84), fill=CREAM)
    tw = d.textlength(name, font=f('InterDisplay-Black.otf', 84))
    d.text((48 + tw + 28, 160), line, font=f('Inter-Regular.otf', 30), fill=GREY)
    d.text((48, 222), 'Three looks, same pixel size and light. Facing right, idle. Shown 5x on the first arena, then smaller.', font=f('Inter-Regular.otf', 22), fill=(120, 110, 120))
    x0 = 48; colw = 552; gap = 24
    for i, (lt, title, desc) in enumerate(opts):
        sp = getattr(mod, lt)()
        stg = stage(sp.img)
        big = up(stg, 5)
        x = x0 + i * (colw + gap); y = 270
        im.paste(big.convert('RGB'), (x, y))
        d.rectangle((x, y, x + big.width - 1, y + big.height - 1), outline=(40, 34, 44))
        # slanted label
        d.polygon([(x, y + 540), (x + 300, y + 540), (x + 284, y + 586), (x, y + 586)], fill=RED)
        d.text((x + 14, y + 547), f'{lt} · {title}', font=f('InterDisplay-Black.otf', 32), fill=INKC)
        ty = y + 604
        for ln in wrap(d, desc, f('Inter-Regular.otf', 22), 330):
            d.text((x, ty), ln, font=f('Inter-Regular.otf', 22), fill=CREAM); ty += 30
        small = up(stg, 2).convert('RGB')
        im.paste(small, (x + colw - small.width - 10 + 10, y + 540 + 10))
        d.text((x + colw - small.width, y + 540 + small.height + 16), 'smaller view', font=f('Inter-Regular.otf', 17), fill=(120, 110, 120))
        sp.img.save(os.path.join(outdir, f'{key}-{lt.lower()}-idle-{VER}.png'))
        up(sp.img, 4).save(os.path.join(outdir, f'{key}-{lt.lower()}-idle-{VER}-x4.png'))
    d.text((48, Ht - 40), 'DRAFT for your pick. Pixel style from the board\'s fight-sprite pins, look from each fighter\'s own reference. Names are working labels only.', font=f('Inter-Regular.otf', 19), fill=(110, 100, 110))
    path = os.path.join(outdir, f'hunters-{key}-{VER}.png'); im.save(path); return path
def lineup(outdir):
    # all nine side by side on one long arena strip, real proportions, 3x
    sprites = [(k, lt, getattr(CAST[k][2], lt)().img) for k in ('rushdown', 'grappler', 'assassin') for lt in 'ABC']
    W = 66 * 9 + 40
    bg = Image.new('RGBA', (W, BH))
    for i in range(0, W, BW): bg.alpha_composite(backdrop(seed=i), (i, 0)) if i + BW <= W else bg.alpha_composite(backdrop(seed=i).crop((0, 0, W - i, BH)), (i, 0))
    for n, (k, lt, s) in enumerate(sprites):
        st = stage(s); spr = st.crop((12, 0, 92, BH))
        bg.alpha_composite(spr.crop((8, 0, 74, BH)), (20 + n * 66, 0))
    big = up(bg, 3).convert('RGB')
    Wd = big.width + 96; im = Image.new('RGB', (Wd, big.height + 230), INKC); d = ImageDraw.Draw(im)
    d.polygon([(0, 0), (Wd, 0), (Wd, 56), (0, 92)], fill=RED)
    d.text((48, 16), f'FATAL FRENZY  ·  HUNTERS line-up  ·  idle sprites {VER}', font=f('InterDisplay-Bold.otf', 30), fill=INKC)
    im.paste(big, (48, 120))
    for n, (k, lt, s) in enumerate(sprites):
        cx = 48 + (20 + n * 66 + 33) * 3
        d.text((cx, 120 + big.height + 14), f'{CAST[k][0][:4]} {lt}', font=f('InterDisplay-Black.otf', 24), fill=CREAM if lt != 'B' else CREAM, anchor='ma')
    d.text((48, im.height - 40), 'Same size and light, so you can see the three Hunters as a set.', font=f('Inter-Regular.otf', 19), fill=(110, 100, 110))
    p = os.path.join(outdir, f'hunters-lineup-{VER}.png'); im.save(p); return p
if __name__ == '__main__':
    out = sys.argv[1]; os.makedirs(out, exist_ok=True)
    for k in CAST: print(sheet(k, out))
    print(lineup(out))
