# Scape · Dungeon mode: build. Embeds the sprite sheets + room as data URLs and writes the page.
# Sheets: hero/punch/ranger = the v0.18 night sheets; room = the v0.18 "hear" underground room; crew = mkcrew.py (crew4 picks).
import base64, json, os, sys
D = os.path.dirname(os.path.abspath(__file__))
A = {}
for n in ('hero', 'punch', 'ranger', 'room', 'poolmask', 'pillar0', 'pillar1', 'pillar2', 'pillar3', 'controller', 'striker', 'mender', 'breaker', 'trickster'):
    A[n] = 'data:image/png;base64,' + base64.b64encode(open(os.path.join(D, n + '.png'), 'rb').read()).decode()
html = open(os.path.join(D, 'page.html')).read()
js = open(os.path.join(D, 'game.js')).read()
out = html.replace('/*__GAME__*/', 'const ASSETS = ' + json.dumps(A) + ';\n' + js)
open(sys.argv[1] if len(sys.argv) > 1 else os.path.join(D, '..', 'dungeon.html'), 'w').write(out)
print('ok', len(out))
