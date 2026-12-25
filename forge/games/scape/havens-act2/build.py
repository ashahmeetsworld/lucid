"""build.py · packs the havens into one page: python3 build.py [out.html]. Run city.py (heart.py, throat.py) and folk.py first."""
import json, base64, pathlib, sys, re; from PIL import Image
D = pathlib.Path(__file__).parent; O = D / 'out'; from citykit import *
u = Spr(32, 20); u.put(umbrella('#ffffff'), 1, 1); u.image().save(O / 'umbrella.png')
t = Spr(248, 156); a = train_car(240, 1); b = train_car(240, 0, random.Random(8)); t.put(a, 4, 1); t.put(b, 4, 79); lit_ = t.c.astype(np.float32) / 255; e = (t.e / 255.)[..., None]; t.c = (np.clip(lit_ * np.array([.74, .70, .86]) * (1 - e) + lit_ * e, 0, 1) * 255).astype(np.uint8); t.image().save(O / 'train.png')
def small(p):
    """fewer colours, a lot fewer bytes; anything that would show is left alone"""
    im = Image.open(p)
    if im.mode == 'RGB' and im.width > 500: im = im.quantize(256, dither=Image.Dither.NONE) if False else im
    q = O / 'pack' / p.name; q.parent.mkdir(exist_ok=True); im.save(q); return 'data:image/png;base64,' + base64.b64encode(q.read_bytes()).decode()
PL = {}; IM = {'umbrella': small(O / 'umbrella.png'), 'train': small(O / 'train.png')}
for f in sorted(O.glob('*.json')):
    if f.stem in ('folk',): continue
    m = json.loads(f.read_text()); PL[f.stem] = m
    for k in ('ground', 'things', 'light', 'walk'): IM[f'{f.stem}-{k}'] = small(O / f'{f.stem}-{k}.png')
for n in ('city', 'heart', 'throat'): IM[f'{n}-folk'] = small(O / f'{n}-folk.png')
crew = {k: small(D / 'crew' / f'{k}.png') for k in ('boy', 'ranger', 'witch')}
h = (D / 'page.html').read_text(); data = 'window.HAVEN = ' + json.dumps(dict(places=PL, img=IM, crew=crew, cols=json.loads((O / 'folk.json').read_text())['cols']), separators=(',', ':')) + ';'
for k, v in (('/*FONT*/', (D / 'crew' / 'font.css').read_text() if (D / 'crew' / 'font.css').exists() else ''), ('/*DATA*/', data), ('/*FX*/', (D / 'fx.js').read_text()), ('/*SOUND*/', (D / 'sound.js').read_text() if (D / 'sound.js').exists() else ''), ('/*ENGINE*/', (D / 'haven.js').read_text())): h = h.replace(k, v.replace('</script', '<\\/script'), 1)
if '--alone' in sys.argv or len(sys.argv) < 2:                        # on its own it brings the font and the recordings; inside Scape it borrows the game's
    game = max((D.parents[2] / 'platform/builds/scape').glob('*/index.html'), key=lambda p: [int(v) for v in p.parent.name.split('.')]).read_text(); snd = ''.join(m[0] for m in re.finditer(r'<script[^>]*id="snd:(?:amb/(?:rain|creek|fire)-loop|steps/(?:stone|wood)-\d)"[^>]*>.*?</script>', game, re.S)); h = h.replace('<canvas', '<link href="https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@400;600&display=swap" rel="stylesheet">' + snd + '<canvas', 1)
out = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '/tmp/h/havens.html'); out.write_text(h); print(out, round(len(h) / 1e6, 2), 'MB')
