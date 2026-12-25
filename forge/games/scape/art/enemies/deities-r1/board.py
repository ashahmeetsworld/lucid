"""The sheets Ashah looks at: one per dungeon, three directions each. python3 board.py <out dir>"""
import sys, os
from PIL import Image, ImageDraw, ImageFont
import scene
H = os.path.dirname(os.path.abspath(__file__)); OUT = sys.argv[1]; VER = sys.argv[2] if len(sys.argv) > 2 else 'v0.2'; os.makedirs(OUT, exist_ok=True)
FD = '/mnt/skills/examples/canvas-design/canvas-fonts/'
def F(n, b=False): return ImageFont.truetype(FD + ('PixelifySans-Medium.ttf' if b else 'JetBrainsMono-Regular.ttf'), n)
BOY = Image.open(H + '/../master/boy-native.png').convert('RGBA'); RAN = Image.open(H + '/../master/ranger-full-colour-native.png').convert('RGBA')
Z = 4
def up(i, z=Z): return i.resize((i.width * z, i.height * z), 0)
def trim(ims):                                             # crop a set of frames to one shared box
    b = [i.getbbox() for i in ims]; x0, y0, x1, y1 = min(q[0] for q in b), min(q[1] for q in b), max(q[2] for q in b), max(q[3] for q in b); return [i.crop((x0, y0, x1, y1)) for i in ims]
def T(d, xy, s, f, c): d.text(xy, s, font=f, fill=c, features=['-liga', '-dlig'])
D = {'ego': dict(title='EGO', sub='Dungeon 7. Three directions, same boss: your blindfolded judge, three ways.', bg=(24, 20, 40), ac=(124, 214, 244), room=scene.garden, dirs=[
  ('A', 'Drawn in stars', 'The perfect ones, made of night sky. Closest to your judge picture.', [('a-pair', 'The pair', 'two stars, night hung between'), ('a-archer', 'The archer', 'a perfect Ranger. never misses'), ('a-judge', 'The judge', 'raises the sword, the scale drops')]),
  ('B', 'Statues with nobody in them', 'Broken marble from the garden, held together by the light where a person should be.', [('b-halfface', 'Half a face', 'the rest is only light'), ('b-champion', 'The champion', 'in pieces, still posing'), ('b-judge', 'The judge', 'roses for a blindfold, sky for a body')]),
  ('C', 'The beautiful mirrors', 'Every glass shows you, only better. Then the better one leans out.', [('c-handglass', 'The hand glass', 'it has your face'), ('c-leaner', 'The leaner', 'taller, crowned, reaching'), ('c-judge', 'The judge', 'every mirror opens its eyes')])]),
 'memory': dict(title='MEMORY', sub='Dungeon 8. Three directions. The big one is not a boss yet, only the biggest thing each idea can do.', bg=(44, 20, 38), ac=(255, 178, 84), room=scene.desert, dirs=[
  ('A', 'The sleepers', 'Little desert gods, asleep and smiling. Closest to your two enemy pictures.', [('a-sunsit', 'The sitting sun', 'peaceful until it looks'), ('a-stack', 'The jars', 'each one remembers something else'), ('a-dreamer', 'The dreamer', 'you are what it is dreaming')]),
  ('B', 'The heat', 'Monsters you already beat, remembered wrong. Warm ones on water are fake. The cold one with a shadow is real.', [('b-moss', 'A small one', 'from the first wood'), ('b-mourner', 'A mourner', 'from the shrine'), ('b-column', 'All of them', 'every fight in one wall of hot air')]),
  ('C', 'The doorways', 'Bits of home walking round the desert with another night inside them.', [('c-step', 'The little door', 'a moon looks out'), ('c-washing', 'The washing line', 'nobody is in the nightshirt'), ('c-wayhome', 'The way home', "wide open. it isn't")])])}
SC = {  # where things stand in the test room: name, frame, centre x, foot y
 'ego': {'A': [('a-judge', 'tell', 150, 146), ('a-archer', 'tell', 60, 150), ('a-pair', 'idle0', 252, 124), ('a-pair', 'tell', 226, 162)], 'B': [('b-judge', 'tell', 150, 142), ('b-champion', 'tell', 46, 148), ('b-champion', 'idle0', 256, 168), ('b-halfface', 'tell', 70, 192)], 'C': [('c-judge', 'tell', 150, 146), ('c-leaner', 'tell', 50, 150), ('c-handglass', 'idle0', 232, 132), ('c-handglass', 'tell', 262, 166)]},
 'memory': {'A': [('a-dreamer', 'tell', 150, 140), ('a-stack', 'tell', 56, 160), ('a-sunsit', 'idle0', 240, 140), ('a-sunsit', 'tell', 218, 180)], 'B': [('b-column', 'idle0', 222, 160), ('b-mourner', 'idle0', 46, 130), ('b-mourner', 'tell', 74, 168), ('b-moss', 'idle0', 200, 182), ('b-moss', 'idle1', 232, 187), ('b-moss', 'tell', 260, 185)], 'C': [('c-wayhome', 'tell', 150, 142), ('c-washing', 'tell', 46, 156), ('c-step', 'idle0', 250, 138), ('c-step', 'tell', 220, 184)]}}
