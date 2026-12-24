# Dev Log 3.0 v0.2: raw in-game sprites, centred, on transparent. Views: front, diagonal (down-right), side (right), back.
# Sheets dumped from demo v0.16 (A.gran, A.ranger, A.dogRun, A.folk, A.folk2, A.haven.npc) + the hero's 8-way sheet.
import sys
from PIL import Image
S, OUT, K = sys.argv[1], sys.argv[2], 8
ROWS = {'front': 0, 'diagonal': 4, 'side': 2, 'back': 1}
def cell(im, w, h, col, row): return im.crop((col * w, row * h, col * w + w, row * h + h))
def strip(cells, pad=6):
    bbs = [c.getbbox() for c in cells]; cs = [c.crop(b) for c, b in zip(cells, bbs)]
    cw = max(c.width for c in cs) + pad * 2; H = max(c.height for c in cs) + pad * 2
    o = Image.new('RGBA', (cw * len(cs), H), (0, 0, 0, 0))
    for i, c in enumerate(cs): o.alpha_composite(c, (i * cw + (cw - c.width) // 2, H - pad - c.height))   # centred, shared baseline
    return o
def save(im, name): im.resize((im.width * K, im.height * K), Image.NEAREST).save(f'{OUT}/{name}.png')
L = lambda f: Image.open(f'{S}/{f}').convert('RGBA')
hero = L('hero8-v0.1.png'); save(strip([cell(hero, 16, 28, 0, r) for r in ROWS.values()]), 'hero-turnaround')
rg = L('ranger.png'); save(strip([cell(rg, 28, 34, 0, r) for r in ROWS.values()]), 'ranger-turnaround')
gr = L('gran.png'); save(strip([cell(gr, 32, 32, 0, r) for r in ROWS.values()]), 'grandma-turnaround')
dg = L('dogRun.png'); n = dg.width // 22; dcs = [cell(dg, 22, 19, i, 0) for i in (0, 3, 4, 7)]; dcs = [c.crop(c.getbbox()) for c in dcs]      # his ask: 2x2, he's small
dw = max(c.width for c in dcs) + 8; dh = max(c.height for c in dcs) + 8; dgo = Image.new('RGBA', (dw * 2, dh * 2), (0, 0, 0, 0))
for i, c in enumerate(dcs): dgo.alpha_composite(c, ((i % 2) * dw + (dw - c.width) // 2, (i // 2) * dh + dh - 4 - c.height))
save(dgo, 'dog-poses')
folks = []
for f, n in (('folk.png', 10), ('folk2.png', 12), ('hnpc.png', 4)):
    im = L(f); folks += [cell(im, 24, 31, 0, r) for r in range(im.height // 31)]
folks = [c for c in folks if c.getbbox()]
seen = {}; keep = []                      # palette swaps of one body: show at most three of each
for c in folks:
    m = c.split()[3].point(lambda a: 255 if a else 0).tobytes(); seen[m] = seen.get(m, 0) + 1
    if seen[m] <= 3: keep.append(c)
folks = keep
def grid(cs, cols=3, pad=4):
    cs = [c.crop(c.getbbox()) for c in cs]; cw = max(c.width for c in cs) + pad * 2; ch = max(c.height for c in cs) + pad * 2
    rows = (len(cs) + cols - 1) // cols; o = Image.new('RGBA', (cw * cols, ch * rows), (0, 0, 0, 0))
    for i, c in enumerate(cs):
        r, k = divmod(i, cols); n = min(cols, len(cs) - r * cols); x0 = (cols - n) * cw // 2     # a short last row sits centred
        o.alpha_composite(c, (x0 + k * cw + (cw - c.width) // 2, r * ch + ch - pad - c.height))
    return o
n = len(folks); per = 9 if n > 12 else 6
for j, a in enumerate(range(0, n, per)): save(grid(folks[a:a + per]), f'locals-{j + 1}')
print(len(folks), 'locals')
