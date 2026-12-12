# Toy 0.2.11: basic frame strips for the other seven approved designs (his set v2.8), plus their x-ray rigs.
# Frames are simple lean/squash poses of each approved idle image; the rig gets the same transform so the x-ray lines up.
import sys, json, base64, io, copy
sys.path.insert(0, '/home/claude/ffpix/v2')
from PIL import Image
import nine as N, var22 as V22, var24 as V24, var25 as V25
from skel import GRAP
P = '/mnt/project-files/fatal-frenzy/'
KEYS = ['head','neck','chest','pelvis','sh_f','el_f','wr_f','sh_b','el_b','wr_b','hip_f','kn_f','an_f','toe_f','hip_b','kn_b','an_b','toe_b']
gS = copy.deepcopy(GRAP); gS['H'] += 7; gS['J'] = {k: (v[0], v[1] + 7) for k, v in gS['J'].items()}
SRC = {
 'grap': (P+'nine-v2.8/native/v28_GRAPPLER.png', gS),
 'anch': (P+'costumes-v2.4/native/v24_ANCHOR_B.png', V24.a24_b()['S']),
 'boun': (P+'costumes-v2.2/native/v22_BOUNCER_B.png', V22.b22_b()['S']),
 'ward': (P+'nine-v2.0/native/n9_Warden_native.png', N.warden()['S']),
 'hex':  (P+'nine-v2.0/native/n9_Hexer_native.png', N.hexer()['S']),
 'echo': (P+'nine-v2.0/native/n9_Echo_native.png', N.echo()['S']),
 'rock': (P+'nine-v2.5/native/v25_ROCKET_RIDER_shark-flat.png', V25.rr25()['S']),
}
# name: (shear = top leans forward per px of height, sx, sy, lift px)
POSE = [('idle0',0,1,1,0),('idle1',0.02,1.01,0.975,0),('run0',0.12,1,0.98,0),('run1',0.08,1.02,0.96,0),('jump',0.04,0.95,1.05,0),
        ('wind',-0.13,0.97,0.98,0),('slash',0.2,1.06,0.97,0),('blink',0.3,1.1,0.94,0),('hurt',-0.24,0.96,1,0),('block',-0.04,1.05,0.9,0)]
PAD = 22
def tf(x, y, px, fy, sh, sx, sy):
    return px + (x - px) * sx + sh * (fy - y), fy - (fy - y) * sy
out = {}; xb = {}
for k, (path, S) in SRC.items():
    im = Image.open(path).convert('RGBA'); bb = im.getbbox(); W, H = im.size
    fy = bb[3]; px = (bb[0] + bb[2]) / 2
    if k == 'rock': px = bb[0] + (bb[2] - bb[0]) * 0.55
    fw, fh = W + 2 * PAD, H + 8; strip = Image.new('RGBA', (fw * len(POSE), fh)); frs = []
    for n, (nm, sh, sx, sy, lift) in enumerate(POSE):
        if k == 'rock': sh *= 0.4
        fr = Image.new('RGBA', (fw, fh))
        for Y in range(fh):
            yt = Y - 4 + 0.5; y = fy - (fy - yt) / sy
            for X in range(fw):
                xt = X - PAD + 0.5; x = px + (xt - px - sh * (fy - y)) / sx
                xi, yi = int(x // 1), int(y // 1)
                if 0 <= xi < W and 0 <= yi < H:
                    p = im.getpixel((xi, yi))
                    if p[3]: fr.putpixel((X, Y), p)
        strip.alpha_composite(fr, (n * fw, 0))
        J = S['J']; a = []
        for kk in KEYS:
            x, y = tf(J[kk][0] + 0.5, J[kk][1] + 0.5, px, fy, sh, sx, sy); a += [round(x + PAD, 1), round(y + 4, 1)]
        frs.append(a)
    b = io.BytesIO(); strip.save(b, 'PNG', optimize=True)
    out[k] = dict(src='data:image/png;base64,' + base64.b64encode(b.getvalue()).decode(), fw=fw, fh=fh, ax=round(px + PAD), sc=1.8 if k != 'grap' else 1.75,
                  foot=[fy + 4] * len(POSE), fr={nm: i for i, (nm, *_) in enumerate(POSE)})
    xb[k] = dict(hr=[S['Wd']['hrx'], S['Wd']['hry']], fr=frs)
    strip.save('/home/claude/ff02/seven/strip_%s.png' % k)
json.dump(dict(spr=out, xb=xb), open('/home/claude/ff02/seven/seven.json', 'w'))
print({k: (v['fw'], v['fh'], v['ax'], v['foot'][0]) for k, v in out.items()})
