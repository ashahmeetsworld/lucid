import json
from PIL import Image
def pack(O, name, aw):
    x = y = rh = 0; at = {}
    for k in sorted(O, key=lambda k: -O[k][0].h):
        s = O[k][0]
        if x + s.w > aw: x, y, rh = 0, y + rh + 1, 0
        at[k] = (x, y); x += s.w + 1; rh = max(rh, s.h)
    A = Image.new('RGBA', (aw, y + rh)); G = Image.new('RGBA', (aw, y + rh)); J = {}
    for k, (s, ax, ay) in O.items(): A.paste(s.i, at[k]); G.paste(s.g, at[k]); J[k] = {'r': [*at[k], s.w, s.h], 'a': [ax, ay], 'g': s.g.getbbox() is not None}
    A.save(name + '.png'); G.save(name + '-glow.png'); json.dump(J, open(name + '.json', 'w')); print(name, A.size, len(J))
