"""TOUCH monster drafts v0.1. The numb: grey, cold, holding themselves. Warmth is the only colour, and it's yours."""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from px import *
OUT = os.path.dirname(os.path.abspath(__file__)) + '/touch/'; os.makedirs(OUT, exist_ok=True)
INK = '#171a2a'; G = [hx('#3c4358'), hx('#69738c'), hx('#98a3b6'), hx('#cbd3dc'), hx('#eef0ee')]; STONE = [hx('#434652'), hx('#6f727c'), hx('#9d9e9f'), hx('#c9c6bc')]
WA, WAD, WAL = '#ffa94e', '#b5552e', '#ffe2a6'; COLD = '#7fd0ea'
def hand(s, x, y, c, cd, up=True, m=False):                              # an open hand, palm to you
    R = ['#.#.#.', '#.#.#.', '######', '#####.', '.###..'] if up else ['.###..', '#####.', '######', '#.#.#.', '#.#.#.']
    if m: R = [r[::-1] for r in R]
    s.rows(x, y, R, {'#': c}); s.px(x + 2, y + (3 if up else 1), cd)
def pall(f):                                                             # a sheet with nobody under it, hugging itself to keep warm
    s = S(48, 46); b = f == 'idle1'; t = f == 'tell'; y = 4 + b; c = 24
    s.body([4, 6, 7, 8, 8.5, 8.5, 8.5, 8, 7.5, 7.5, 8] + [8.5 + j * .13 for j in range(28)], c, y, G[1:4], folds=6, sway=lambda q: math.sin(q * 4 + b) * 1.2)
    if t:                                                                # it opens its arms. that's the attack
        for d in (-1, 1): s.curve([(c + d * 8, y + 17), (c + d * 14, y + 13), (c + d * 19, y + 8)], G[2 if d < 0 else 1], 4); s.curve([(c + d * 10, y + 20), (c + d * 15, y + 23)], G[1], 2)
        s.outline(INK); hand(s, 1, y + 1, G[4], G[2]); hand(s, 41, y + 1, G[4], G[2], m=True); s.rect(c - 5, y + 14, 10, 17, INK); s.rect(c - 4, y + 15, 8, 14, '#28304a'); hand(s, c - 3, y + 19, '#46506e', '#28304a')
    else:
        s.outline(INK); s.curve([(c - 8, y + 16), (c - 2, y + 20), (c + 6, y + 21)], G[3], 3); s.curve([(c + 8, y + 15), (c + 2, y + 19), (c - 5, y + 23)], G[2], 3)
        s.curve([(c - 8, y + 19), (c, y + 23), (c + 6, y + 24)], INK); hand(s, c + 5, y + 18, G[4], G[2], False); hand(s, c - 10, y + 21, G[4], G[2], False, True)
    s.rect(c - 6, y + 5, 12, 6, INK); [s.rect(c + q, y + 6, 3, 2, COLD if t else G[3]) for q in (-5, 2)]
    if not t: [s.px(c + q, y + 6, INK) for q in (-4, 3)]; s.rect(c - 2, y + 10, 4, 1, G[1])
    else: s.rect(c - 2, y + 9, 4, 3, '#28304a')
    s.fade(y + 33, b); return s
def effigy(f):                                                           # a carved figure off a tomb lid: heavy, praying, half its face gone, still warm inside
    s = S(40, 52); b = f == 'idle1'; t = f == 'tell'; y = 6; c = 20
    s.body([11, 11.5, 12, 12, 12] + [11 - j * .04 for j in range(31)], c, y + 9, STONE[:3], folds=5); s.rect(6, y + 40, 28, 5, STONE[1]); s.rect(6, y + 40, 28, 1, STONE[3]); s.rect(6, y + 44, 28, 1, STONE[0])
    s.ell(c, y + 7, 7.5, 7.5, STONE, 2); s.body([4.5, 6.5, 8, 8.8, 9, 9, 8.6], c, y - 1, STONE[1:4]); s.rect(c - 9, y + 5, 2, 9, STONE[2]); s.rect(c + 7, y + 5, 2, 9, STONE[0]); s.outline(INK)
    s.rect(c - 5, y + 5, 3, 3, INK); s.px(c - 4, y + 6, STONE[3]); s.rect(c - 1, y + 7, 1, 3, STONE[1]); s.rect(c - 4, y + 11, 5, 1, STONE[0])
    for (q, w, l) in ((c + 1, 2, 4), (c + 2, 4, 5), (c + 3, 5, 6), (c + 2, 5, 7), (c + 3, 4, 8), (c + 2, 4, 9), (c + 3, 2, 10)): s.rect(q, y + l - 1, w, 1, INK if not (b or t) else WAD)
    s.rect(c + 4, y + 5, 2, 2, WA); s.px(c + 4, y + 5, WAL if b or t else WAD)
    s.curve([(c + 4, y + 11), (c + 7, y + 16), (c + 4, y + 21), (c + 8, y + 27), (c + 5, y + 33)], WA if t else WAD if b else INK); s.curve([(c + 4, y + 21), (c, y + 25), (c + 1, y + 29)], WA if t else INK)
    if t:                                                                # both fists up, then the floor
        for d in (-1, 1): s.curve([(c + d * 11, y + 14), (c + d * 14, y + 6), (c + d * 10, y - 1)], INK, 6); s.curve([(c + d * 11 + 1, y + 14), (c + d * 14 + 1, y + 6), (c + d * 10 + 1, y)], STONE[2 if d < 0 else 1], 4); s.rect(c + d * 9 - 3, y - 5, 7, 6, INK); s.rect(c + d * 9 - 2, y - 4, 5, 4, STONE[3 if d < 0 else 2])
    else:
        s.curve([(c - 11, y + 13), (c - 9, y + 20), (c - 2, y + 19)], STONE[2], 3); s.curve([(c + 9, y + 13), (c + 7, y + 20), (c + 1, y + 19)], STONE[1], 3); s.rect(c - 3, y + 13, 6, 9, INK); s.rect(c - 2, y + 14, 2, 7, STONE[3]); s.rect(c, y + 14, 2, 7, STONE[2])
    return s
