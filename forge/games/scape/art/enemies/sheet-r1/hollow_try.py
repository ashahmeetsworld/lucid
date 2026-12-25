"""HEARING: the hollow's attack without horns or fangs (draft, 26 Dec, after "never demonic"). The old frame stays saved in hearing-r4. python3 hollow_try.py <out dir>"""
import sys, os, math
from PIL import Image, ImageDraw, ImageFont
from families import D, G, SH, WH, blob, limb, hand
R3 = D.R3; PL = D.PL
def hollow():                                             # its face opens, and there's no back to its head. something small is in there, a long way off
    src = R3.hollow('idle1'); px = src.load(); g = G(74, 66); ox, oy = 8, 12
    for y in range(54):
        for x in range(60):
            if 32 <= y <= 45 and (x < 21 or x > 43): continue
            if px[x, y][3] and y >= 13: g.px(x+ox, y+oy, SH)
    cx, cy = 28, 27; on = set(); blob(on, cx, cy, 16, 17); limb(on, [(cx+2, cy+12), (cx+8, cy+18)], 9, 8)
    for h, w, e in (((8, 47), 2.6, 2.6), ((61, 28), 2.6, -.7)): limb(on, [(cx+(-6 if h[0] < cx else 14), 44), ((h[0]+cx)/2, 48 if h[0] < cx else 42), h], w, 1.8); hand(on, *h, e, 1., .5)
    hole = set(); blob(hole, cx-1, cy, 11.5, 12.5); inn = set(); blob(inn, cx, cy+5, 4, 4.6); limb(inn, [(cx, cy+9), (cx+1, cy+14)], 3, 5)
    for p in on: g.px(*p)
    for p in hole: g.off(*p)
    for p in hole & inn: g.px(*p)
    g.fray(6, lambda x, y: (x, y) not in hole and y < 58, 1, .35)
    for x, y in ((cx-2, cy+5), (cx+2, cy+5)): g.px(x, y, WH)
    for i in range(64):                                    # one thin ring of light: the edge of the way in
        a = i/64*6.283; i % 9 and g.px(int(cx-1+math.cos(a)*12.2), int(cy+math.sin(a)*13.2), WH)
    return g.img()
new = hollow(); H4 = '/mnt/project-files/scape/art/enemies/hearing-r4/'; rest = R3.hollow('idle0'); old = D.hollow('tell'); new.save('mix/hollow-try-rise.png')
FD = '/mnt/skills/examples/canvas-design/canvas-fonts/'; F_ = lambda n, f: ImageFont.truetype(FD+f+'.ttf', n); Z = 9; o = Image.new('RGB', (1900, 860), (46, 52, 96)); d = ImageDraw.Draw(o); d.text((40, 26), 'The hollow, before and after', font=F_(52, 'JetBrainsMono-Bold'), fill=(255, 246, 228)); d.text((1860, 44), 'draft v0.1', font=F_(28, 'JetBrainsMono-Regular'), fill=(206, 200, 220), anchor='ra')
for i, (im, t) in enumerate(((rest, 'resting, unchanged'), (old, 'old attack'), (new, 'new attack'))): im = im.crop(im.getbbox()); im = im.resize((im.width*Z, im.height*Z), 0); x = 330+i*620; o.paste(im, (x-im.width//2, 760-im.height), im); d.text((x, 785), t, font=F_(34, 'JetBrainsMono-Regular'), fill=(255, 214, 120), anchor='ma')
o.save(sys.argv[1]+'/hollow-before-after-v0.1.png')
