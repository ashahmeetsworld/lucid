# Scape · Dungeon 3 · Smell · Room 1 test room v0.1 build.
# The v0.4 engine (base, pre2, act2, crew, team, post2 = what v0.4's OUT.html is) + d3.js (the smell room, overriding the horde's
# loop / draw / AI by redeclaring functions), page_smell.html, the v0.4 sheets (base_assets.js) and the d3 enemy sprites
# (art/d3-*.png, Room 1 uses mourner, bloom, pufflings, trail) as data URLs. d2.js is NOT part of this build.
import base64, glob, json, os, sys
D = os.path.dirname(os.path.abspath(__file__))
base = open(os.path.join(D, 'base_assets.js')).read()
d3 = {}
for k in ['mourner', 'bloom', 'pufflings', 'trail']:
    for f in sorted(glob.glob(os.path.join(D, 'art', 'd3-' + k + '-*.png'))):
        d3[os.path.basename(f)[3:-4]] = 'data:image/png;base64,' + base64.b64encode(open(f, 'rb').read()).decode()
for f in sorted(glob.glob(os.path.join(D, 'art', 'ent-*.png')) + glob.glob(os.path.join(D, 'art', 'r1-*.png'))):
    d3[os.path.basename(f)[:-4]] = 'data:image/png;base64,' + base64.b64encode(open(f, 'rb').read()).decode()
js = ''.join(open(os.path.join(D, f + '.js')).read() for f in ['base', 'pre2', 'act2', 'crew', 'team', 'post2', 'd3', 'ent'])
html = open(os.path.join(D, 'page_smell.html')).read()
out = html.replace('/*__GAME__*/', base + 'const D3A = ' + json.dumps(d3) + ';\n' + js)
open(sys.argv[1] if len(sys.argv) > 1 else os.path.join(D, 'OUT-smell.html'), 'w').write(out)
print('ok', len(out), sorted(d3))
