# sheets.py <folder> lfu [seed] : the blind check, a row per fighter, every pose in the prefixes (a, A = air). strikes.png = the strike poses of those prefixes for the whole cast, shuffled and numbered, for look-alikes; black.png = shuffled rows in black, no names; roster.png = the approved stances with names; colour.png = colour, named; key.json = the answers.
import sys, json, random; from poses import *
from PIL import ImageFont
out = sys.argv[1]; pre = (sys.argv[2:] or ['bcd'])[0]; os.makedirs(out, exist_ok=True); CW, CH, Z = 134, 100, 2
EX = {x.split(':')[0]: x.split(':')[1].split(',') for x in (sys.argv[4:] or [''])[0].split(';') if x}   # extra single poses: 'grap:ls,af;echo:ad'
NAME = dict(grap='GRAPPLER', ward='WARDEN', rush='RUSHDOWN', ass='ASSASSIN', boun='BOUNCER', anch='ANCHOR', hex='HEXER', echo='ECHO')
F = ImageFont.load_default(26)
def ims(k): sp = SET[k]; return [paint(make(k, sp[0][q + n], sp[1]), sp[2](q + n) if len(sp) > 2 else None) for q in pre for n in ('wsafu23dtkr' if q in 'aA' else '0wstkr') if q + n in sp[0]] + [paint(make(k, sp[0][n], sp[1]), sp[2](n) if len(sp) > 2 else None) for n in EX.get(k, [])]
def cell(im, black, bg):
    foot = 0
    if black: a = im.split()[3].point(lambda v: 255 if v > 200 else 0); im = Image.new('RGBA', im.size, (8, 8, 10, 255)); im.putalpha(a)
    b = im.getbbox(); c = Image.new('RGBA', (CW, CH), bg); c.alpha_composite(im.crop(b), ((CW - b[2] + b[0]) // 2, CH - 6 - (b[3] - b[1]))); return c.resize((CW * Z, CH * Z), 0)
ks = [k for k in SET if any(q + 'w' in SET[k][0] or q + 's' in SET[k][0] for q in pre)]; order = ks[:]; random.Random(sys.argv[3] if len(sys.argv) > 3 else 11).shuffle(order); LB, LC = (236, 232, 222, 255), (44, 52, 104, 255)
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

S = [(k, q + n) for k in ks for q in pre for n in ('sfud23' if q in 'aA' else '0stk') if q + n in SET[k][0]] + [(k, n) for k in ks for n in EX.get(k, [])]; random.Random(sys.argv[3] if len(sys.argv) > 3 else 11).shuffle(S); C = 7
o = Image.new('RGB', (C * CW * Z, -(-len(S) // C) * CH * Z)); d = ImageDraw.Draw(o)
for i, (k, n) in enumerate(S): q = (i % C * CW * Z, i // C * CH * Z); o.paste(cell(paint(make(k, SET[k][0][n], SET[k][1])), 1, LB).convert('RGB'), q); d.text((q[0] + 6, q[1] + 4), str(i + 1), font=F, fill=(200, 30, 50))
o.save(os.path.join(out, 'strikes.png')); json.dump({str(i + 1): list(v) for i, v in enumerate(S)}, open(os.path.join(out, 'strikes-key.json'), 'w'))
