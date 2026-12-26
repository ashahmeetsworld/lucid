"""Turns for the older drawings: front, facing left, facing right, back. The kept pixels do the work: nothing here redesigns a monster.
python3 -B turns.py -> pins/{name}-turn-{front,left,right,back}.png. D2['...'] frames come from the sheet."""
import os
from PIL import Image, ImageOps
import hearing_iso as N
H = os.path.dirname(os.path.abspath(__file__)); X = lambda h: tuple(int(h[i:i + 2], 16) for i in (0, 2, 4)) + (255,); NO = (0, 0, 0, 0)
cut = lambda i: i.convert('RGBA').crop(i.convert('RGBA').getbbox()); flip = ImageOps.mirror; INK, FOLD, WHITE = X('050509'), X('1b1930'), X('f2f4ff')
load = lambda f: cut(Image.open(H + '/' + f))


def swap(i, old, new):
    i = i.copy(); p = i.load()
    for y in range(i.height):
        for x in range(i.width):
            if p[x, y] in old: p[x, y] = new
    return i


def crouch(i, mid, head, drop):
    """grunt and hollow: they only had a side. Its far half, mirrored, gives a body facing us; its own head sits in the middle, a bit lower because we look down at it."""
    half = i.crop((mid, 0, i.width, i.height)); w = half.width; b = Image.new('RGBA', (2 * w - 1, i.height + drop)); b.paste(flip(half), (0, 0)); b.paste(half, (w - 1, 0), half); h = i.crop(head); hw = h.width; q = h.load()
    for y in range(h.height):                               # just the head, not the neck it was drawn on
        for x in range(hw):
            if (abs(x - hw / 2 + .5) / (hw / 2 + .5)) ** 2.6 + (max(0, y - h.height * .55) / (h.height * .45)) ** 2.6 > 1: q[x, y] = NO
    f = b.copy(); f.alpha_composite(h, (w - 1 - hw // 2, head[1] + drop)); k = b.copy(); k.alpha_composite(swap(h, {WHITE, FOLD}, INK), (w - 1 - hw // 2, head[1] + drop - 2)); p = k.load()
    for n in range(5):                                      # from behind: a line of spikes down its back
        y = head[3] - 6 + drop + n * 3; p[w - 1, y] = p[w - 2, y + 1] = p[w, y + 1] = FOLD
    i = swap(i, set(), NO); return dict(front=cut(f), left=i, right=flip(i), back=cut(k))


def masks(i):
    """three flat masks on smoke: thin from the side, blank from behind"""
    spots = ((0, 4, 8, 13), (10, 11, 18, 20), (20, 0, 28, 8)); s = i.copy()
    for a, t, c, e in spots:
        m = i.crop((a, t, c, e)); s.paste(NO, (a, t, c, e)); m = m.crop((1, 0, 6, m.height)); s.alpha_composite(m, (a + 1, t))
    k = swap(i, {FOLD}, INK); p = k.load()
    for a, t, c, e in spots:
        for y in range(t + 1, t + 9):
            L = [x for x in range(a, c) if p[x, y][3]]
            for x in range(L[0], L[-1] + 1): p[x, y] = INK
        p[a, t] = p[a + 1, t] = p[a, t + 1] = FOLD
    return dict(front=i, left=s, right=flip(s), back=flip(k))


def moss(i):
    A, B, C, D, K, E = map(X, ('ffd070', 'fff6c8', 'ff7f9c', 'b82c9a', '2a0f52', 'f0489a')); bare = i.copy(); p = bare.load()
    for y in range(10, 16):
        for x in (12, 13, 14, 16, 17, 18, 19, 20, 21): p[x, y] = B if (x + y) % 2 and y < 13 else A
    s = bare.copy(); q = s.load()
    for y in range(10, 14): q[10, y] = q[16, y] = q[17, y] = K
    q[12, 14] = q[13, 14] = D; q[12, 15] = E
    for y in range(9, 24):                                  # the side turned away falls into shade
        for x in range(21, 26):
            if q[x, y] in (A, B): q[x, y] = C if (x + y) % 2 or x > 23 else A
    k = bare.copy(); q = k.load()
    for y in range(11, 26):
        for x in range(10, 25):
            if q[x, y] in (A, B, C) and abs(x - 17) < 7: q[x, y] = C if y > 17 or (x + y) % 2 else A
    return dict(front=i, left=s, right=flip(s), back=k)


def flame(i):
    M, P, D, Y = map(X, ('f0489a', 'ff7f9c', 'b82c9a', 'ffd070')); face = i.crop((11, 20, 28, 36)); s = i.copy(); q = s.load()
    for y in range(20, 36):
        for x in range(11, 29): q[x, y] = M if (x * 2 + y) % 7 else P
    k = s.copy(); s.alpha_composite(face, (7, 20)); q = k.load()
    for y in range(18, 37):                                 # the back of its hood, folds running down from the flame
        for x in range(9, 30):
            v = (x - 14) * .8 + (y - 20) * 1.1 + (x + y) % 2 * 3 + (2 if x in (17, 23) else 0)
            if q[x, y][3]: q[x, y] = P if v < 5 else M if v < 18 else D
    return dict(front=i, left=cut(s), right=flip(cut(s)), back=k)


def doctor(i):
    A, B, K, E, G, F, C, D, BT = map(X, ('2f7d6b', '1a4a45', '05090d', 'd3efc4', '6d9c86', 'c9ffa6', '43ee74', '17a052', 'f0c95a')); body = i.copy(); p = body.load(); mid = 20
    def cape(q, dark):                                      # clear the old side-on head, then close the shoulders the way the left one already goes
        for y in range(14, 33):
            for x in range(11, 40):
                if y < 27 or x > 27: q[x, y] = NO if y < 33 and x > 27 or y < 28 else q[x, y]
        for y in range(24, 37):
            r = min(17, 9 + (y - 24)); r += 0 if y < 33 else 1
            for x in range(mid - min(r, 11), mid + r + 1):
                if y < 28 or x > 27: q[x, y] = K if x >= mid + r or y == 24 else A if (x - y // 4) % 9 in (2, 3, 4) else B
    cape(p, 0)
    for y in range(35, 38): p[38, y] = p[39, y] = E; p[40, y] = K
    front = body.copy(); q = front.load()
    for y in range(14, 27):                                 # mask face on: two round eyes
        r = 9 if y < 22 else 9 - (y - 21) // 2
        for x in range(mid - r - 1, mid + r + 2): q[x, y] = K if abs(x - mid) > r or y == 14 else E if x <= mid + 3 else G if abs(x - mid) > 7 else E
    for c in (mid - 6, mid + 6):
        for y in range(5):
            for x in range(5): q[c - 2 + x, 16 + y] = {'.': E, 'c': C, 'f': F, '#': K}['.ccc.cfffccf#fccfffc.ccc.'[y * 5 + x]]
    for y in range(17, 36):                                 # the beak comes at us and down, so it runs over the chest
        r = 2 if y < 28 else max(0, 2 - (y - 25) // 4)
        for x in range(mid - r - 1, mid + r + 2): q[x, y] = K if abs(x - mid) > r and y > 16 else q[x, y] if abs(x - mid) > r else E if x <= mid else G
    q[mid, 36] = K; q[mid - 2, 24] = q[mid + 2, 24] = K
    back = body.copy(); q = back.load()
    for y in range(14, 28):
        r = 9 if y < 25 else 10
        for x in range(mid - r - 1, mid + r + 2): q[x, y] = K if abs(x - mid) > r - (y == 15) or y in (14, 24) or x in (mid - 3, mid + 5) and 17 < y < 24 else A if x < mid - 3 else B
    for y in range(28, 64):                                 # no buttons and no glow behind, just a long seam
        for x in range(9, 38):
            if q[x, y] in (C, D, F, BT, X('d3efc4')): q[x, y] = K if x < 27 else B
    return dict(front=front, left=flip(i), right=i, back=flip(back))


def build():
    g, h = [cut(N.D2[n][0]) for n in ('shadow grunt', 'hollow (new tell)')]
    return dict(grunt=crouch(g, 28, (9, 0, 28, 20), 4), hollow=crouch(h, 28, (9, 6, 28, 32), 3), masks=masks(cut(N.D2['masks'][0])), doctor=doctor(load('smell-doctor.png')), moss=moss(load('../sheet-r1/memory/h1-moss-idle0.png')), flame=flame(load('../sheet-r1/memory/h2-flame-idle0.png')))


if __name__ == '__main__':
    for n, t in build().items():
        for k, i in t.items(): i.save(f'{H}/pins/{n}-turn-{k}.png')
        print(n, {k: i.size for k, i in t.items()})
