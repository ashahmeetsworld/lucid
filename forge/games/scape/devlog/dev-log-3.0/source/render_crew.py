import sys, os  # Dev Log 3.0: clean crew turnarounds (no labels). Needs the crew scripts from scape/art/crew in /tmp/c5 and /tmp/hero/hero8-v0.1.png
sys.path.insert(0, '/tmp/c5'); os.chdir('/tmp/c5')
import crew4, crew3
from PIL import Image
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
T4 = crew4.TAKES4; O = crew4.crew3_orig
picks = [('controller', T4['controller'][0], 7), ('striker', T4['striker'][2], 9),
         ('mender', O['mender'][0], 7), ('breaker', O['breaker'][2], 9), ('trickster', T4['trickster'][2], 9)]
# crew-2: the wall's neon sign is left off (it read as a tag on the slide)
t=list(picks[1][1]); w=dict(t[5]); w['props']=[q for q in w['props'] if q[0]!='neon']; t[5]=w; picks[1]=('striker',tuple(t),9)
for i,(role, take, seed) in enumerate(picks):
    s = crew3.slice_img(take, crew3.render_take(role, take), seed=seed)
    s = s.convert('RGB')
    s.save(f'{out}/crew-{i+1}-raw.png')
    s.resize((s.width*8, s.height*8), Image.NEAREST).save(f'{out}/crew-{i+1}.png')
    # single front view, transparent
    v = crew3.render_take(role, take)[0]
    im, _ = crew3.sprite_trim(v)
    bb = im.getbbox(); im = im.crop(bb)
    im.resize((im.width*16, im.height*16), Image.NEAREST).save(f'{out}/crew-{i+1}-front.png')
    print(role, s.size)
