import sys, os
sys.path.insert(0, '/tmp/c5'); os.chdir('/tmp/c5')
import crew4, crew3, c3lib
from PIL import Image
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
def view(take, v):
    key, look, fn, bp, pal, ws = take
    try:
        if v == 'diag':
            c3lib.VIEWS['front'] = 0; f0 = crew3.build(pal, 'front', **bp); c3lib.VIEWS['front'] = 4
        f = crew3.build(pal, 'front' if v == 'diag' else v, **bp)
        if v == 'diag': f.hands = dict(f0.hands)
        fn(f)
    finally: c3lib.VIEWS['front'] = 0
    im, _ = crew3.sprite_trim(f); im = despeckle(im) if v == 'diag' else im
    return im.crop(im.getbbox())
CW, CH = 40, 52
for role, t in picks:
    vs = {v: view(t, v) for v in ('front', 'diag', 'side', 'back')}
    rows = [('front', 0), ('back', 0), ('side', 0), ('side', 1), ('diag', 0), ('diag', 1), ('back', 0), ('back', 0)]
    sheet = Image.new('RGBA', (CW * 4, CH * 8), (0, 0, 0, 0))
    for r, (v, fl) in enumerate(rows):
        im = vs[v].transpose(Image.FLIP_LEFT_RIGHT) if fl else vs[v]
        for k in range(4):
            bob = 1 if k in (1, 3) else 0
            sheet.alpha_composite(im, (k * CW + (CW - im.width) // 2, r * CH + CH - 2 - im.height - bob))
    sheet.save(f'/tmp/dg/crew/{role}.png'); print(role, {k: v.size for k, v in vs.items()})
