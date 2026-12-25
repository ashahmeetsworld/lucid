"""The 25 on one landscape sheet, a row per dungeon. python3 mix_sheet.py <out dir> <version> [refs.txt]
With refs.txt each box also shows the two pictures it was crossed from. Those are other people's art: that version goes to the project files only, NEVER into this repo."""
import sys, os
from PIL import Image, ImageDraw, ImageFont
OD, VER = sys.argv[1:3]; REF = (sys.argv+[''])[3]; H = os.path.dirname(os.path.abspath(__file__)); FD = '/mnt/skills/examples/canvas-design/canvas-fonts/'; FN = lambda n, f='JetBrainsMono-Regular': ImageFont.truetype(FD+f+'.ttf', n)
INKY, DIM, GOLD = (255, 246, 228), (206, 200, 220), (255, 214, 120); Z, G = 3, 24
R = [('Hearing', (46, 52, 96), 'fire skulls and shadows', [('hymnal', 'The hymnal', 'Nobody opens it. It opens.', 2, 10), ('drummer', 'The drummer', 'No one in the suit, just the beat.', 2, 14), ('vigil', 'The vigil', 'Lit for somebody. Now they hum.', 2, 11), ('seat', 'The seat', 'One sleeps. The other got up.', 1, 4), ('skyline', 'The skyline', 'There was never a town there.', 1, 13)]),
 ('Smell', (24, 40, 30), 'something pure, kept too long', [('sitter', 'The sitter', 'It breathed in and never breathed out.', 8, 3), ('chimney', 'The chimney', 'The house burned. It kept the smoke.', 9, 3), ('bouquet', 'The bouquet', 'It never put them down.', 3, 6), ('coil', 'The coil', 'Lower it, and there they are, nearly.', 12, 11), ('gardener', 'The gardener', 'It keeps the last garden in its coat.', 14, 6)]),
 ('Taste', (44, 31, 70), 'a small sign, and the huge dream it casts', [('menu', 'The menu', 'It has read you, too.', 10, 6), ('waiter', 'The waiter', 'It won\'t let you go hungry.', 9, 14), ('cake', 'The cake', 'It wants to know who had the slice.', 13, 6), ('gobstopper', 'The gobstopper', 'A hundred years to reach the middle.', 6, 8), ('ladle', 'The ladle', 'It stirs the puddle into a sea.', 5, 14)]),
 ('Ego', (34, 28, 60), 'very sure of itself, nobody inside', [('castle', 'The crown', 'There used to be a head under it.', 13, 7), ('admired', 'The admired', 'A face, under a face, under a face.', 8, 7), ('knight', 'The knight', 'It won once. It won\'t let it go.', 14, 7), ('stage', 'The stage', 'The show is all about one person.', 13, 1), ('climb', 'The climb', 'It gets taller. The king doesn\'t.', 9, 14)]),
 ('Memory', (64, 30, 50), 'things from home, remembered slightly wrong', [('musicbox', 'The music box', 'It plays when you\'ve nearly forgotten.', 8, 13), ('clock', 'The clock', 'It stopped one afternoon. Come back.', 9, 8), ('fort', 'The fort', 'Every blanket in the house.', 3, 9), ('globe', 'The snow globe', 'That one winter, looking out.', 6, 13), ('ferry', 'The ferry', 'It rows to whatever you\'ve forgotten.', 11, 8)])]
refs = []
if REF:
    for l in open(REF).read().strip().split('\n'): f, _, b = (l.split('|')+['', ''])[:3]; i = Image.open(f).convert('RGB'); refs.append(i.crop(tuple(map(int, b.split(',')))) if b else i)
rows = []
for name, bg, sub, items in R:
    c = []
    for n, t, l, a, b in items: f = [Image.open(f'{H}/mix/{n}-{q}.png').convert('RGBA') for q in ('rest', 'rise')]; f = [i.crop(i.getbbox()) for i in f]; c.append((t, l, [i.resize((i.width*Z, i.height*Z), 0) for i in f], a, b))
    rows.append((name, bg, sub, c))
W0 = max(sum(max(sum(i.width for i in c[2])+110, 760) for c in r[3]) for r in rows); W = W0+2*G; HR = [max(max(i.height for i in c[2]) for c in r[3])+330 for r in rows]; TOP = 170
o = Image.new('RGB', (W, TOP+sum(h+G for h in HR)), (14, 12, 24)); d = ImageDraw.Draw(o); d.text((G+8, 26), 'TWENTY-FIVE NEW MONSTERS', font=FN(100, 'PixelifySans-Medium'), fill=INKY, features=['-liga']); d.text((W-G-8, 78), ('Resting, then attacking. The small pictures are the two references it came from. ' if REF else 'Resting, then attacking. ')+f'Drafts, v{VER}', font=FN(38), fill=DIM, anchor='ra'); y = TOP
for (name, bg, sub, cs), h in zip(rows, HR):
    d.rectangle((G, y, W-G, y+h), fill=bg); d.text((G+32, y+18), name, font=FN(66, 'JetBrainsMono-Bold'), fill=GOLD); d.text((G+60+d.textlength(name, font=FN(66, 'JetBrainsMono-Bold')), y+44), sub, font=FN(36), fill=DIM)
    ws = [max(sum(i.width for i in c[2])+110, 760) for c in cs]; ex = (W0-sum(ws))/5; x = G
    for c, w in zip(cs, ws):
        w += ex; t, l, f, a, b = c; q = x+(w-sum(i.width for i in f)-50)/2; base = y+h-150
        for i in f: o.paste(i, (int(q), int(base-i.height)), i); q += i.width+50
        d.text((x+40, base+22), t, font=FN(46, 'JetBrainsMono-Bold'), fill=INKY); d.text((x+40, base+82), l, font=FN(29), fill=DIM)
        if refs:
            qx = x+w-30
            for k in (b, a): i = refs[k-1].copy(); hh = 118; i = i.resize((min(190, int(i.width*hh/i.height)), hh) if i.width*hh/i.height <= 190 else (190, int(i.height*190/i.width)), Image.LANCZOS); qx -= i.width; o.paste(i, (int(qx), int(base+16+(118-i.height)//2))); qx -= 12
        x += w
    y += h+G
o.save(f'{OD}/new-25{"-with-refs" if REF else ""}-v{VER}.png'); print(o.size)
