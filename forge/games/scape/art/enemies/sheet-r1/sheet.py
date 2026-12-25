"""The one sheet: nine dungeons, three by three, every monster Ashah kept. python3 sheet.py <lucid root> <out dir> <version> [closeups | refs.txt]
refs.txt (path|label|crop per line) adds a wide row of reference pictures. Those are other people's art: that version goes to the project files only, NEVER into this repo."""
import sys, os
from PIL import Image, ImageDraw, ImageFont
ROOT, OD, VER = sys.argv[1:4]; EXTRA = (sys.argv + [''])[4]; H = os.path.dirname(os.path.abspath(__file__)); sys.argv = [sys.argv[0], ROOT]
exec(open(H + '/../master/draw_master.py').read().split("c=section('D1")[0])
FD = '/mnt/skills/examples/canvas-design/canvas-fonts/'; FN = lambda n, f='JetBrainsMono-Regular': ImageFont.truetype(FD + f + '.ttf', n)
Z = 3; RW, RH = 3200, 1210; GAP = 24; BGC = (14, 12, 24, 255)
def mine(d, n, fr=('idle0', 'tell')): return [Image.open(f'{H}/{d}/{n}-{f}.png').convert('RGBA') for f in fr]
def old(lst, n, ks=(0, 2)): f = {a: b for a, b, *_ in lst}[n]; return [f[k] for k in ks if k < len(f)]
# each dungeon: number, name, ground colour, back row (bosses), front row (everyone else). (name, frames)
R = [('1', 'Sight', D1BG, [], [('pip', old(D1, 'pip')), ('moss', old(D1, 'moss')), ('elder', old(D1, 'elder'))]),
 ('2', 'Hearing', (46, 52, 96, 255), [('the bell, mini boss', old(D2, 'great skull-flame: the bell', (0,))), ('the choir, mini boss', old(D2, 'great skull-flame: the choir', (0,))), ('the hanging one, boss', old(D2, 'THE HANGING ONE (boss), lifted', (0,)))], [('grunt', old(D2, 'shadow grunt')), ('masks', old(D2, 'masks')), ('hollow', old(D2, 'hollow (new tell)')), ('skull-flame', old(D2, 'skull-flame: lantern', (0, 1)))]),
 ('3', 'Smell', D3BG, [('acid rain, mini boss', mine('smell', 'rain', ('tell',))), ('the skeleton king, boss', mine('smell', 'king'))], [('the grin', mine('smell', 'grin')), ('the mourner', mine('smell', 'mourner')), ('the reek', mine('smell', 'reek'))]),
 ('4', 'Taste', D4BG, [('the umbrella', mine('taste-beasts', 'brolly', ('rest', 'rise'))), ('the crane, a maybe', mine('taste-beasts', 'crane', ('rest', 'rise')))], [('the cat', mine('taste-shadow', 'cat', ('rest', 'rise'))), ('the rabbit hole', mine('taste-beasts', 'rabbit', ('rest', 'rise')))]),
 ('5', 'Touch', D5BG, None, None), ('6', 'Thinking', D6BG, None, None),
 ('7', 'Ego', D7BG, [('the mirror, mini boss', mine('ego', 'mirror', ('tell',))), ('the judge, boss', mine('ego', 'judge'))], [('the archer', mine('ego', 'archer')), ('the champion', mine('ego', 'champion')), ('the leaner', mine('ego', 'leaner', ('idle0', 'tell')))]),
 ('8', 'Memory', D8BG, [('the dreamer, mini boss', mine('memory', 'dreamer', ('idle0',))), ('the way home, boss', mine('memory', 'wayhome'))], [('sitting sun', mine('memory', 'sunsit')), ('little door', mine('memory', 'step')), ('heat: old friends, remembered wrong', [mine('memory', n, ('idle0',))[0] for n in ('h1-moss', 'h2-flame', 'h3-mourner', 'h4-cat')])]),
 ('9', 'Awareness', (18, 18, 34, 255), None, None)]
# extra rows under the first two: (label, items, height). 'new' = drawn from Ashah's pins, not judged yet
P2 = ('rest', 'rise'); two = lambda d, *q: [(n, mine(d, f, P2)) for n, f in q]
NEW = {'Hearing': [('new: more fire skulls', two('families', ('the runner', 'runner'), ('the whisper', 'whisper'), ('the ribbon', 'ribbon'), ('the wings', 'wings'), ('the wheel', 'wheel'), ('the bearer', 'bearer')), 550),
  ('new: more shadows', two('families', ('the cupper', 'cupper'), ('the juggler', 'juggler'), ('the echo', 'echo'), ('the stack', 'stack'), ('the palm', 'palm'), ('the doorway', 'arch')), 550)],
 'Smell': [('', two('spirits', ('the wick', 'wick'), ('the drape', 'drape')), 480), ('new', two('spirits', ('the breath', 'breath')) + two('folk', ('the doctor', 'doctor')) + two('odd', ('the bath', 'bath')), 620)],
 'Taste': [('', two('taste-beasts', ('the wish', 'wish'), ('the kite', 'kite')), 650), ('new', two('spirits', ('the moth', 'moth'), ('the queue', 'queue'), ('the brim', 'brim')) + two('folk', ('the diver', 'diver')) + two('odd', ('the hats', 'hats')), 520)],
 'Ego': [('new', two('odd', ('the plinth', 'plinth')), 700)], 'Memory': [('new', two('folk', ('the carrier', 'carrier')) + two('odd', ('the chair', 'chair')), 700)]}