def room(key, L):
    s = D[key]['room'](300, 200).im
    for n, f, cx, fy in sorted(SC[key][L], key=lambda q: q[3]):
        if key == 'ego': w = {'a': 14, 'b': 14, 'c': 14}[n[0]] if 'judge' not in n else 36; sh = Image.new('RGBA', s.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).ellipse((cx - w, fy - 2, cx + w, fy + 4 + w // 12), fill=(10, 6, 20, 130)); s.alpha_composite(sh)
        i = Image.open(f'{H}/{key}/{n}-{f}.png'); x0, y0, x1, y1 = i.getbbox(); s.alpha_composite(i.crop((0, 0, i.width, y1)), (max(0, cx - i.width // 2), max(0, fy - y1))) if fy >= y1 else s.alpha_composite(i.crop((0, y1 - fy, i.width, y1)), (max(0, cx - i.width // 2), 0))
    for w, x, y in ((BOY, 146, 182), (RAN, 114, 186)): 
        sh = Image.new('RGBA', s.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).ellipse((x - w.width // 2 + 1, y - 3, x + w.width // 2 - 1, y + 2), fill=(10, 6, 20, 120)); s.alpha_composite(sh); s.alpha_composite(w, (x - w.width // 2, y - w.height))
    return s
def sheet(key):
    c = D[key]; W = 3220; blocks = []
    for L, name, line, mons in c['dirs']:
        fr = {n: trim([Image.open(f'{H}/{key}/{n}-{f}.png') for f in ('idle0', 'idle1', 'tell')]) for n, _, _ in mons}
        a, b, g = [m[0] for m in mons]; h1 = max(fr[a][0].height, fr[b][0].height, 27) * Z; h2 = fr[g][0].height * Z; H0 = 150 + h1 + 110 + h2 + 110
        im = Image.new('RGBA', (W - 80, H0), tuple(int(v * 1.35) for v in c['bg']) + (255,)); d = ImageDraw.Draw(im); d.rectangle((0, 0, W, 5), fill=c['ac'])
        T(d, (26, 16), L, F(96, True), c['ac']); T(d, (116, 26), name, F(56, True), (255, 246, 228)); T(d, (118, 92), line, F(28), (214, 206, 226))
        x, base = 30, 150 + h1; bb = up(BOY); im.alpha_composite(bb, (x, base - bb.height)); x += bb.width + 40
        for n, nm, note in mons[:2]:
            x0 = x
            for i in (fr[n] if n != 'c-washing' else (fr[n][0], fr[n][2])): u = up(i); im.alpha_composite(u, (x, base - u.height)); x += u.width + 26
            T(d, (x0, base + 14), nm, F(34, True), (255, 246, 228)); T(d, (x0, base + 54), note, F(24), (190, 182, 206)); x = max(x + 40, x0 + len(note) * 15 + 40)
        base = 150 + h1 + 110 + h2; x = 30; im.alpha_composite(bb, (x, base - bb.height)); x += bb.width + 40; n, nm, note = mons[2]; T(d, (x, base + 14), nm, F(34, True), (255, 246, 228)); T(d, (x, base + 54), note, F(24), (190, 182, 206))
        for i in (fr[n][0], fr[n][2]): u = up(i); im.alpha_composite(u, (x, base - u.height)); x += u.width + 60
        r = room(key, L); z = 6 if H0 >= 1240 else 5; r = up(r, z); RX = W - 80 - r.width - 26; im.alpha_composite(r, (RX, max(150, (H0 - r.height) // 2 + 40))) ; x > RX and print('OVERLAP', key, L, x, RX); blocks.append(im)
    o = Image.new('RGBA', (W, 210 + sum(b.height + 34 for b in blocks)), c['bg'] + (255,)); d = ImageDraw.Draw(o); T(d, (40, 26), c['title'], F(110, True), c['ac']); T(d, (44, 146), c['sub'] + '  ' + VER + ', nothing approved yet.', F(32), (222, 214, 234)); y = 210
    for b in blocks: o.alpha_composite(b, (40, y)); y += b.height + 34
    o.convert('RGB').save(f'{OUT}/{key}-three-directions-{VER}.png'); print(key, o.size)
if __name__ == '__main__': [sheet(k) for k in D]
