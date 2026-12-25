# sheets.py <folder> [prefix]: the blind check. black.png = shuffled rows of three beats in black, no names; roster.png = the approved stances with names; colour.png = colour, named; key.json = the answers.
import sys, json, random; from poses import *
from PIL import ImageFont
out = sys.argv[1]; pre = (sys.argv[2:] or [''])[0]; os.makedirs(out, exist_ok=True); CW, CH, Z = 150, 100, 3
NAME = dict(grap='GRAPPLER', ward='WARDEN', rush='RUSHDOWN', ass='ASSASSIN', boun='BOUNCER', anch='ANCHOR', hex='HEXER', echo='ECHO')
F = ImageFont.load_default(26)
def ims(k): sp = SET[k]; return [paint(make(k, sp[0][pre + n], sp[1]), sp[2](pre + n) if len(sp) > 2 else None) for n in 'wstr' if pre + n in sp[0]]
def cell(im, black, bg):
    foot = 0
    if black: a = im.split()[3].point(lambda v: 255 if v > 200 else 0); im = Image.new('RGBA', im.size, (8, 8, 10, 255)); im.putalpha(a)
    b = im.getbbox(); c = Image.new('RGBA', (CW, CH), bg); c.alpha_composite(im.crop(b), ((CW - b[2] + b[0]) // 2, CH - 6 - (b[3] - b[1]))); return c.resize((CW * Z, CH * Z), 0)
ks = [k for k in SET if pre + 'w' in SET[k][0]]; order = ks[:]; random.Random(sys.argv[3] if len(sys.argv) > 3 else 11).shuffle(order); LB, LC = (236, 232, 222, 255), (44, 52, 104, 255)
A = {k: ims(k) for k in ks}; B = {k: paint(make(k, None)) for k in ks}
def sheet(rows, fn, head=None):
    W = max(len(r[1]) for r in rows) * CW * Z + 170; o = Image.new('RGB', (W, len(rows) * CH * Z), (12, 11, 18)); d = ImageDraw.Draw(o)
    for y, (nm, cs) in enumerate(rows):
        d.text((10, y * CH * Z + 20), nm, font=F, fill=(240, 232, 214))
        for x, c in enumerate(cs): o.paste(c.convert('RGB'), (170 + x * CW * Z, y * CH * Z))
    o.save(os.path.join(out, fn))
sheet([(str(n + 1), [cell(i, 1, LB) for i in A[k]]) for n, k in enumerate(order)], 'black.png')
sheet([(NAME[k], [cell(B[k], 1, LB), cell(B[k], 0, LC)]) for k in ks], 'roster.png')
sheet([(NAME[k], [cell(i, 0, LC) for i in [B[k]] + A[k]]) for k in ks], 'colour.png')
json.dump({str(n + 1): k for n, k in enumerate(order)}, open(os.path.join(out, 'key.json'), 'w'))