RHS = [RH + 1100, RH + 1170, RH + 700]      # how tall each line of the 3x3 is
def trim(i): return i.crop(i.getbbox())
ZOOM = {'Sight': 14, 'Taste': 2}                             # Sight is small, so it's brought closer; Taste is big, so it's stood back
def region(no, name, bg, back, front, TALL):
    Z = ZOOM.get(name, 3)
    t = Image.new('RGBA', (RW, TALL), bg); d = ImageDraw.Draw(t); d.text((30, 18), no, font=FN(60, 'JetBrainsMono-Bold'), fill=(255, 214, 120)); d.text((92, 18), name, font=FN(60, 'JetBrainsMono-Bold'), fill=(255, 246, 228))
    if name in ZOOM: d.text((RW - 30, 42), 'zoomed in' if Z > 3 else 'shown smaller, they are huge', font=FN(29), fill=(200, 194, 214), anchor='ra')
    if back is None:
        return t
    def row(items, base):
        its = [(n, [trim(f) for f in fr]) for n, fr in items]
        if not its: return
        w = [max(sum(f.width * Z for f in fr) + 22 * (len(fr) - 1), int(d.textlength(n, font=FN(29)))) for n, fr in its]; free = RW - 60 - sum(w); g = min(110 if Z < 9 else 200, free / max(1, len(its) - 1)) if len(its) > 1 else 0
        if free < 0: print('TOO WIDE', name, free)
        x = (RW - sum(w) - g * (len(its) - 1)) / 2
        for (n, fr), ww in zip(its, w):
            q = x + (ww - sum(f.width * Z for f in fr) - 22 * (len(fr) - 1)) / 2
            for f in fr:
                u = up(f, Z); (base - u.height < 60) and print('TOO TALL', name, n, base - u.height); t.alpha_composite(u, (int(q), int(base - u.height))); q += u.width + 22
            d.text((x + ww / 2, base + 10), n, font=FN(29), fill=(226, 220, 238), anchor='ma'); x += ww + g
    row(back, 640 if name == 'Taste' else 756); row(front, RH - 66 if back else 780); y = RH
    for lab, items, h in NEW.get(name, []):
        if lab: d.line((30, y, RW - 30, y), fill=(255, 214, 120, 255), width=2); d.text((30, y + 10), lab, font=FN(34, 'JetBrainsMono-Bold'), fill=(255, 214, 120))
        row(items, y + h - 66); y += h
    return t
def refrow(path, W):                                        # one wide box: every picture whole, never cropped to fit, rows filled edge to edge
    items = []
    for l in open(path).read().strip().split('\n'):
        f, lab, box = (l.split('|') + ['', ''])[:3]; i = Image.open(f).convert('RGB'); items.append((i.crop(tuple(map(int, box.split(',')))) if box else i, lab))
    g, lh, tot = 20, 50, sum(i.width / i.height for i, _ in items); n = 3; rows = [[] for _ in range(n)]; acc = 0
    for it in items: rows[min(n - 1, int(acc / tot * n))].append(it); acc += it[0].width / it[0].height
    hs = [min(1150, (W - 60 - g * (len(q) - 1)) / sum(i.width / i.height for i, _ in q)) for q in rows]; o = Image.new('RGBA', (W, int(130 + sum(h + lh + 16 for h in hs) + 10)), (24, 22, 38, 255)); d = ImageDraw.Draw(o)
    d.text((30, 24), 'The pictures behind them', font=FN(60, 'JetBrainsMono-Bold'), fill=(255, 246, 228)); d.text((W - 30, 46), 'your references, other artists\' work, private to this project', font=FN(29), fill=(200, 194, 214), anchor='ra'); y = 130
    for q, h in zip(rows, hs):
        x = (W - sum(i.width / i.height * h for i, _ in q) - g * (len(q) - 1)) / 2
        for i, lab in q:
            w = i.width / i.height * h; o.paste(i.resize((int(w), int(h)), Image.NEAREST if h > 1.8 * i.height else Image.LANCZOS), (int(x), int(y))); d.text((x + w / 2, y + h + 8), lab, font=FN(29), fill=(226, 220, 238), anchor='ma'); x += w + g
        y += h + lh + 16
    return o
