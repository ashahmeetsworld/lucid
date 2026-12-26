"""Every monster Ashah kept at 7:36pm, 26 Dec, standing in the big dungeon room at true size with the party. python3 -B in_room.py <lucid root> <out png>"""
import sys, os
SAVE = os.path.abspath(sys.argv[2]); ROOT = sys.argv[1]; H = os.path.dirname(os.path.abspath(__file__))
src = open(H + '/sheet.py').read().split('def trim(i)')[0]; sys.argv = ['x', ROOT, '/tmp', '0']; exec(src)
G = ROOT + '/forge/games/scape/'; trim = lambda i: i.crop(i.getbbox())
cell = lambda f, w, h, c, r: trim(Image.open(G + f).convert('RGBA').crop((c * w, r * h, c * w + w, r * h + h)))
one = lambda f: Image.open(f'{H}/../one-look-r1/{f}.png').convert('RGBA'); D = lambda n: old(D2, n, (0,))[0]; M = lambda d, n: mine(d, n, ('idle0',))[0]
room = Image.open(G + 'dungeon/v0.3.1-src/room2.png').convert('RGBA')
L = [('grunt', D('shadow grunt'), 80, 190), ('hollow', D('hollow (new tell)'), 170, 190), ('masks', D('masks'), 255, 190), ('skull-flame', D('skull-flame: lantern'), 335, 190), ('wheel', one('hearing-wheel'), 460, 190), ('bell', D('great skull-flame: the bell'), 560, 190), ('hanging one', D('THE HANGING ONE (boss), lifted'), 690, 190),
     ('grin', M('smell', 'grin'), 75, 335), ('small grin', nu('grin')[0], 140, 335), ('mourner', M('smell', 'mourner'), 215, 335), ('doctor', one('smell-doctor'), 300, 335), ('sitter', nu('sitter')[0], 415, 335), ('archer', M('ego', 'archer'), 540, 335), ('cat', nu('cat')[1], 675, 335),
     ('moss', M('memory', 'h1-moss'), 62, 508), ('flame', M('memory', 'h2-flame'), 130, 508), ('mourner', M('memory', 'h3-mourner'), 205, 508), ('cat', M('memory', 'h4-cat'), 715, 508), ('judge', Image.open(f'{H}/../one-look-r1/pins/judge-iso-rest.png').convert('RGBA'), 590, 512), ('knight, again', nu('champion-room')[0], 310, 508), ('boy', cell('demo/the-boy/art/out10/walk10.png', 26, 31, 0, 0), 400, 508), ('Ranger', cell('dungeon/v0.3.1-src/ranger.png', 28, 34, 0, 0), 455, 508)]
p = room.load()
for n, i, x, y in L:
    i = trim(i); a = max(8, min(30, i.width * .34)); b = a * .57
    if n not in ('cat', 'hanging one'):
        for v in range(int(y - b), int(y + b) + 1):
            for u in range(int(x - a), int(x + a) + 1):
                if ((u - x) / a) ** 2 + ((v - y) / b) ** 2 <= 1: p[u, v] = tuple(int(c * .5) for c in p[u, v][:3]) + (255,)
    room.alpha_composite(i, (int(x - i.width / 2), int(y - i.height + 2)))
K = 4; o = room.crop((22, 40, 778, 540)); o = o.resize((o.width * K, o.height * K), 0).convert('RGB'); d = ImageDraw.Draw(o)
for n, i, x, y in L: d.text(((x - 22) * K, (y - 28) * K), n, font=FN(38, 'JetBrainsMono-Bold'), fill=(255, 226, 150) if n in ('boy', 'Ranger') else (240, 236, 250), anchor='ma', stroke_width=6, stroke_fill=(12, 14, 24))
o.save(SAVE); print(o.size)
