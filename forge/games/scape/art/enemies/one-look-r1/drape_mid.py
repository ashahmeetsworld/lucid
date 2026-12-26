"""The drape, halfway (Ashah, 26 Dec: "a mix of both, somewhere in between these"): the new one's clean folds and drips,
the old one's darkness, thick lit top edge and hazy light round the eyes. python3 -B drape_mid.py"""
import os
import pins_smell as S
H = os.path.dirname(os.path.abspath(__file__)); C = {k: tuple(int(v[i:i + 2], 16) for i in (0, 2, 4)) + (255,) for k, v in S.PAL.items()}
X = lambda h: tuple(int(h[i:i + 2], 16) for i in (0, 2, 4)) + (255,)
LIT, MID, LOW, DEEP, HAZE, FAINT = X('74b39b'), X('2b6d60'), X('133a3b'), X('0a2226'), X('17994f'), X('0d5636')
EYES = [(32, 40, 5, .95), (51, 51, 6, .95), (74, 36, 5, .5), (88, 50, 3.8, .6), (35, 63, 3.8, .6), (68, 64, 5.4, .95), (85, 66, 3, .9)]


def cloth(im, dark):
    """darker cloth: one step down everywhere, nearly black on the far side, a thick pale edge where light lands on top"""
    p = im.load(); src = im.copy().load(); w, h = im.size; solid = lambda x, y: 0 <= x < w and 0 <= y < h and src[x, y] in (C['a'], C['b'])
    for y in range(h):
        for x in range(w):
            if src[x, y] == C['b']: p[x, y] = LIT if any(not solid(x, y - k) for k in (1, 2)) and solid(x, y + 1) and y < 34 else MID
            elif src[x, y] == C['a']: p[x, y] = DEEP if x > dark + ((y // 3) % 2) else LOW
    return im


def haze(p, cx, cy, r, inside):
    """light that thins out: a tight weave near the eye, a loose one further off"""
    for x in range(int(cx - r), int(cx + r) + 1):
        for y in range(int(cy - r), int(cy + r) + 1):
            d = ((x - cx) ** 2 + (y - cy) ** 2) ** .5
            if (x, y) in inside and p[x, y] == C['k'] and d < r and (x + y) % 2 == 0 and (d < r * .72 or x % 2 == 0): p[x, y] = HAZE if d < r * .72 else FAINT


def drape(up):
    if not up:
        im = cloth(S.drape(False), 50); p = im.load(); inside = {(x, y) for x in range(24, 39) for y in range(28, 92) if (x - 31) ** 2 + (y - 45) ** 2 > 12}; haze(p, 31, 45, 9, inside); haze(p, 31, 76, 9, inside); return im
    keep = S.eye; S.eye = lambda *a: None                                    # draw the cloth without eyes, then our own
    try: im = S.drape(True)
    finally: S.eye = keep
    p = im.load(); w, h = im.size
    for y in range(28, 72):                                                  # clear the flat pupils
        for x in range(26, 74):
            if p[x, y] in (C['G'], C['i'], C['g']): p[x, y] = C['k']
    im = cloth(im, 96); p = im.load(); inside = {(x, y) for x in range(18, 100) for y in range(26, 84) if p[x, y] == C['k']}
    for y in range(68, h):                                                   # the pool turns to glowing mist, only the drips stay solid
        for x in range(w):
            if y < 82 and p[x, y] in (C['G'], C['g']): p[x, y] = HAZE if (x + y) % 2 == 0 else C['k']
    for y in range(56, 74):
        for x in range(28, 88):
            if (x, y) in inside and p[x, y] == C['k'] and (x + y) % 2 == 0 and (y > 65 or x % 2 == 0): p[x, y] = HAZE if y > 66 else FAINT
    for x, y, r, _ in EYES: haze(p, x, y, r + 6, inside)
    for cx, cy, r, sq in EYES:                                               # rings of light round nothing
        for x in range(w):
            for y in range(h):
                d = (((x - cx) / r) ** 2 + ((y - cy) / (r * sq)) ** 2) ** .5
                if d <= 1: p[x, y] = C['k'] if d < .62 else C['i']
    return im


if __name__ == '__main__':
    for n in ('rest', 'attack'): i = drape(n == 'attack'); i = i.crop(i.getbbox()); i.save(f'{H}/pins/drape-mid-{n}.png'); print(n, i.size)
