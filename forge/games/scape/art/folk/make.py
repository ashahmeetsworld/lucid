"""make.py · writes every sheet to art/folk/ (python3 make.py), or one group big to look at (python3 make.py KW1 5 front,side out.png)"""
import sys, json, pathlib; from PIL import Image
import folkkit as F, people as Q
D = pathlib.Path(__file__).parent
def sheet(ps, cols):
    im = Image.new('RGBA', (F.W * len(cols), F.H * len(ps)), (0, 0, 0, 0))
    for r, p in enumerate(ps):
        for c, n in enumerate(cols):
            if n != 'spare': im.paste(p.pose(n), (c * F.W, r * F.H))
    return im
def lying(ps, w=40, h=20):
    im = Image.new('RGBA', (w * 2, h * len(ps)), (0, 0, 0, 0))                  # left: as they are, right: under a blanket
    for r, p in enumerate(ps):
        for c, b in enumerate((None, Q.BLANKET.get(p.name, '#6a5a50'))): im.paste(p.lying(b, w, h), (c * w, r * h))
    return im
def view(im, k, out, bg=(74, 84, 100, 255)):
    b = Image.new('RGBA', im.size, bg); b.alpha_composite(im); b.resize((im.width * k, im.height * k), 0).save(out)
if __name__ == '__main__':
    if len(sys.argv) > 1:
        ps = getattr(Q, sys.argv[1]); k = int(sys.argv[2]); view(lying(ps) if sys.argv[3] == 'lying' else sheet(ps, F.COLS if sys.argv[3] == 'all' else sys.argv[3].split(',')), k, sys.argv[4]); raise SystemExit
    idx = {}
    for f, (ps, extra) in Q.SHEETS.items():
        cols = F.COLS + extra; sheet(ps, cols).save(D / f'{f}.png'); idx[f] = {'cell': [F.W, F.H], 'cols': cols, 'rows': [p.name for p in ps]}
    for f, ps in Q.LYING.items(): lying(ps).save(D / f'{f}.png'); idx[f] = {'cell': [40, 20], 'cols': ['asleep', 'asleep_blanket'], 'rows': [p.name for p in ps]}
    (D / 'folk.json').write_text(json.dumps(idx, indent=1)); print({k: v['rows'] for k, v in idx.items()})
