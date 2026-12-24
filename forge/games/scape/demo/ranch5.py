import os
exec(open('/tmp/hero/kit.py').read())
exec(open('/tmp/hero/rooms.py').read())
exec(open('/tmp/hero/interior.py').read())
src4 = open('/tmp/hero/ranch4.py').read()
exec(src4[src4.index('def pack'):src4.index('build_objects()')])
A = {'out': {}}
for k, LK in LOOKS.items():
    objs = build_kit(LK)
    lits = {m: light(compose_kit(LK, objs, m), m) for m in ('day', 'gold', 'dusk', 'night')}
    for m, l in lits.items(): l.save(f'/tmp/hero/r5-{k}-{m}.png')
    atl, occl = pack(objs, lits)
    A['out'][k] = {'bg': {m: b64(l.convert('RGB')) for m, l in lits.items()}, 'atlas': atl, 'occl': occl,
                   'block': [[[round(p[0], 1), round(p[1], 1)] for p in poly] for o in objs for poly in o['block']]}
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
for name, fn, lf in (('house', house_room, lambda im: room_light2(im, HOUSE_LIGHTS)), ('barn', barn_room, lambda im: room_light(im, [(160, 44, 70, .9)]))):
    im, objs, blocks = fn()
    lit = lf(im); lit.save(f'/tmp/hero/r5-room-{name}.png')
    for o in objs: o['img'] = o['img'].crop((0, 0, RW, RH))
    atl_r, occl_r = pack(objs, {'in': lit})
    A[name] = {'bg': b64(lit.convert('RGB')), 'atlas': atl_r['in'], 'occl': occl_r, 'block': [[[round(p[0], 1), round(p[1], 1)] for p in poly] for poly in blocks]}
json.dump(A, open('/tmp/hero/ranch5_assets.json', 'w'))
print('ok', os.path.getsize('/tmp/hero/ranch5_assets.json'))
