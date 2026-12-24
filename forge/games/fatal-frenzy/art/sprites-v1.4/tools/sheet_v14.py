# Fatal Frenzy · Hunters sprites v1.4 sheet (hand-placed pixels; every look passed a separate checker)
import sys, os; sys.path.insert(0, '..')
from pix import *
from PIL import ImageDraw, ImageFont
import rushBC, grapBC, assBC
F = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'; Fr = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
ROWS = [
 ('RUSHDOWN', 'the one who never lets you breathe', [
   ('A', 'Armoured boxer. Red plume, cyan visor.', rushBC.A), ('B', 'Cat-ear hood, pink tails, glowing eyes.', rushBC.B),
   ('C', 'White spiky hair, headband, half mask.', rushBC.C)]),
 ('GRAPPLER', 'the one who wants you close and then ruins your day', [
   ('A', 'Iron bucket helm, chain sash, red trunks.', grapBC.A), ('B', 'Hard hat, rust bandana, crane-hook hand.', grapBC.B),
   ('C', 'Bear-head hood, fur mantle, red eyes.', grapBC.C)]),
 ('ASSASSIN', 'the one you never see coming. Hits and is gone, but breaks if you catch them.', [
   ('A', 'Pointed hood, red veil, reverse-grip blade.', assBC.A), ('B', 'Wide straw hat, pink scarf.', assBC.B),
   ('C', 'Steel helm, swept blade fin, slit eye.', assBC.C)]),
]
def main(out_dir):
    os.makedirs(out_dir, exist_ok=True)
    k = 7; colw = 600; rowh = 420; W = colw * 3 + 60; H = 170 + rowh * 3 + 60
    can = Image.new('RGBA', (W, H), hx('120e1a') + (255,)); d = ImageDraw.Draw(can)
    ft, fh, fb, fs = (ImageFont.truetype(F, 46), ImageFont.truetype(F, 30), ImageFont.truetype(Fr, 22), ImageFont.truetype(Fr, 19))
    d.text((30, 26), 'FATAL FRENZY · HUNTERS · idle sprites v1.4', font=ft, fill='white')
    d.text((30, 86), 'Every pixel placed by hand. Each look passed a separate check against the north star and the board.', font=fb, fill=hx('b9b3c9'))
    d.text((30, 116), 'A, B, C are working labels, not names. Pick a look per fighter (or mix parts). Small figures = in-game size x2.', font=fb, fill=hx('b9b3c9'))
    for r, (bucket, words, looks) in enumerate(ROWS):
        y0 = 170 + r * rowh
        d.rectangle((20, y0, W - 20, y0 + rowh - 14), fill=hx('1c1a30'))
        d.text((36, y0 + 12), bucket, font=fh, fill=hx('ff4a5a')); d.text((36 + d.textlength(bucket, font=fh) + 16, y0 + 20), '"' + words + '"', font=fs, fill=hx('d8d3e6'))
        for i, (lab, note, fn) in enumerate(looks):
            im = fn(); x0 = 30 + i * colw
            im.save(f'{out_dir}/{bucket.lower()}-{lab.lower()}-native.png')
            u = up(im, k); can.alpha_composite(u, (x0 + 20, y0 + rowh - 70 - u.height))
            s2 = up(im, 2); can.alpha_composite(s2, (x0 + colw - 40 - s2.width, y0 + rowh - 70 - s2.height))
            d.text((x0 + 20, y0 + rowh - 58), f'{lab} · {note}', font=fs, fill='white')
    can.convert('RGB').save(f'{out_dir}/hunters-sprites-v1.4.png'); print(f'{out_dir}/hunters-sprites-v1.4.png')
if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else '/tmp/v14out')
