# Dev Log 3.0 v0.2: the five crew picks as raw sprites (no backdrop): front, diagonal, side, back; centred on a shared
# baseline, 8x. The diagonal is built the way the hero's own diagonal is: his down-right body row (hero8 row 4) dressed
# with the front costume logic, then lone stray pixels cleared.
import sys, os
sys.path.insert(0, '/tmp/c5'); os.chdir('/tmp/c5')
import crew4, crew3, c3lib
from PIL import Image
OUT = sys.argv[1]; K = 8
T4 = crew4.TAKES4; O = crew4.crew3_orig
picks = [('controller', T4['controller'][0]), ('striker', T4['striker'][2]), ('mender', O['mender'][0]),
         ('breaker', O['breaker'][2]), ('trickster', T4['trickster'][2])]
def despeckle(im):
    px = im.load(); W, H = im.size; out = im.copy(); po = out.load()
    for y in range(H):
        for x in range(W):
            if px[x, y][3] and not any(0 <= x + a < W and 0 <= y + b < H and px[x + a, y + b][3] for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1))):
                po[x, y] = (0, 0, 0, 0)
    return out
def view(role, take, v):
    key, look, fn, bp, pal, ws = take
    c3lib.VIEWS['front'] = 4 if v == 'diag' else 0
    try:
        if v == 'diag':
            c3lib.VIEWS['front'] = 0; f0 = crew3.build(pal, 'front', **bp); c3lib.VIEWS['front'] = 4
        f = crew3.build(pal, 'front' if v == 'diag' else v, **bp)
        if v == 'diag': f.hands = dict(f0.hands)          # hold things where the front view holds them
        fn(f)
    finally: c3lib.VIEWS['front'] = 0
    im, _ = crew3.sprite_trim(f); im = despeckle(im) if v == 'diag' else im
    return im.crop(im.getbbox())
for i, (role, t) in enumerate(picks):
    cs = [view(role, t, v) for v in ('front', 'diag', 'side', 'back')]
    pad = 6; cw = max(c.width for c in cs) + pad * 2; H = max(c.height for c in cs) + pad * 2
    o = Image.new('RGBA', (cw * len(cs), H), (0, 0, 0, 0))
    for j, c in enumerate(cs): o.alpha_composite(c, (j * cw + (cw - c.width) // 2, H - pad - c.height))
    o.resize((o.width * K, o.height * K), Image.NEAREST).save(f'{OUT}/crew-{i + 1}-turnaround.png')
