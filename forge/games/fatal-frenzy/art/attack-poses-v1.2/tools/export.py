# export.py: every pose -> ../out/<fighter>.png strips and ../out/poses.json (sheet, feet line, x-ray joints), lined up with the toy's own sheets.
import re, io, json, base64; from poses import *
TOY = os.path.join(ART, '..', 'toy', 'v0.2', 'index.html'); OUT = os.path.join(os.path.dirname(HERE), 'out')
src = open(TOY).read(); i = src.index('const SPRD={'); blk = src[i:src.index('const SPR={}', i)]
def old(k):
    m = re.search(r'''(?:^|[{\n ])%s:\{"?src"?:['"]data:image/png;base64,([A-Za-z0-9+/=]+)['"],\s*"?fw"?:(\d+),"?fh"?:(\d+),"?ax"?:(\d+),"?sc"?:([\d.]+),"?foot"?:\[(\d+)''' % k, blk)
    im = Image.open(io.BytesIO(base64.b64decode(m[1]))).convert('RGBA'); fw, fh, ax = int(m[2]), int(m[3]), int(m[4]); return im.crop((0, 0, fw, fh)), ax, int(m[6])
solid = lambda im: im.split()[3].point(lambda v: 255 if v == 255 else 0).getbbox()
allp = {}
for k, spec in SET.items():
    o, ax, foot = old(k); ob = solid(o); base = solid(paint(make(k, None))); dx, dy = base[0] - ob[0], base[3] - ob[3]; AX, FT = ax + dx, foot + dy
    ims = []; xb = []
    for n, p in spec[0].items():
        d = make(k, p, spec[1]); J = d['S']['J']; ims.append(paint(d, spec[2](n) if len(spec) > 2 else None)); xb.append([round(v + .5, 1) for q in KEYS for v in J[q]])
        bb = ims[-1].getbbox(); assert bb[0] > 0 and bb[1] > 0 and bb[2] < ims[-1].width, (k, n, 'touches the edge', bb, ims[-1].size)
    x0 = min(i.getbbox()[0] for i in ims) - 1; y0 = min(i.getbbox()[1] for i in ims) - 1; x1 = max(i.getbbox()[2] for i in ims) + 1; y1 = max(max(i.getbbox()[3] for i in ims) + 1, FT)
    w, h = x1 - x0, y1 - y0; st = Image.new('RGBA', (w * len(ims), h))
    for n, i in enumerate(ims): st.paste(i.crop((x0, y0, x1, y1)), (n * w, 0))
    st.save(os.path.join(OUT, k + '.png')); b = io.BytesIO(); st.save(b, 'PNG', optimize=True)
    allp[k] = dict(src='data:image/png;base64,' + base64.b64encode(b.getvalue()).decode(), fw=w, fh=h, ax=AX - x0, foot=FT - y0, fr={n: i for i, n in enumerate(spec[0])},
                   xb=[[round(v - (x0 if i % 2 == 0 else y0), 1) for i, v in enumerate(a)] for a in xb])
    print(k, w, h, 'ax', AX - x0, 'foot', FT - y0, len(b.getvalue()), 'bytes')
json.dump(allp, open(os.path.join(OUT, 'poses.json'), 'w'))
