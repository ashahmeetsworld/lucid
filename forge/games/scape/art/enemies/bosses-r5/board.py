#!/usr/bin/env python3
"""board-r5.png: Smell's two mini-bosses and the Hearing boss, options to pick from. python3 board.py [smell|hearing|all]"""
import sys, json, os, importlib.util
from PIL import Image, ImageDraw
import smell as SM
M = SM.M; HERE = SM.HERE; F, F2, INK = M.F, M.F2, (16, 16, 26, 255)
L = lambda p: Image.open(HERE + p + '.png').convert('RGBA')
SC = json.load(open(HERE + 'scores.json')) if os.path.exists(HERE + 'scores.json') else {}
up = M.up
SMELL = [('MINI-BOSS 1: THE REEK, GROWN BIG   (you liked the reek)', [
    ('reek-gulp', 'A. THE GULP', 'The whole heap is one mouth. Its top lifts off, it drags you in, then rolls over you.'),
    ('reek-thunderhead', 'B. THE THUNDERHEAD', 'It has left the floor. It drifts over you and rains stench; the floor lights up first.'),
    ('reek-ring', 'C. THE RING', 'It has already gone all the way round you. It tightens, then every face opens.')]),
    ('MINI-BOSS 2: THREE NEW IDEAS', [
    ('keeper', 'A. THE KEEPER', 'A spirit wearing the golden shrine. Its broken pillars are its fists. The dome lifts: hit what is under it.'),
    ('censer', 'B. THE CENSER', 'A bent spirit swinging the old incense. Wide slow arcs. The lid opens on the big one.'),
    ('font', 'C. THE FONT', 'The washing pool stands up, wearing a lovely face. It sinks, and rises from another pool. The face opens.')])]


def scene(n, f, w=None):
    """native floor, boy + Ranger beside it (inside it, for the ring), the way the game frames it"""
    clean = f.startswith('clean'); sp = L(f'{n}-{f}'); bb = sp.getbbox(); sp = sp.crop(bb); ringy = n == 'reek-ring'
    W = sp.width + (12 if ringy else 54); H = max(sp.height, 60) + 16; fl = M.floor(W, H, 'clean' if clean else 'stench', 5); gy = H - 6
    x = 6 if ringy else W - sp.width - 6
    if not ringy: fl.alpha_composite(M.BOY, (4, gy - 27)); fl.alpha_composite(M.RANGER, (22, gy - 30))
    fl.alpha_composite(sp, (x, gy - sp.height + 2))
    if ringy:
        yy = gy - sp.height + 2 - bb[1]; fl.alpha_composite(M.BOY, (x + 29, yy + 24)); fl.alpha_composite(M.RANGER, (x + 53, yy + 21))
        fl.alpha_composite(L(f'{n}-front-{f}').crop((bb[0], 0, bb[2], 66)), (x, yy))
    return fl


def card(n, title, line, wd):
    fr = [L(f'{n}-{f}') for f in ('idle0', 'tell', 'clean0')]; gap = 5 if n == 'reek-ring' else 16; fr = [i.crop(i.getbbox()) for i in fr]
    sc = up(scene(n, 'tell'), 5); fs = [up(i, 3) for i in fr]; h = max(i.height for i in fs)
    t = Image.new('RGBA', (wd, 74 + h + 34 + sc.height + 14), INK); d = ImageDraw.Draw(t)
    s = SC.get(n); d.text((12, 6), title + (f'     reviewer {s} / 10' if s else ''), font=F(24), fill=(253, 233, 184))
    d.text((12, 40), line, font=F2(17), fill=(215, 215, 228))
    x = 12; d.rectangle((0, 72, wd, 80 + h + 26), fill=M.D3BG)
    b = up(M.BOY, 3) if n != 'reek-ring' else Image.new('RGBA', (1, 1)); t.alpha_composite(b, (x, 78 + h - b.height)); x += b.width + gap
    for i, k in zip(fs, ('waiting', 'about to attack', 'healed')):
        if k == 'healed': d.rectangle((x - 6, 72, wd, 80 + h + 26), fill=M.CLBG)
        t.alpha_composite(i, (x, 78 + h - i.height)); d.text((x, 82 + h), k, font=F2(15), fill=(180, 200, 190)); x += i.width + gap
    t.alpha_composite(sc, ((wd - sc.width) // 2, 74 + h + 36))
    return t


def smell():
    rows = []
    for head, ps in SMELL:
        cs = [card(*p, 990) for p in ps]; h = max(c.height for c in cs)
        r = Image.new('RGBA', (990 * 3 + 40, h + 52), INK); ImageDraw.Draw(r).text((12, 8), head, font=F(30), fill=(108, 240, 138))
        for i, c in enumerate(cs): r.paste(c, (i * 1010, 52))
        rows.append(r)
    return stack(rows, 'SCAPE  round 5   SMELL: two mini-bosses, three options each')


def stack(rows, title):
    o = Image.new('RGBA', (max(r.width for r in rows), sum(r.height + 16 for r in rows) + 62), INK)
    ImageDraw.Draw(o).text((12, 12), title + '     new, nothing approved yet', font=F(32), fill=(255, 255, 255)); y = 62
    for r in rows: o.paste(r, (0, y)); y += r.height + 16
    return o


if __name__ == '__main__':
    w = sys.argv[1] if len(sys.argv) > 1 else 'all'; parts = []
    if w in ('smell', 'all'): a = smell(); a.convert('RGB').save(HERE + 'board-r5-smell.png'); parts.append(a)
    if w in ('hearing', 'all'):
        import hearing_board; b = hearing_board.board(); b.convert('RGB').save(HERE + 'board-r5-hearing.png'); parts.append(b)
    if w == 'all':
        o = Image.new('RGB', (max(p.width for p in parts), sum(p.height for p in parts) + 20), INK[:3]); y = 0
        for p in parts: o.paste(p.convert('RGB'), (0, y)); y += p.height + 20
        o.save(HERE + 'board-r5.png'); print(o.size)
