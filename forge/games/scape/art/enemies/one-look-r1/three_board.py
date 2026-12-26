"""Mourner, cat and judge at the one camera, in the real room, with their turns underneath. python3 -B three_board.py <out>"""
import sys
from PIL import Image, ImageDraw, ImageFont
from camera_board import room, boy, rng, shadow, F
import judge_iso, mourner_iso, cat_iso
r = room.copy()
def put(im, ox, oy, x, y, sh):
    if sh: shadow(r, x, y, *sh, .5)
    r.alpha_composite(im, (x - ox, y - oy))
Y0 = 240
put(mourner_iso.mourner(), 60, 92, 90, Y0, (20, 11)); put(mourner_iso.mourner(12, True), 60, 92, 178, Y0, (20, 11)); put(judge_iso.judge(), 110, 220, 330, Y0, (38, 22)); put(judge_iso.judge(True), 110, 220, 490, Y0, (38, 22)); put(cat_iso.cat(0, False), 100, 140, 605, Y0 + 10, None); put(cat_iso.cat(), 100, 140, 690, Y0, None)
for s, x, y in ((boy, 395, 282), (rng, 428, 288)): b = s.getbbox(); shadow(r, x, y, 9, 4, .5); r.alpha_composite(s.crop(b), (x - (b[2] - b[0]) // 2, y - (b[3] - b[1]) + 2))
K = 4; top = r.crop((40, 56, 760, 312)).resize((720 * K, 256 * K), 0).convert('RGB')
im = Image.new('RGB', (720 * K, 150 + top.height + 760), (17, 14, 31)); d = ImageDraw.Draw(im); f1, f2 = ImageFont.truetype(F + 'PixelifySans-Medium.ttf', 60), ImageFont.truetype(F + 'JetBrainsMono-Regular.ttf', 34)
d.text((40, 24), 'THREE AT THE NEW ANGLE', font=f1, fill=(240, 236, 250)); d.text((40, 96), 'resting, then attacking, true size beside the boy and the Ranger', font=f2, fill=(170, 164, 200)); im.paste(top, (0, 150)); y = 150 + top.height
d.text((40, y + 26), 'AND NOW THEY CAN TURN', font=f1, fill=(240, 236, 250))
x = 90
for n, name in ((lambda v: mourner_iso.mourner(mourner_iso.VIEWS[v]), 'm'), (lambda v: cat_iso.cat(cat_iso.VIEWS[v]), 'c')):
    for v in ('front', 'left', 'right', 'back'):
        i = n(v); i = i.crop(i.getbbox()); i = i.resize((i.width * K, i.height * K), 0); w = i.width; im.paste(i, (x, y + 690 - i.height), i); d.text((x + w / 2, y + 700), v, font=f2, fill=(200, 194, 220), anchor='ma'); x += w + (34 if name == 'm' else 40)
    x += 40
print(x, im.size); im.save(sys.argv[1])
