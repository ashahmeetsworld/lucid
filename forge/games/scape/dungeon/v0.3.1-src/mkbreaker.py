# Scape · dungeon v0.3.1: the Breaker split into body + car door, so the door can swing (jab, shove, overhead, slam).
# Same pipeline as mkcrew.py (crew3/crew4, the locked pick "Puffer and Car Door"); the door blit is recorded, not painted.
import sys, os, json
sys.path.insert(0, '/tmp/c5'); os.chdir('/tmp/c5')
import crew4, crew3, c3lib
from PIL import Image
O = crew4.crew3_orig; take = O['breaker'][2]
REC = []
_blit = crew3.blit
def view(v, nodoor):
    key, look, fn, bp, pal, ws = take
    REC.clear()
    def b(f, x0, y0, rows, pal_, **kw):
        if nodoor and len(rows) == 13: REC.append((x0, y0, rows, kw.get('flip', False), kw.get('under', False))); return
        return _blit(f, x0, y0, rows, pal_, **kw)
    crew3.blit = b
    try:
        if v == 'diag':
            c3lib.VIEWS['front'] = 0; f0 = crew3.build(pal, 'front', **bp); c3lib.VIEWS['front'] = 4
        f = crew3.build(pal, 'front' if v == 'diag' else v, **bp)
        if v == 'diag': f.hands = dict(f0.hands)
        fn(f)
    finally: c3lib.VIEWS['front'] = 0; crew3.blit = _blit
    im, _ = crew3.sprite_trim(f)
    return im, list(REC)
dp = dict(o='10181a', s='c8d0d8', G='6a9ab8', l='d8f0ff', R='5aa088', r='3a7a66', d='2a5a4a', k='d8e0e8')
def door_img(rows, flip):
    w = max(len(r) for r in rows); im = Image.new('RGBA', (w, len(rows)), (0, 0, 0, 0))
    for j, r in enumerate(rows):
        for i, ch in enumerate(r):
            if ch in dp: c = dp[ch]; im.putpixel((w - 1 - i if flip else i, j), (int(c[:2], 16), int(c[2:4], 16), int(c[4:], 16), 255))
    return im
CW, CH = 40, 52
info = {}
for v in ('front', 'diag', 'side', 'back'):
    full, _ = view(v, False); body, rec = view(v, True)
    bb = full.getbbox(); full = full.crop(bb); body = body.crop(bb)
    x0, y0, rows, fl, under = rec[0]
    info[v] = dict(full=full, body=body, dx=x0 - bb[0], dy=y0 - bb[1], rows=rows, flip=fl, under=under)
rows8 = [('front', 0), ('back', 0), ('side', 0), ('side', 1), ('diag', 0), ('diag', 1), ('back', 0), ('back', 0)]
sheet = Image.new('RGBA', (CW * 4, CH * 8), (0, 0, 0, 0)); doors = []; dimgs = {}
for r, (v, fl) in enumerate(rows8):
    I = info[v]; body = I['body'].transpose(Image.FLIP_LEFT_RIGHT) if fl else I['body']; W_ = I['full'].width
    ox, oy = (CW - W_) // 2, CH - 2 - I['full'].height
    for k in range(4):
        bob = 1 if k in (1, 3) else 0
        sheet.alpha_composite(body, (k * CW + ox, r * CH + oy - bob))
    d = door_img(I['rows'], I['flip'] != bool(fl)); key = ('side' if v == 'side' else 'face') + ('F' if I['flip'] != bool(fl) else '')
    dimgs[key] = d
    dx = W_ - (I['dx'] + d.width) if fl else I['dx']
    doors.append(dict(img=key, x=ox + dx, y=oy + I['dy'], under=I['under']))
sheet.save('/tmp/dg/src3/breaker_body.png')
for k, d in dimgs.items(): d.save(f'/tmp/dg/src3/door_{k}.png')
json.dump(doors, open('/tmp/dg/src3/breaker_door.json', 'w'))
print(doors, list(dimgs))