def half(f, right=False):                                                # one body with a wall through the middle: each half looks for the other
    s = S(30, 38); b = f == 'idle1'; t = f == 'tell'; y = 3 + b; c = 25                                             # drawn as the left half; the cut is at x = 25
    s.body([6, 9, 11, 12, 13, 13, 13, 13, 12.5, 12, 11, 11, 11.5, 12, 12.5, 13, 13, 13, 13, 13, 12.5, 12, 12, 11.5, 11, 10.5, 10, 9.5, 9, 8.5, 8], c, y, [hx('#4a4570'), hx('#6f6a9c'), hx('#a8a4cc')], folds=5)
    for yy in range(38):
        for x in range(c, 30): s.p[x, yy] = T
    s.outline('#1d1a33')
    for yy in range(38): s.p[c, yy] = T
    for yy in range(y + 1, y + 30):                                      # the cut edge: raw, warm, thread hanging off it
        if s.on(c - 1, yy): s.px(c - 1, yy, WA if (yy + b) % 3 else WAL); s.px(c - 2, yy, WAD)
    s.rect(c - 9, y + 5, 5, 5, '#1d1a33'); s.rect(c - 8, y + 6, 3, 3, '#f4f0ff'); s.rect(c - 6, y + 7, 1, 2, '#1d1a33')
    m = 5 if t else 2; s.rect(c - 8, y + 12, 7, m, '#1d1a33'); [s.rect(c - 8 + i * 3, y + 12, 2, 2, '#f4f0ff') for i in range(2 if not t else 3)]
    if t: s.curve([(c - 11, y + 18), (c - 17, y + 14), (c - 20, y + 9)], '#a8a4cc', 3); hand(s, c - 24, y + 3, '#f4f0ff', '#a8a4cc')
    else: s.curve([(c - 11, y + 17), (c - 15, y + 20), (c - 15, y + 24)], '#6f6a9c', 2); hand(s, c - 18, y + 24, '#a8a4cc', '#4a4570', False)
    for i in range(4): s.curve([(c, y + 6 + i * 6), (c + 2 + (i + b) % 2, y + 8 + i * 6), (c + 1, y + 11 + i * 6)], WAD)
    s.fade(y + 23, b)
    if right: 
        s.flip()
    return s
def handmoth(f):                                                         # two lost hands that learned to fly. they land on warm prints and drink them grey
    s = S(28, 22); b = f == 'idle1'; t = f == 'tell'; y = 9
    P = ['#..#.#...', '##.#.#.#.', '.#.###.#.', '.#######.', '..######.', '...#####.', '....####.', '.....###.'] if not b else ['.........', '#........', '##.#.....', '.#######.', '.########', '...######', '.....####', '.........']
    s.rows(4 if not b else 4, y - 6, P, {'#': G[3]}); s.rows(15, y - 6, [r[::-1] for r in P], {'#': G[2]})
    s.ell(14, y + 1, 2.6, 5, G, 1); s.outline(INK); s.rect(12, y - 2, 4, 3, INK); s.px(12, y - 1, WA if t else COLD); s.px(15, y - 1, WA if t else COLD)
    s.curve([(13, y - 4), (11, y - 8)], G[1]); s.curve([(15, y - 4), (17, y - 8)], G[1])
    for q in ((9, y - 1), (18, y - 1)): s.px(*q, G[1]); s.px(q[0] + 1, q[1] + 1, G[1])
    if t: s.curve([(14, y + 6), (13, y + 9), (14, y + 12)], WA)
    return s
ALL = {'pall': pall, 'effigy': effigy, 'halfL': half, 'halfR': lambda f: half(f, True), 'handmoth': handmoth}
if __name__ == '__main__':
    for n, fn in ALL.items():
        for f in ('idle0', 'idle1', 'tell'): fn(f).im.save(f'{OUT}{n}-{f}.png')
