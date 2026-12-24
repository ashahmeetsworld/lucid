# Scape v0.13 asset build: v0.12's (ranch12.py: every locked asset untouched) + KINDLEWICK (city13.py: the second haven's
# buildings into the outlands sprite library, five new rooms, a second townsfolk sheet).
# Usage: python3 ranch13.py -> /tmp/v13/ranch13_assets.json
import os, json, time, sys, io, base64
_t0 = time.time()
SRC = os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(SRC, 'ns.py')).read())
exec(open('/tmp/hero/live.py').read())
for f in ('sprites20', 'outlands', 'zones20', 'town20', 'folk20', 'wsprites', 'lane12', 'city13'): exec(open(os.path.join(SRC, f + '.py')).read())
os.makedirs('/tmp/v13/look', exist_ok=True)
A = json.load(open('/tmp/v112/ranch22_assets.json'))
LOCKED = ('out', 'live', 'hero', 'heroPunch', 'house', 'circle', 'dungeon', 'haven', 'heroMoves', 'barn', 'gran', 'sacral', 'bar', 'curio', 'hear', 'folk', 'ranger', 'dogRun')
before = {k: json.dumps(A[k]) for k in LOCKED}
def dec(s): return np.asarray(Image.open(io.BytesIO(base64.b64decode(s.split(',', 1)[1]))).convert('RGB'))
pairs = {m: [] for m in ('gold', 'dusk', 'night')}
for src in (A['out']['green']['bg'], A['haven']['bg'], A['fork']['bg'], A['pond']['bg']):
    d = dec(src['day'])
    for m in pairs: pairs[m].append((d, dec(src[m])))
A['wlut'] = fit_luts(pairs)
for k in ('fork', 'wood', 'pond'): del A[k]
build_wsprites(); build_lane_sprites(); build_city_sprites()
atl, glw, idx = pack_wsprites(); atl.save('/tmp/v13/look/watlas.png')
def b64png(im):
    buf = io.BytesIO(); im.save(buf, 'PNG', optimize=True); return 'data:image/png;base64,' + base64.b64encode(buf.getvalue()).decode()
A['wspr'] = dict(img=b64png(atl), glow=b64png(glw), idx=idx)
build_lane(A); build_city_rooms(A)
A['folk2'] = build_folk2()
assert all(json.dumps(A[k]) == v for k, v in before.items()), 'a locked asset changed'
out = '/tmp/v13/ranch13_assets.json'
json.dump(A, open(out, 'w'))
print('ok', os.path.getsize(out), round(time.time() - _t0, 1), 's', {k: CITY_B[k]['door'] for k in CITY_B})
