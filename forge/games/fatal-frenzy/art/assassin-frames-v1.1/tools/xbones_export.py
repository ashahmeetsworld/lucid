# Fatal Frenzy toy 0.2.8: export each fighter's real bone rig per animation frame, so the in-game x-ray lines up joint to joint.
import json, sys
from PIL import Image, ImageDraw
import ass_frames2 as A2, rush_frames as R
from skel import ASSN, RUSH
KEYS = ['head','neck','chest','pelvis','sh_f','el_f','wr_f','sh_b','el_b','wr_b','hip_f','kn_f','an_f','toe_f','hip_b','kn_b','an_b','toe_b']
out = {}
def pack(j, dx, dy): return [[round(j[k][0]+dx,1), round(j[k][1]+dy,1)] for k in KEYS]
out['ass'] = dict(keys=KEYS, hr=[ASSN['Wd']['hrx'], ASSN['Wd']['hry']], fr=[pack(j, 6, A2.OY) for (j, bl) in A2.FR.values()], names=list(A2.FR))
out['rush'] = dict(keys=KEYS, hr=[RUSH['Wd']['hrx'], RUSH['Wd']['hry']], fr=[pack(j, 6, 1) for j in R.FR.values()], names=list(R.FR))
json.dump(out, open('/tmp/xbones.json', 'w'))
# overlay check
BON = [('head','neck'),('neck','chest'),('chest','pelvis'),('neck','sh_f'),('sh_f','el_f'),('el_f','wr_f'),('neck','sh_b'),('sh_b','el_b'),('el_b','wr_b'),
       ('pelvis','hip_f'),('hip_f','kn_f'),('kn_f','an_f'),('an_f','toe_f'),('pelvis','hip_b'),('hip_b','kn_b'),('kn_b','an_b'),('an_b','toe_b')]
rows = []
for k, mk in (('ass', lambda v: A2.frame(*v)), ('rush', R.frame)):
    src = A2.FR if k == 'ass' else R.FR; ims = []
    for n, (name, v) in enumerate(src.items()):
        im = mk(v).convert('RGBA'); S = 6; big = Image.new('RGBA', im.size, (40,44,80,255)); big.alpha_composite(im); big = big.resize((im.width*S, im.height*S), 0)
        d = ImageDraw.Draw(big); J = dict(zip(KEYS, out[k]['fr'][n]))
        for a, b in BON: d.line([(J[a][0]*S, J[a][1]*S), (J[b][0]*S, J[b][1]*S)], fill=(120,240,255,255), width=3)
        hr = out[k]['hr']; h = J['head']; d.ellipse([(h[0]-hr[0])*S, (h[1]-hr[1])*S, (h[0]+hr[0])*S, (h[1]+hr[1])*S], outline=(255,255,255,255), width=3)
        ims.append(big)
    W = sum(i.width for i in ims[:9]); rr = Image.new('RGBA', (W, ims[0].height*((len(ims)+8)//9)), (0,0,0,255))
    for n, i in enumerate(ims): rr.alpha_composite(i, ((n % 9)*i.width, (n//9)*i.height))
    rows.append(rr)
W = max(r.width for r in rows); sheet = Image.new('RGBA', (W, sum(r.height for r in rows)), (0,0,0,255)); y = 0
for r in rows: sheet.alpha_composite(r, (0, y)); y += r.height
sheet.convert('RGB').resize((sheet.width//2, sheet.height//2)).save('/tmp/xbones_check.png'); print(sheet.size)