W = 3 * RW + 4 * GAP; HD = 150; ref = refrow(EXTRA, W - 2 * GAP) if EXTRA.endswith('.txt') else None; Hh = HD + sum(RHS) + 3 * GAP + 20 + (ref.height + GAP if ref else 0); o = Image.new('RGBA', (W, Hh), BGC); d = ImageDraw.Draw(o)
d.text((GAP + 6, 26), 'SCAPE, EVERY MONSTER', font=FN(88, 'PixelifySans-Medium'), fill=(255, 246, 228), features=['-liga']); d.text((W - GAP - 6, 60), f'Three acts down, nine dungeons. Pairs are resting, then attacking. v{VER}', font=FN(32), fill=(200, 194, 214), anchor='ra')
for i, r in enumerate(R): o.alpha_composite(region(*r, RHS[i // 3]), (GAP + (i % 3) * (RW + GAP), HD + sum(RHS[:i // 3]) + (i // 3) * GAP))
if ref: o.alpha_composite(ref, (GAP, HD + sum(RHS) + 3 * GAP))
o.convert('RGB').save(f'{OD}/monster-sheet-3x3{"-with-refs" if ref else ""}-v{VER}.png'); print(o.size)
if EXTRA != 'closeups': sys.exit()
# close-ups: before, resting, attacking, and healed where a dungeon has healed ones
def closeup(d_, title, line, lst, items, bg, cols, CWS, out):
    rows = [(t, z, [trim(old(lst, o_, (1 if d_ == 'taste' else 0,))[0])] + [trim(f) for f in mine(d_, n, cols)]) for n, o_, t, z in items]; W2 = sum(CWS) + 80; hs = [max(f.height * z for f in fr) + 130 for _, z, fr in rows]
    o = Image.new('RGBA', (W2, 230 + sum(h + 20 for h in hs)), BGC); d = ImageDraw.Draw(o); d.text((40, 20), title, font=FN(84, 'PixelifySans-Medium'), fill=(255, 246, 228), features=['-liga']); d.text((42, 118), f'{line} v{VER}', font=FN(30), fill=(200, 194, 214)); x = 40
    for w, q in zip(CWS, ('before', 'resting', 'the reveal' if d_ == 'taste' else 'attacking', 'healed')): d.text((x + w / 2, 172), q, font=FN(32, 'JetBrainsMono-Bold'), fill=(255, 214, 120), anchor='ma'); x += w
    y = 225; dim = tuple(int(c * .74) for c in bg[:3])
    for (t, z, fr), h in zip(rows, hs):
        d.rectangle((40, y, W2 - 41, y + h - 1), fill=bg); d.rectangle((40, y, 40 + CWS[0] - 10, y + h - 1), fill=dim); d.text((64 + CWS[0], y + 14), t[0], font=FN(38, 'JetBrainsMono-Bold'), fill=(255, 246, 228)); d.text((64 + CWS[0], y + 62), t[1], font=FN(27), fill=(200, 200, 212)); x = 40
        for w, f in zip(CWS, fr): u = up(f, z); o.alpha_composite(u, (int(x + (w - u.width) / 2), y + h - 24 - u.height)); x += w
        y += h + 20
    o.convert('RGB').save(f'{OD}/{out}-v{VER}.png'); print(out, o.size)
closeup('smell', 'SMELL, REDRAWN', 'Dark, hollow spirits with the poison burning inside them. The stench is only ever glowing haze.', D3, [
 ('grin', 'grinning', ('The grin', 'Its head is a lantern somebody broke open.'), 5), ('mourner', 'mourner', ('The mourner', 'An empty robe guarding a fire. When it opens, run.'), 5), ('reek', 'reek', ('The reek', 'A bank of fog you walk into. The fog has a mouth.'), 5),
 ('rain', 'THE THUNDERHEAD (first mini-boss), lifted', ('Acid rain, mini boss', 'Its belly splits, and what falls out eats the floor.'), 4), ('king', 'skeleton king (boss)', ('The skeleton king, boss', 'The furnace in his chest is where the stench comes from.'), 4)], D3BG, ('idle0', 'tell', 'clean'), [560, 760, 760, 760], 'smell-redrawn')
closeup('taste', 'TASTE, REDRAWN', 'Everything here offers you something. The light is the lure, and the dark behind it is hungry.', D4, [
 ('lurk', 'lurk', ('The lurker', 'Something sweet, floating over a puddle. The puddle is a hand.'), 6), ('cat', 'flicker', ('The cat', 'The neon was never the cat. It was keeping the cat in.'), 6),
 ('vend', 'barker', ('The vending machine', 'The front is lovely. The front is a door.'), 6), ('dealer', 'the dealer (not an enemy)', ('The dealer, not an enemy', 'Unchanged at rest. Then he opens his coat.'), 6)], D4BG, ('idle1', 'tell'), [520, 900, 960], 'taste-redrawn')
