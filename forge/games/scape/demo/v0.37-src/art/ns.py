# shared builder namespace for v0.11 (same exec order as ranch11.py): kit, ranch ground, makers, pack, green, dungeon, haven
import os, json, glob, sys, time
_t0 = time.time()
exec(open('/tmp/hero/kit.py').read())
_ns = {}
_r = open('/tmp/hero/ranch.py').read(); exec(_r[:_r.rindex("if __name__ == '__main__':")], _ns)
ground_v02 = _ns['ground']
def ground_kit(L): return ground_v02()
for _f in sorted(glob.glob('/tmp/qa/makers/*.py')): exec(open(_f).read())
src4 = open('/tmp/hero/ranch4.py').read()
exec(src4[src4.index('def pack'):src4.index('build_objects()')])
for _f in sorted(glob.glob('/tmp/qa/green/*.py')): exec(open(_f).read())
LOOKS['C']; build_kit(LOOKS['C'])
exec(open('/tmp/hero/dungeon.py').read())
exec(open('/tmp/hero/haven.py').read())
print('ns ready', round(time.time() - _t0, 1), 's')
