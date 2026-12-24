import os
exec(open('/tmp/hero/kit.py').read())
_ns = {}
_r = open('/tmp/hero/ranch.py').read(); exec(_r[:_r.rindex("if __name__ == '__main__':")] if "if __name__ == '__main__':" in _r else _r, _ns)
ground_v02 = _ns['ground']
def ground_kit(L): return ground_v02()
import glob
for _f in sorted(glob.glob('/tmp/qa/makers/*.py')): exec(open(_f).read())
src4 = open('/tmp/hero/ranch4.py').read()
exec(src4[src4.index('def pack'):src4.index('build_objects()')])
A = {'out': {}}
def _build(key):
    LK = LOOKS['C']; objs = build_kit(LK)
    lits = {m: light(compose_kit(LK, objs, m), m) for m in ('day', 'gold', 'dusk', 'night')}
    for m, l in lits.items(): l.save(f'/tmp/hero/r8-{key}-{m}.png')
    atl, occl = pack(objs, lits)
    A['out'][key] = {'bg': {m: b64(l.convert('RGB')) for m, l in lits.items()}, 'atlas': atl, 'occl': occl,
                   'block': [[[round(p[0], 1), round(p[1], 1)] for p in poly] for o in objs for poly in o['block']]}
_build('dry')
for _f in sorted(glob.glob('/tmp/qa/green/*.py')): exec(open(_f).read())
_build('green')
hs = {}
for m in ('day', 'gold', 'dusk', 'night', 'in'):
    sh = Image.new('RGBA', sheet.size, (0, 0, 0, 0))
    for r in range(8):
        for c in range(6):
            f = sheet.crop((c * 16, r * 28, c * 16 + 16, r * 28 + 28))
            args = HLIGHT[m] if m != 'in' else ('7a6a70', 'ffd8b0', 'ffb060', 'left')
            sh.alpha_composite(relight(f, *args), (c * 16, r * 28))
    hs[m] = b64(sh)
A['hero'] = hs
_R = {}
exec(open('/tmp/hero/kit.py').read(), _R); exec(open('/tmp/hero/rooms.py').read(), _R); exec(open('/tmp/hero/interior.py').read(), _R)
exec(src4[src4.index('def pack'):src4.index('build_objects()')], _R)
for name, fn, lf in (('house', _R['house_room'], lambda im: _R['room_light2'](im, _R['HOUSE_LIGHTS'])), ('barn', _R['barn_room'], lambda im: _R['room_light'](im, [(160, 44, 70, .9)]))):
    im, objs, blocks = fn()
    lit = lf(im); lit.save(f'/tmp/hero/r8-room-{name}.png')
    for o in objs: o['img'] = o['img'].crop((0, 0, 320, 180))
    atl_r, occl_r = _R['pack'](objs, {'in': lit})
    A[name] = {'bg': b64(lit.convert('RGB')), 'atlas': atl_r['in'], 'occl': occl_r, 'block': [[[round(p[0], 1), round(p[1], 1)] for p in poly] for poly in blocks]}
json.dump(A, open('/tmp/hero/ranch8_assets.json', 'w'))
print('ok', os.path.getsize('/tmp/hero/ranch8_assets.json'))
