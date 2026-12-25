"""pack.py <out.html> · the city on its own (city, shop, lab) for inside the main game: borrows the game's font and recordings, waits for HAVEN_GO"""
import json, base64, io, pathlib, sys, re; from PIL import Image
H = pathlib.Path(__file__).resolve().parents[2] / 'havens-act2'; O = H / 'out'
def pic(p):
    im = Image.open(p); b = io.BytesIO(); im.save(b, 'WEBP', lossless=True, quality=100, method=5, exact=True); assert Image.open(io.BytesIO(b.getvalue())).convert('RGBA').tobytes() == im.convert('RGBA').tobytes(), p
    return 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()
PL, IM = {}, {'umbrella': pic(O / 'umbrella.png'), 'train': pic(O / 'train.png'), 'city-folk': pic(O / 'city-folk.png')}
for n in ('city', 'shop', 'lab'):
    PL[n] = json.loads((O / f'{n}.json').read_text())
    for k in ('ground', 'things', 'light', 'walk'): IM[f'{n}-{k}'] = pic(O / f'{n}-{k}.png')
    PL[n]['tag'] = 'Act 2, first draft'
PL['city']['doors'].append({'x': 716, 'y': 1630, 'r': 24, 'out': 1, 'label': 'to go back to the boat'})
crew = {k: pic(H / 'crew' / f'{k}.png') for k in ('boy', 'ranger', 'witch')}
data = 'window.HAVEN_JOIN = 1; window.HAVEN = ' + json.dumps(dict(places=PL, img=IM, crew=crew, cols=json.loads((O / 'folk.json').read_text())['cols']), separators=(',', ':')) + ';'
h = (H / 'page.html').read_text(); h = re.sub(r'<meta name="claude:search"[^>]*>', '', h)
font = '<link href="https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@400;600&display=swap" rel="stylesheet">'
for k, v in (('/*FONT*/', ''), ('/*DATA*/', data), ('/*FX*/', (H / 'fx.js').read_text()), ('/*SOUND*/', (H / 'sound.js').read_text()), ('/*ENGINE*/', (H / 'haven.js').read_text())): h = h.replace(k, v.replace('</script', '<\\/script'), 1)
h = h.replace('<canvas', font + '<canvas', 1); pathlib.Path(sys.argv[1]).write_text(h, encoding='utf-8'); print('city page', round(len(h.encode()) / 1e6, 2), 'MB')
