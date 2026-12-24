# QA render harness. Usage: python3 /tmp/qa/render.py [looks e.g. ABC] [modes e.g. gold,day,night] [tag]
# Loads the kit, keeps the LOCKED round-one ground, then applies every maker override in /tmp/qa/makers/*.py (sorted).
import sys, glob, os
exec(open('/tmp/hero/kit.py').read())
_ns = {}; _r = open('/tmp/hero/ranch.py').read()
exec(_r[:_r.rindex("if __name__ == '__main__':")] if "if __name__ == '__main__':" in _r else _r, _ns)
ground_v02 = _ns['ground']
def ground_kit(L): return ground_v02()          # LOCKED: do not override
for f in sorted(glob.glob('/tmp/qa/makers/*.py')) + sorted(glob.glob('/tmp/qa/green/*.py')): exec(open(f).read())
looks = sys.argv[1] if len(sys.argv) > 1 else 'C'
modes = (sys.argv[2] if len(sys.argv) > 2 else 'gold').split(',')
tag = sys.argv[3] if len(sys.argv) > 3 else 'wip'
os.makedirs(f'/tmp/qa/out/green-{tag}', exist_ok=True)
for k in looks:
    LK = LOOKS[k]; objs = build_kit(LK)
    for m in modes:
        im = light(compose_kit(LK, objs, m), m)
        im.save(f'/tmp/qa/out/green-{tag}/out-{k}-{m}.png')
        im.convert('RGB').resize((MW * 3, MH * 3), Image.NEAREST).save(f'/tmp/qa/out/green-{tag}/out-{k}-{m}-x3.png')
print('rendered', looks, modes, '->', f'/tmp/qa/out/green-{tag}/')
